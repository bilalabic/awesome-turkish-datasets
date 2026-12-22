# Changelog

Notable milestones and structural changes to Awesome Turkish Datasets. Individual dataset additions and corrections are tracked in the [pull request history](https://github.com/ilynt/awesome-turkish-datasets/pulls?q=is%3Apr+is%3Amerged).

## December 2026

- **New home:** The repository moved to the [`ilynt`](https://github.com/ilynt) organization and the catalog site to [awesome-turkish-datasets.ilyntlabs.com](https://awesome-turkish-datasets.ilyntlabs.com/).
- **Phase 2 provenance schema, origins analysis, and lineage links (#65):** Extended `datasets.json` and `datasets.csv` to 16 canonical fields by adding `origin`, `derivativeOf`, `paperUrl`, and `lastVerified` across all 440 entries (307 verified creation origins, 66 entries with direct in-catalog lineage across 91 edges, 155 distinct canonical papers, and 397 live-verified dates), bumped `analysis/summary.json` to `schemaVersion: 2`, added the Light/Dark `dataset-origins` chart pair, added the `Origin` catalog filter with a 2-row responsive control grid, surfaced provenance facts, reverse derivative backlinks, and Schema.org `citation`/`isBasedOn` on `/d/<slug>/` pages, added the origins and lineage breakdown to `/stats/`, and enforced lineage cycle detection and parity checks in `scripts/check.mjs` and `scripts/check-site.mjs`.
- **Catalog expansion to 440 verified datasets and `CC BY 2.5` support (#72):** Added 16 verified datasets across Text, NLP & LLM (7), Vision, OCR & Multimodal (5), and Speech & Audio (4), establishing open-permissive coverage in `News Classification`, `Object Detection`, and `Speaker Verification` and adding `CC BY 2.5` support across the analysis, web catalog, site builder, and drift checker.
- **License reuse-tier filtering and DOI archive tracking:** Grouped the web catalog license selector by reuse tier (`Permissive`, `ShareAlike`, `NC / Custom`, `Not stated`) with URL query support (`?license=permissive`, `?license=sharealike`, `?license=nc-custom`), linked the `/stats/` readiness metrics directly to filtered views, verified license-tier parity in `scripts/check-site.mjs`, and classified `doi.org` Zenodo/OSF links under persistent DOI archives in `scripts/build-analysis.mjs`.
- **Catalog expansion to 424 verified datasets (#56, #57, #61, #62, #68, #70):** Expanded the catalog to 424 verified entries across Text, NLP & LLM (300), Speech & Audio (57), and Vision, OCR & Multimodal (67), adding open-permissive coverage in previously zero-permissive tasks (`Sentiment Analysis`, `Inference & Semantic Similarity`, `Sign Language Recognition`), expanding scarce-task coverage (`Code Generation`, `Summarization`, `OCR & Handwriting Recognition`), upgrading 11 verified `http://` links to `https://`, and graduating entries from #50.
- **Documentation alignment, `/stats/` layout fixes, and link health (#66, #69):** Fixed `/stats/` table overflow and license-bar rendering, aligned spelling and `build.mjs` guidance across all documentation files, expanded `links.yml` to cover all top-level Markdown docs, replaced the dead `AUTSL` lab URL with its canonical paper (`arXiv:2008.00932`), and added per-host throttling for slow academic hosts in `lychee.toml`.
- **Interactive `/stats/` page and changelog (#64):** Added a static, theme-aware catalog statistics view at `/stats/` with clickable task, license, category, and access breakdowns that link directly into the filtered catalog, and validated it in `scripts/check-site.mjs`.
- **Deterministic catalog analysis and Light/Dark SVG charts (#63):** Added `scripts/build-analysis.mjs` to generate `analysis/README.md`, `analysis/summary.json` (SHA-256 verified, zero timestamps), and four Light/Dark SVG chart pairs (`catalog-growth`, `access-license-readiness`, `task-license-gaps`, `hosting-concentration`) wired into `scripts/build.mjs --check`.
- **14-day waiting period (#55):** Shortened the submission waiting window for recent individual/company releases without an accompanying paper or institutional publisher from 30 days to 14 days in `METHODOLOGY.md` and `.github/CONTRIBUTING.md`.
- **Speech taxonomy expansion (#54):** Added `Voice Activity Detection`, `Speaker Verification`, and `Audio Captioning` to `scripts/task-groups.json`.
- **Metadata audit, validation hardening, and documentation (#32–#53):**
  - Normalized task labels and grouped `README.md` entries by primary task with a generated table of contents (`scripts/task-groups.json`).
  - Added static site validation (`scripts/check-site.mjs`), URL filter parameters (`?category=`, `?access=`, `?task=`, `?license=`), static CSV export, 404 page, and per-host link-checker configuration.
  - Backfilled verified descriptions, sizes, scales, release dates, and download URLs across open entries, synchronized license URL maps, and added `CODE_OF_CONDUCT.md`, `SECURITY.md`, and `ACCESSIBILITY.md`.

## November 2026

- **Automated build, validation, and static site generation (#10–#25):**
  - Made `datasets.json` the single source of truth with `scripts/build.mjs` and `scripts/check.mjs` enforced in CI.
  - Pre-rendered the GitHub Pages catalog (`scripts/build-site.mjs`) with individual dataset detail pages (`/d/<slug>/`), Schema.org JSON-LD structured data, `sitemap.xml`, `robots.txt`, and `llms.txt`.
  - Added scheduled link-health and Hugging Face metadata-drift workflows, contributor guidelines, and issue forms.

## August–October 2026

- **Initial catalog and dual licensing (#6–#9):** Built the initial verified catalog across text, speech, and vision datasets, measured stored sizes directly from sources, published the searchable web interface, and established dual licensing (`CC BY 4.0` for catalog data and documentation; `Apache-2.0` for site code and scripts).
