# Illinois watershed dashboard

Prepared locally for WACI Lab review. **Not uploaded or published.**

## Open the map

Download `docs/index.html` and open it in a current desktop Chrome or Edge (native gzip DecompressionStream support required). The map is self-contained. External source links require internet. Mobile attachment previews may not execute HTML; local desktop performance tests are not validation on real mobile devices.

Local performance update, 2026-12-06: embedded data uses lossless gzip; HUC12 and impaired-water paths are materialized only when their background is first selected, then retained for reuse. No record, coordinate/path detail, or metric was removed. This local update has not been pushed to GitHub.

## Rebuild

Install Node.js 18 or later. No third-party packages are required.

```sh
npm run build
npm run check
```

`data/dashboard.json.gz` contains the cleaned, pre-projected dashboard snapshot, including SVG paths and source metadata. The build embeds it into the editable HTML/CSS/JavaScript templates. This reproduces the dashboard from the reviewed snapshot; it does **not** rerun PDF extraction, GIS projection, model estimation, or upstream Excel processing.

## Contents

- `docs/index.html`: current standalone dashboard, also a potential Pages entry point.
- `src/`: editable template, presentation styles, interactions and program filters.
- `data/dashboard.json.gz`: compressed input snapshot, no personal absolute paths.
- `scripts/`: portable build and integrity/privacy checks.
- `DATA_SOURCES.md`: provenance and scientific limitations.
- `SHARING_REVIEW.md`: checks required before sharing publicly.

## Features

319 only / 604(b) only / Combined; county labels; plan details and agreement-number links; county project lists grouped by program; environmental backgrounds and impaired waterbodies. Unlinked plans remain available in Combined. Environmental metrics and the combined grant-award background retain their own stated scope rather than following the program filter.

## Data snapshot

142 plans; 683 project/report records (622 Section 319 and 61 Section 604(b) entries). The 604(b) entries include one amendment activity, not 61 independently additive grants. Documented program links identify 71 Section 319 plans and 17 Section 604(b) plans; 54 plans have no established project link. 138 plans have GIS boundaries.

## Not included

Backups, caches, temporary previews, extracted raw PDFs, node_modules, account settings, source model input/output files, older presentations and workbooks are excluded. The maintained Excel workbook is not included in this minimal website package; its original local copy is unchanged. No Git repository, remote, automatic deployment, or public license has been created.

For future hosting, first complete SHARING_REVIEW.md. This package alone does not grant redistribution permission for third-party or unpublished research data.
