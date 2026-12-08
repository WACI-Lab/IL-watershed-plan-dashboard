# Illinois watershed dashboard

Prepared locally for WACI Lab review. **Not uploaded or published.**

## Open the map

For offline use, download `docs/standalone.html` and open it in a current browser with native gzip DecompressionStream support. It contains all data. External source links require internet. Mobile attachment previews may not execute HTML.

For website hosting, publish the **entire docs directory**, including `assets/`. `docs/index.html` is the lightweight web entry (~0.67 MB): full-resolution HUC12 paths and the N/P annual series load when an export background is first selected; impaired-water paths load separately when needed. These are relative, same-site requests, not third-party tracking. Loaded data are reused for the current page session. A failed download shows a retry instruction. Opening the web index using a local file URL redirects to `standalone.html`; downloading index.html alone is no longer sufficient for offline use. The complete offline file is about 19.02 MB.

Local performance update, 2026-12-06: embedded data uses lossless gzip; HUC12 and impaired-water paths are materialized only when their background is first selected, then retained for reuse. No record, coordinate/path detail, or metric was removed. This local update has not been pushed to GitHub.

Local mobile update, 2026-12-07: county names default ON at all viewport widths; the map remains horizontally scrollable on narrow screens to keep labels legible. Web-only lazy boundary downloads reduce the initial page payload; offline functionality remains in standalone.html. This mobile update has not been uploaded or deployed. Device/network emulation is not real-phone validation.

## Rebuild

Install Node.js 18 or later. No third-party packages are required.

```sh
npm run build
npm run check
```

`data/dashboard.json.gz` contains the cleaned, pre-projected dashboard snapshot, including SVG paths and source metadata. The build embeds it into the editable HTML/CSS/JavaScript templates. This reproduces the dashboard from the reviewed snapshot; it does **not** rerun PDF extraction, GIS projection, model estimation, or upstream Excel processing.

## Contents

- `docs/index.html`: lightweight web/Pages entry point.
- `docs/assets/`: complete on-demand HUC12 and impaired-water boundary paths.
- `docs/standalone.html`: self-contained offline dashboard.
- `src/`: editable template, presentation styles, interactions and program filters.
- `data/dashboard.json.gz`: compressed input snapshot, no personal absolute paths.
- `scripts/`: portable build and integrity/privacy checks.
- `DATA_SOURCES.md`: provenance and scientific limitations.
- `SHARING_REVIEW.md`: checks required before sharing publicly.

## Features

Annual N/P export uses a shared 1980–2020 year selector (default 2020). 1,859 source identifiers are geographically matched; 63 remain in an explicit crosswalk-audit panel without guessed locations. Lake Michigan open water is labeled separately from missing terrestrial data. See DATA_SOURCES.md for evidence and interpretation limits.

319 only / 604(b) only / Combined; county labels; plan details and agreement-number links; county project lists grouped by program; environmental backgrounds and impaired waterbodies. Unlinked plans remain available in Combined. Environmental metrics and the combined grant-award background retain their own stated scope rather than following the program filter.

## Data snapshot

142 plans; 683 project/report records (622 Section 319 and 61 Section 604(b) entries). The 604(b) entries include one amendment activity, not 61 independently additive grants. Documented program links identify 71 Section 319 plans and 17 Section 604(b) plans; 54 plans have no established project link. 138 plans have GIS boundaries.

## Not included

Backups, caches, temporary previews, extracted raw PDFs, node_modules, account settings, unrelated model files, older presentations and workbooks are excluded. The two supplied annual export CSVs and identifier audit are included. The maintained Excel workbook is updated separately and is not included in this minimal website package. No Git repository, remote, automatic deployment, or public license has been created by this local update.

For future hosting, first complete SHARING_REVIEW.md. This package alone does not grant redistribution permission for third-party or unpublished research data.
