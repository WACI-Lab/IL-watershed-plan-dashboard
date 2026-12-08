# Data sources and interpretation

Snapshot prepared 2026-12-05. Detailed source URLs, report pages and missing-data notes are retained inside the compressed data and dashboard panels.

- Illinois EPA watershed-plan records and GIS boundaries: plan metadata, county/HUC12 information and links to plan PDFs. Plan-to-project joins require documented agreement/grant numbers, not similar names or county overlap.
- Illinois Section 319 reports and appendices: reviewed project records; not a claim to cover every historical project.
- EPA GRTS: 524 original budget rows in the maintained workbook. Project-to-GRTS links use the existing title matches. Budgets are not actual expenditure.
- Illinois EPA 604(b) reports (2024 and September 2022), including historical entries: latest reviewed values and earlier sources retained. Report duplication and amendment funding are not added as independent awards.
- County phosphorus surplus: TREND-Phosphorus 2017, 102 Illinois counties, kg P/ha/year, normalized by total county area. Dataset DOI: https://doi.org/10.25452/figshare.plus.30158131.v1 . Not phosphorus river export.
- N and P export: user-supplied annual research tables for 1980–2020; see the current annual-export audit below. The original 2017 N baseline is retained as historical data, not used as the current annual series. Obtain permission from the data owner before public redistribution.
- County BMP metrics: reviewed NLRS portal records, differentiated by measure and year. Acres are not necessarily unique land coverage.
- Agricultural land fraction is not assumed identical to cropland fraction. Available cropland metadata and unavailable broader agricultural definitions remain distinct.
- Impaired waterbodies: reviewed Illinois 2024 listing/GIS, including documented supplemental additions. Nutrient filters require explicit N/P-related causes; impairment is not synonymous with nutrient pollution.
- Investment background: reviewed federal grant awards, not a mix of budgets and cumulative expenditure. Multi-county awards without county allocations remain unallocated; do not sum repeated county project counts as distinct statewide projects.

Geometry is retained as pre-projected SVG paths. The portable build reproduces this reviewed snapshot, not the upstream model or GIS processing.
## Annual N and P export update — 2026-12-08

User-supplied `data/IL_HUC12_N_export_1980_2020.csv` and `data/IL_HUC12_P_export_1980_2020.csv`: each contains 78,802 records, 1,922 source identifiers and 41 years. N and P share one year selector, default 2020. Yield is kg N or P/ha/year; load is kg N or P/year; demiarea is km². Original numerical values are retained. Ordinary 11-digit geographic identifiers are padded to 12 digits; no suffix is removed. The identity yield × demiarea × 100 = load was checked for every record. Model provenance and local-versus-upstream-accumulated load interpretation await provider confirmation.

13 previously unmatched standard IDs have exact HUC_12 matches in `HUC12_with_sites_modified_updated.shp`; their boundaries were recovered. There are now 1,885 mapped geographic polygons, 1,859 with annual values and 26 without values. Missing values are distinct from zero. These values are not county aggregates.

63 source identifiers remain without a verified geographic crosswalk. 50 occur exactly in the reviewed older model-input table; 13 do not. All 63 have a suffix-based candidate parent that is separately present in the annual source tables, with a different area. Candidate parents are diagnostic only: no automatic substitution or aggregation was applied. `data/Identifier_Audit.csv`, the dashboard audit panel and Excel Export_ID_Audit preserve this evidence. Full annual values remain available for these unlocated IDs.

Lake Michigan is a separate open-water context polygon from Lake County Illinois GIS: https://maps.lakecountyil.gov/arcgis/rest/services/GISMapping/WABWater/MapServer/8 . It is clipped to the retained Lake/Cook county extent and labeled explicitly. Open water is neither missing terrestrial export data nor reported zero export. County label anchors for Lake and Cook were moved onto land without changing county data.

