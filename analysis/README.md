<!-- Generated from datasets.json by scripts/build.mjs. Do not edit by hand; run: node scripts/build.mjs -->
# Catalog Analysis

Deterministic profile of **413 verified datasets** in [`datasets.json`](../datasets.json) (SHA-256: `90966a5d6ad0`, machine-readable snapshot: [`summary.json`](summary.json)).

## Key Findings

- **Open access vs. permissive licensing:** 351 of 413 entries (85%) are openly downloadable, but only **114 (27.6%)** carry an open permissive license (`CC0 1.0`, `CC BY`, `Apache-2.0`, `MIT`, `BSD-3-Clause`, `CDLA-Permissive-2.0`, `ODC Attribution`). Another **152 open entries (43.3% of open)** have their license intentionally left blank because the source does not specify a data license or upstream terms conflict.
- **Task-level bottlenecks:** **7 of 35 primary tasks** currently have zero open-permissive datasets, and **8 tasks** have 3 or fewer entries in total.
- **Recent release acceleration:** 229 of 413 entries (55.4%) were released in 2024–2026.
- **Platform concentration:** Canonical sources hosted on Hugging Face rose from **11.8%** (2022 and earlier) to **90%** (2024–2026), while persistent DOI repositories (Zenodo / OSF) account for **12 entries (2.9%)** across the entire catalog.

## Catalog Growth

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/catalog-growth-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../assets/catalog-growth.svg">
  <img alt="Catalog growth by release year and modality" src="../assets/catalog-growth.svg">
</picture>

## Access and License Readiness

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/access-license-readiness-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../assets/access-license-readiness.svg">
  <img alt="Access and license readiness across modalities" src="../assets/access-license-readiness.svg">
</picture>

| Scope | Entries | Open · Permissive | Open · ShareAlike | Open · NC / Custom | Open · Unstated | Gated / Reg. | Paid |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **All catalog** | 413 | 114 (27.6%) | 51 | 34 | 152 (36.8%) | 31 | 31 |
| Text, NLP & LLM | 293 | 81 (27.6%) | 46 | 20 | 105 (35.8%) | 24 | 17 |
| Speech & Audio | 56 | 14 (25%) | 4 | 4 | 17 (30.4%) | 5 | 12 |
| Vision, OCR & Multimodal | 64 | 19 (29.7%) | 1 | 10 | 30 (46.9%) | 2 | 2 |

## Primary Tasks and License Gaps

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/task-license-gaps-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../assets/task-license-gaps.svg">
  <img alt="Primary tasks by license readiness" src="../assets/task-license-gaps.svg">
</picture>

### Primary Tasks Without Open-Permissive Datasets (7)

| Primary task | Entries | Open · ShareAlike | Open · NC / Custom | Open · Unstated | Gated / Reg. / Paid |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Sentiment Analysis | 16 | 8 | 0 | 6 | 2 |
| Inference & Semantic Similarity | 5 | 1 | 1 | 3 | 0 |
| News Classification | 4 | 0 | 0 | 4 | 0 |
| Audio Captioning | 3 | 0 | 0 | 3 | 0 |
| Sign Language Recognition | 2 | 0 | 0 | 0 | 2 |
| Object Detection | 1 | 0 | 0 | 1 | 0 |
| Speaker Verification | 1 | 0 | 1 | 0 | 0 |

## Hosting Concentration and Archival Risk

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/hosting-concentration-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../assets/hosting-concentration.svg">
  <img alt="Hosting platform concentration by release era" src="../assets/hosting-concentration.svg">
</picture>

| Era | Entries | Hugging Face | GitHub | ELRA / LDC | Zenodo / OSF (DOI) | Academic & Other |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| **All catalog** | 413 | 249 (60.3%) | 55 (13.3%) | 29 | 12 (2.9%) | 68 |
| 2022 and earlier | 136 | 16 (11.8%) | 45 (33.1%) | 18 | 5 (3.7%) | 52 |
| 2023 | 38 | 27 (71.1%) | 3 (7.9%) | 7 | 0 (0%) | 1 |
| 2024–2026 | 229 | 206 (90%) | 7 (3.1%) | 4 | 7 (3.1%) | 5 |

## Metadata Completeness

| Field | Populated | Coverage | Blank | Notes |
| :--- | ---: | ---: | ---: | :--- |
| `released` | 403 / 413 | 97.6% | 10 | Undated entries are excluded from time-series axes |
| `description` | 413 / 413 | 100% | 0 | Verified from canonical source |
| `size` | 364 / 413 | 88.1% | 49 | Blank when stored download size could not be measured from the source |
| `scale` | 404 / 413 | 97.8% | 9 | Verified from canonical source |
| `task` | 413 / 413 | 100% | 0 | Verified from canonical source |
| `license` | 241 / 413 | 58.4% | 172 | Left blank when source does not state a data license or upstream terms conflict |
| `downloadUrl` | 338 / 413 | 81.8% | 75 | Blank when files require manual request, registration, or purchase |

## Methodology Notes

- Every number and chart above is generated directly from `datasets.json` with zero external dependencies and no wall-clock timestamps.
- Aggregate storage size (total GB/TB) and aggregate sample counts are deliberately omitted: entries report heterogeneous units, multilingual totals alongside Turkish subsets, and derived releases that overlap with upstream corpora (see [METHODOLOGY.md](../METHODOLOGY.md)).
- Multi-task entries are counted once by their primary task in the task-gap chart so category and catalog totals reconcile exactly.
