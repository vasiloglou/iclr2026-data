# Limitations

Release `iclr2026-v1.1.0`. Each item comes from the conference's close record.

- **accepted_finding** (iclr2026-hash-lane-index): The search index of the earlier release, iclr2026-v1.0.0, was built with an offline deterministic-hash embedding rather than a semantic model, because the default local embedding model did not complete; search in that release matches words, not meaning, and the release was proven non-live.
- **exclusion** (iclr2026-no-talk-media): No talk audio or video and no slide images or slide OCR are published. Talks are represented by machine transcripts (added in this release) and links to their official pages.
- **exclusion** (iclr2026-no-paper-pdfs): No paper or workshop-paper PDFs are published; the catalog links each paper to its official copy.
- **exclusion** (iclr2026-no-internal-artifacts): Internal pipeline artifacts are not published: provider call receipts and costs, the private download inventories and page caches, the vector store, agent work, logs and backups. The release ships its own search index instead.
