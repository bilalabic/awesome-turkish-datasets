<!-- Generated from datasets.json by scripts/build.mjs. Do not edit by hand; run: node scripts/build.mjs -->
# Catalog Analysis

Deterministic profile of **403 verified datasets** in [`datasets.json`](../datasets.json) (SHA-256: `a93e3822397e`, machine-readable snapshot: [`summary.json`](summary.json)).

## Key Findings

- **Open access vs. permissive licensing:** 341 of 403 entries (84.6%) are openly downloadable, but only **111 (27.5%)** carry an open permissive licence (`CC0 1.0`, `CC BY`, `Apache-2.0`, `MIT`, `BSD-3-Clause`, `CDLA-Permissive-2.0`, `ODC Attribution`). Another **146 open entries (42.8% of open)** have their licence intentionally left blank because the source does not specify a data licence or upstream terms conflict.
- **Task-level bottlenecks:** **7 of 35 primary tasks** currently have zero open-permissive datasets, and **9 tasks** have 3 or fewer entries in total.
- **Recent release acceleration:** 222 of 403 entries (55.1%) were released in 2024–2026.
- **Platform concentration:** Canonical sources hosted on Hugging Face rose from **11.9%** (2022 and earlier) to **90.1%** (2024–2026), while persistent DOI repositories (Zenodo / OSF) account for **12 entries (3%)** across the entire catalog.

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
| **All catalog** | 403 | 111 (27.5%) | 51 | 33 | 146 (36.2%) | 31 | 31 |
| Text, NLP & LLM | 286 | 79 (27.6%) | 46 | 20 | 100 (35%) | 24 | 17 |
| Speech & Audio | 55 | 14 (25.5%) | 4 | 4 | 16 (29.1%) | 5 | 12 |
| Vision, OCR & Multimodal | 62 | 18 (29%) | 1 | 9 | 30 (48.4%) | 2 | 2 |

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
| Audio Captioning | 3 | 0 | 0 | 3 | 0 |
| News Classification | 3 | 0 | 0 | 3 | 0 |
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
| **All catalog** | 403 | 242 (60%) | 52 (12.9%) | 29 | 12 (3%) | 68 |
| 2022 and earlier | 135 | 16 (11.9%) | 44 (32.6%) | 18 | 5 (3.7%) | 52 |
| 2023 | 36 | 26 (72.2%) | 2 (5.6%) | 7 | 0 (0%) | 1 |
| 2024–2026 | 222 | 200 (90.1%) | 6 (2.7%) | 4 | 7 (3.2%) | 5 |

## Metadata Completeness

| Field | Populated | Coverage | Blank | Notes |
| :--- | ---: | ---: | ---: | :--- |
| `released` | 393 / 403 | 97.5% | 10 | Undated entries are excluded from time-series axes |
| `description` | 403 / 403 | 100% | 0 | Verified from canonical source |
| `size` | 354 / 403 | 87.8% | 49 | Blank when stored download size could not be measured from the source |
| `scale` | 394 / 403 | 97.8% | 9 | Verified from canonical source |
| `task` | 403 / 403 | 100% | 0 | Verified from canonical source |
| `license` | 237 / 403 | 58.8% | 166 | Left blank when source does not state a data licence or upstream terms conflict |
| `downloadUrl` | 328 / 403 | 81.4% | 75 | Blank when files require manual request, registration, or purchase |

## Methodology Notes

- Every number and chart above is generated directly from `datasets.json` with zero external dependencies and no wall-clock timestamps.
- Aggregate storage size (total GB/TB) and aggregate sample counts are deliberately omitted: entries report heterogeneous units, multilingual totals alongside Turkish subsets, and derived releases that overlap with upstream corpora (see [METHODOLOGY.md](../METHODOLOGY.md)).
- Multi-task entries are counted once by their primary task in the task-gap chart so category and catalog totals reconcile exactly.
