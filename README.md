# Zero-to-Data-Scientist
Interactive learning pathway to go from zero to a professional data scientist.

**Live site:** https://dallassoucie.github.io/Zero-to-Data-Scientist/

A roadmap from pre-algebra to job-ready data scientist without a degree, with optional specialties (geospatial, NLP, forestry, and more), checkpoints with project banks, and projects built on BC, Alberta and Canadian open data.

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. Progress is saved in your browser's localStorage; use **Export progress** to move it between sites.

## Editing content

All content lives in `data/*.js`. After editing, run the content check:

```bash
node tools/check.js
```

## Obsidian notes

`tools/build-vault.js` turns the roadmap into Obsidian notes: one note per topic in phase folders, checkpoint project banks, a Specialties note and a Kanban progress board.

```bash
node tools/build-vault.js "/path/to/vault/Learning"
```

- **Empty folder:** writes every note and records the commit in `.roadmap-build`.
- **Existing folder:** merges the roadmap changes since that commit into your notes. Your ticks, statuses and writing are kept. Where you only ticked boxes, conflicts resolve on their own (a reworded item comes back unticked). Any other conflict is listed and left as `<<<<<<<` markers to fix in Obsidian.

Commit roadmap changes before running it, because the next update rebuilds the old notes from the recorded commit. For the same reason, merge this branch normally rather than squashing it, so recorded commits stay in history.
