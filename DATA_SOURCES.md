# Data sources and interpretation

Snapshot prepared 2026-12-05. Detailed source URLs, report pages and missing-data notes are retained inside the compressed data and dashboard panels.

- Illinois EPA watershed-plan records and GIS boundaries: plan metadata, county/HUC12 information and links to plan PDFs. Plan-to-project joins require documented agreement/grant numbers, not similar names or county overlap.
- Illinois Section 319 reports and appendices: reviewed project records; not a claim to cover every historical project.
- EPA GRTS: 524 original budget rows in the maintained workbook. Project-to-GRTS links use the existing title matches. Budgets are not actual expenditure.
- Illinois EPA 604(b) reports (2024 and September 2022), including historical entries: latest reviewed values and earlier sources retained. Report duplication and amendment funding are not added as independent awards.
- County phosphorus surplus: TREND-Phosphorus 2017, 102 Illinois counties, kg P/ha/year, normalized by total county area. Dataset DOI: https://doi.org/10.25452/figshare.plus.30158131.v1 . Not phosphorus river export.
- HUC12 nitrogen export: existing local research-model snapshot for 2017. 1,477 of 1,872 unique mapped HUC12s have values; 395 are missing. Local incremental modeled N yield = incremental load / (model area in km2 * 100). Not full-state coverage, not upstream cumulative load, and not asserted to be a verified public model release. Original source filenames and hashes, where present, remain; personal directory names were removed. Obtain permission from the data owner before public redistribution.
- Phosphorus export: intentionally unavailable pending data delivery.
- County BMP metrics: reviewed NLRS portal records, differentiated by measure and year. Acres are not necessarily unique land coverage.
- Agricultural land fraction is not assumed identical to cropland fraction. Available cropland metadata and unavailable broader agricultural definitions remain distinct.
- Impaired waterbodies: reviewed Illinois 2024 listing/GIS, including documented supplemental additions. Nutrient filters require explicit N/P-related causes; impairment is not synonymous with nutrient pollution.
- Investment background: reviewed federal grant awards, not a mix of budgets and cumulative expenditure. Multi-county awards without county allocations remain unallocated; do not sum repeated county project counts as distinct statewide projects.

No new data or matching rules were introduced during packaging. Geometry is retained as pre-projected SVG paths; upstream GIS regeneration is outside this portable build.
