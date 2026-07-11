
async function loadSearchData() {
  const response = await fetch('search-data.json');
  if (!response.ok) throw new Error('search data unavailable');
  return response.json();
}

// Escape untrusted bundle text before it reaches innerHTML (defence-in-depth: bundle rows
// are maintainer data but still flow into the DOM as markup).
function escapeHtml(value) {
  return String(value === null || value === undefined ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Full-text matches as a ranked {idx} list in row order so it can render directly AND feed
// RRF in "Both" mode. idx is the row index, which equals the packed-blob row / chunk_ids order.
function fullTextRanked(rows, query) {
  const q = (query || '').toLowerCase();
  const ranked = [];
  if (!q) return ranked;
  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    const text = (row.text || '').toLowerCase();
    const src = (row.source_path || '').toLowerCase();
    if (text.includes(q) || src.includes(q)) ranked.push({ idx: i, score: 0 });
  }
  return ranked;
}

// Render a ranked {idx} list by mapping each idx back to its (escaped) search-data row.
function renderRanked(resultsEl, rows, ranked, limit) {
  const slice = ranked.slice(0, limit);
  if (!slice.length) { resultsEl.textContent = 'No matches in this release'; return; }
  resultsEl.innerHTML = slice.map(function (hit) {
    const row = rows[hit.idx] || {};
    return '<article class="artifact"><h3>' + escapeHtml(row.source_path) + '</h3>'
      + '<p>' + escapeHtml(row.content_type) + '</p>'
      + '<p>' + escapeHtml((row.text || '').slice(0, 240)) + '</p></article>';
  }).join('');
}

document.addEventListener('DOMContentLoaded', async () => {
  const form = document.querySelector('#search-form');
  const input = document.querySelector('#q');
  const results = document.querySelector('#results');
  const modeButtons = Array.prototype.slice.call(document.querySelectorAll('.mode button[data-mode]'));
  const digest = results ? (results.dataset.semanticDigest || null) : null;
  let mode = 'text';
  let rows = [];
  try {
    rows = await loadSearchData();
  } catch (error) {
    results.textContent = 'The public index could not be loaded. Use the browse view or try again after the static assets finish deploying.';
  }

  // Mode toggle: clicking an enabled mode button makes it the active search lane.
  modeButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (btn.disabled) return;
      mode = btn.getAttribute('data-mode') || 'text';
      modeButtons.forEach(function (b) {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
    });
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const query = input.value || '';
    const textRanked = fullTextRanked(rows, query);

    if (mode === 'text') {
      renderRanked(results, rows, textRanked, 100);
      return;
    }

    // Semantic / Both: semanticSearch (defined in the semantic module below, same module
    // scope) shows its own visible error + Retry and returns null on model/blob failure.
    const k = mode === 'both' ? 50 : 20;
    const semantic = await semanticSearch(rows, query, results, digest, k);
    if (!semantic) {
      // Semantic lane failed → fall back to full-text (error + Retry already shown).
      renderRanked(results, rows, textRanked, 100);
      return;
    }
    if (mode === 'both') {
      renderRanked(results, rows, rrf(textRanked, semantic, 60), 20);
    } else {
      renderRanked(results, rows, semantic, 20);
    }
  });
});

// ── Semantic search module (PUBWEB-03) ──────────────────────────────────────
// Transformers.js is pinned to an EXACT version and lazy-loaded via dynamic import() inside
// ensureModel(), so a CDN failure / offline visitor only disables semantic search (caught
// below with a visible Retry) — full-text keeps working. A top-level `import` here would run
// at module load and a CDN outage would kill the WHOLE script (UI-SPEC; RESEARCH A2/Pitfall).
// NEVER use a floating/unpinned CDN tag: breaks OPFS cache reproducibility (RESEARCH Anti-Patterns).
const TRANSFORMERS_CDN = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.5";

// ── State: lazy-loaded model and cached blob ─────────────────────────────────
let _extractor = null;
let _blob = null;
let _semanticErrorEl = null;

// ── Model loader (D-09 lazy: Transformers.js + model fetched only on first Semantic/Both use) ──
async function ensureModel() {
  if (!_extractor) {
    const { pipeline } = await import(TRANSFORMERS_CDN);
    _extractor = await pipeline(
      "feature-extraction",
      "onnx-community/embeddinggemma-300m-ONNX",
      { dtype: "q8" }
    );
  }
  return _extractor;
}

// ── Query embedding (gemma query prompt MUST match build-time document prompt) ─
async function embedQuery(q) {
  const model = await ensureModel();
  const out = await model("task: search result | query: " + q,
                          { pooling: "mean", normalize: true });
  return out.data;  // Float32Array length 768
}

// ── Packed Float32 blob loader (fetched once per page; the ?digest= query busts the HTTP
// cache when the index changes — Transformers.js keeps its own OPFS model cache separately) ─
async function loadBlob(manifestDigest) {
  if (_blob) return _blob;
  const url = manifestDigest
    ? "assets/embeddings_browser.f32?digest=" + encodeURIComponent(manifestDigest)
    : "assets/embeddings_browser.f32";
  const buf = await (await fetch(url)).arrayBuffer();
  _blob = new Float32Array(buf);
  return _blob;
}

// ── Pure-JS cosine top-K (vectors are L2-normalised → cosine == dot product) ─
function cosineTopK(q, blob, dim, k) {
  const n = blob.length / dim;
  const scored = new Array(n);
  for (let i = 0; i < n; i++) {
    let dot = 0;
    const off = i * dim;
    for (let d = 0; d < dim; d++) dot += q[d] * blob[off + d];
    scored[i] = { idx: i, score: dot };
  }
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, k);
}

// ── RRF fusion (D-07) — k=60 matches repo house constant (research/config.py) ─
function rrf(listA, listB, k) {
  k = k || 60;
  const score = new Map();
  [listA, listB].forEach(function(list) {
    list.forEach(function(item, rank) {
      score.set(item.idx, (score.get(item.idx) || 0) + 1 / (k + rank + 1));
    });
  });
  return Array.from(score.entries())
    .sort(function(a, b) { return b[1] - a[1]; })
    .map(function(e) { return { idx: e[0], score: e[1] }; });
}

// ── Visible-error + Retry contract (D-08) ────────────────────────────────────
// Full-text always works underneath; this path surfaces a retry control on
// model-load or blob-fetch failure and never breaks the page.
function showSemanticError(resultsEl, errMsg, onRetry) {
  var div = document.createElement("div");
  div.setAttribute("role", "alert");
  div.innerHTML = '<p>Semantic search unavailable: ' + escapeHtml(errMsg) + '</p>'
    + '<button type="button" id="semantic-retry">Retry</button>';
  resultsEl.prepend(div);
  _semanticErrorEl = div;
  document.getElementById("semantic-retry").addEventListener("click", function() {
    _extractor = null;
    _blob = null;
    if (_semanticErrorEl) { _semanticErrorEl.remove(); _semanticErrorEl = null; }
    onRetry();
  });
}

// ── Semantic search entry point ───────────────────────────────────────────────
async function semanticSearch(rows, query, resultsEl, manifestDigest, k) {
  k = k || 10;
  try {
    var qvec = await embedQuery(query);
    var blob = await loadBlob(manifestDigest);
    return cosineTopK(qvec, blob, 768, k);
  } catch (err) {
    showSemanticError(resultsEl, err.message || "model or blob load failed", function() {
      semanticSearch(rows, query, resultsEl, manifestDigest, k);
    });
    return null;
  }
}

// ── Exports for integration with main DOMContentLoaded handler ────────────────
window._semanticSearch = {
  embedQuery: embedQuery,
  loadBlob: loadBlob,
  cosineTopK: cosineTopK,
  rrf: rrf,
  semanticSearch: semanticSearch,
};
