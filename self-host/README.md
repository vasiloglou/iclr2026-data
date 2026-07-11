# Self-host tools for iclr2026-v1.0.0

This kit runs against the downloaded public release bundle and its prebuilt
index. It does not use maintainer provider credentials.

## Scope

- Deep research: local corpus only, web search disabled.
- Deck builder: reuse `scripts/generate_slides_agentic.py` from the private
  platform checkout, pointed at this public bundle.
- Report builder: reuse GPT-Researcher local-source mode over this bundle.
- Audio: use `podcastfy_config.yaml` with Microsoft Edge TTS.
- NotebookLM: optional operator/self-host path described in
  `../metadata/notebooklm_audio_manifest.json` when present.

## Commands

```bash
export DOC_PATH=/absolute/path/to/iclr2026-v1.0.0
export LLM_PROVIDER_KEY=replace-with-your-own-key
python scripts/query_gpt_researcher.py --report-source local --doc-path "$DOC_PATH"
python scripts/generate_slides_agentic.py --config self-host/deck-builder-config.json
python scripts/query_gpt_researcher_hybrid.py --config self-host/report-builder-config.json
podcastfy --config self-host/podcastfy_config.yaml
```

The corpus snapshot is this public bundle plus `index/`. Do not point these
configs at private Drive mounts or unpublished workspace directories.
