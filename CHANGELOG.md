# Changelog

Notable milestones and structural changes to Awesome Turkish Datasets. Individual dataset additions and corrections are tracked in the [pull request history](https://github.com/bilalabic/awesome-turkish-datasets/pulls?q=is%3Apr+is%3Amerged).

## December 2026

- **Interactive `/stats/` page and changelog:** Added a static, theme-aware catalog statistics view at `/stats/` with clickable task, license, category, and access breakdowns that link directly into the filtered catalog, and validated it in `scripts/check-site.mjs`.
- **Deterministic catalog analysis and Light/Dark SVG charts (#63):** Added `scripts/build-analysis.mjs` to generate `analysis/README.md`, `analysis/summary.json` (SHA-256 verified, zero timestamps), and four Light/Dark SVG chart pairs (`catalog-growth`, `access-license-readiness`, `task-license-gaps`, `hosting-concentration`) wired into `scripts/build.mjs --check`.
- **Crossed 400 verified datasets (#56, #57, #61, #62):** Expanded the catalog to 403 verified entries across Text, NLP & LLM (286), Speech & Audio (55), and Vision, OCR & Multimodal (62), including cross-lingual Turkic/regional parallel corpora and graduated entries from the waiting queue (#50).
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
