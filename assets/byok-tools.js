
// SAFETY-04: Future hosted-key paths must follow docs/operations/public-byok-cost-safety.md.
let inMemoryCredential = '';
let selectedDepth = 'light';
let corpusRows = [];
const privateMarkers = ['file:' + '//', '/User' + 's/', '/Volume' + 's/', 'Google' + ' Drive', 'drive.google' + '.com', '.' + 'env'];
function safeText(value) {
  const text = String(value || '');
  return privateMarkers.some((marker) => text.includes(marker)) ? '' : text;
}
async function loadCorpus() {
  const response = await fetch('assets/byok-corpus.json');
  if (!response.ok) throw new Error('corpus unavailable');
  const rows = await response.json();
  return rows.filter((row) => safeText(row.text) && safeText(row.source_path));
}
function terms(value) {
  return String(value || '').toLowerCase().match(/[a-z0-9]+/g) || [];
}
function retrieve(query, limit) {
  const queryTerms = new Set(terms(query));
  return corpusRows.map((row) => {
    const rowTerms = terms(`${row.source_path} ${row.text}`);
    const score = rowTerms.filter((term) => queryTerms.has(term)).length;
    return {...row, score};
  }).filter((row) => row.score > 0).sort((a, b) => b.score - a.score).slice(0, limit);
}
function renderSources(rows) {
  const container = document.querySelector('#source-results');
  if (!rows.length) {
    container.textContent = 'No matches in this release';
    return;
  }
  container.innerHTML = rows.map((row) => `<article class="source-row"><h3>${row.source_path}</h3><p>${row.content_type} · ${row.license} · score ${row.score}</p><p>${row.text.slice(0, 320)}</p></article>`).join('');
}
function buildPrompt(question, rows) {
  const sourceText = rows.map((row, index) => `[${index + 1}] ${row.source_path}\n${row.text.slice(0, 900)}`).join('\n\n');
  return `Answer using only the published conference corpus. Cite source paths.\n\nQuestion: ${question}\n\nSources:\n${sourceText}`;
}
function providerRequest(provider, model, prompt) {
  if (provider === 'anthropic') {
    return {
      url: 'https://api.anthropic.com/v1/messages',
      headers: {'content-type': 'application/json', 'x-api-key': inMemoryCredential, 'anthropic-version': '2023-06-01'},
      body: {model, max_tokens: 900, messages: [{role: 'user', content: prompt}]}
    };
  }
  return {
    url: 'https://api.openai.com/v1/chat/completions',
    headers: {'content-type': 'application/json', authorization: `Bearer ${inMemoryCredential}`},
    body: {model, messages: [{role: 'user', content: prompt}], temperature: 0.2}
  };
}
function updateButtons() {
  const hasKey = inMemoryCredential.length > 0;
  const question = document.querySelector('#question').value.trim();
  const deepQuery = document.querySelector('#deep-query').value.trim();
  document.querySelector('#ask-button').disabled = !(hasKey && question && corpusRows.length);
  document.querySelector('#deep-button').disabled = !(hasKey && deepQuery && corpusRows.length);
  document.querySelector('#key-status').textContent = hasKey ? 'Key active for this page.' : 'Enter a key to enable LLM actions.';
}
async function callProvider(prompt) {
  const provider = document.querySelector('#provider').value;
  const model = document.querySelector('#model').value.trim() || 'gpt-4o-mini';
  const request = providerRequest(provider, model, prompt);
  const response = await fetch(request.url, {method: 'POST', headers: request.headers, body: JSON.stringify(request.body)});
  if (!response.ok) throw new Error(`provider returned ${response.status}`);
  const data = await response.json();
  return data.choices?.[0]?.message?.content || data.content?.[0]?.text || JSON.stringify(data, null, 2);
}
document.addEventListener('DOMContentLoaded', async () => {
  const credential = document.querySelector('#credential');
  const askButton = document.querySelector('#ask-button');
  const deepButton = document.querySelector('#deep-button');
  const answerStatus = document.querySelector('#answer-status');
  try {
    corpusRows = await loadCorpus();
    answerStatus.textContent = corpusRows.length ? 'Corpus loaded.' : 'No public corpus chunks are available.';
  } catch (error) {
    answerStatus.textContent = 'The public corpus could not be loaded.';
  }
  credential.addEventListener('input', () => {
    inMemoryCredential = credential.value;
    updateButtons();
  });
  document.querySelector('#clear-credential').addEventListener('click', () => {
    inMemoryCredential = '';
    credential.value = '';
    updateButtons();
  });
  for (const id of ['question', 'deep-query', 'top-k', 'model', 'provider']) {
    document.querySelector(`#${id}`).addEventListener('input', updateButtons);
    document.querySelector(`#${id}`).addEventListener('change', updateButtons);
  }
  document.querySelectorAll('[data-depth]').forEach((button) => {
    button.addEventListener('click', () => {
      selectedDepth = button.dataset.depth;
      document.querySelectorAll('[data-depth]').forEach((other) => other.setAttribute('aria-pressed', String(other === button)));
    });
  });
  askButton.addEventListener('click', async () => {
    const question = document.querySelector('#question').value.trim();
    const limit = Number(document.querySelector('#top-k').value || 6);
    const sources = retrieve(question, limit);
    renderSources(sources);
    document.querySelector('#answer-output').textContent = 'Running BYOK request...';
    try {
      document.querySelector('#answer-output').textContent = await callProvider(buildPrompt(question, sources));
    } catch (error) {
      document.querySelector('#answer-output').textContent = `Request failed: ${error.message}`;
    }
  });
  deepButton.addEventListener('click', async () => {
    const query = document.querySelector('#deep-query').value.trim();
    const depthLimit = selectedDepth === 'exhaustive' ? 12 : selectedDepth === 'standard' ? 8 : 4;
    const sources = retrieve(query, depthLimit);
    renderSources(sources);
    const prompt = buildPrompt(`Create a ${selectedDepth} corpus-only research memo for: ${query}`, sources);
    document.querySelector('#deep-output').textContent = 'Running corpus-only deep search...';
    try {
      document.querySelector('#deep-output').textContent = await callProvider(prompt);
    } catch (error) {
      document.querySelector('#deep-output').textContent = `Request failed: ${error.message}`;
    }
  });
  updateButtons();
});
