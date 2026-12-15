<!-- Generated from datasets.json by scripts/build.mjs. Do not edit by hand; run: node scripts/build.mjs -->
# Catalog Analysis

Deterministic profile of **424 verified datasets** in [`datasets.json`](../datasets.json) (SHA-256: `48e9840a67ab`, machine-readable snapshot: [`summary.json`](summary.json)).

## Key Findings

- **Open access vs. permissive licensing:** 361 of 424 entries (85.1%) are openly downloadable, but only **120 (28.3%)** carry an open permissive license (`CC0 1.0`, `CC BY`, `Apache-2.0`, `MIT`, `BSD-3-Clause`, `CDLA-Permissive-2.0`, `ODC Attribution`). Another **155 open entries (42.9% of open)** have their license intentionally left blank because the source does not specify a data license or upstream terms conflict.
- **Task-level bottlenecks:** **4 of 35 primary tasks** currently have zero open-permissive datasets, and **6 tasks** have 3 or fewer entries in total.
- **Recent release acceleration:** 238 of 424 entries (56.1%) were released in 2024–2026.
- **Platform concentration:** Canonical sources hosted on Hugging Face rose from **12.4%** (2022 and earlier) to **89.5%** (2024–2026), while persistent DOI repositories (Zenodo / OSF) account for **12 entries (2.8%)** across the entire catalog.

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
| **All catalog** | 424 | 120 (28.3%) | 51 | 35 | 155 (36.6%) | 32 | 31 |
| Text, NLP & LLM | 300 | 85 (28.3%) | 46 | 20 | 108 (36%) | 24 | 17 |
| Speech & Audio | 57 | 15 (26.3%) | 4 | 4 | 17 (29.8%) | 5 | 12 |
| Vision, OCR & Multimodal | 67 | 20 (29.9%) | 1 | 11 | 30 (44.8%) | 3 | 2 |

## Primary Tasks and License Gaps

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/task-license-gaps-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../assets/task-license-gaps.svg">
  <img alt="Primary tasks by license readiness" src="../assets/task-license-gaps.svg">
</picture>

### Primary Tasks Without Open-Permissive Datasets (4)

| Primary task | Entries | Open · ShareAlike | Open · NC / Custom | Open · Unstated | Gated / Reg. / Paid |
| :--- | ---: | ---: | ---: | ---: | ---: |
| News Classification | 4 | 0 | 0 | 4 | 0 |
| Audio Captioning | 3 | 0 | 0 | 3 | 0 |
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
| **All catalog** | 424 | 257 (60.6%) | 57 (13.4%) | 29 | 12 (2.8%) | 69 |
| 2022 and earlier | 137 | 17 (12.4%) | 45 (32.8%) | 18 | 5 (3.6%) | 52 |
| 2023 | 39 | 27 (69.2%) | 4 (10.3%) | 7 | 0 (0%) | 1 |
| 2024–2026 | 238 | 213 (89.5%) | 8 (3.4%) | 4 | 7 (2.9%) | 6 |

## Metadata Completeness

| Field | Populated | Coverage | Blank | Notes |
| :--- | ---: | ---: | ---: | :--- |
| `released` | 414 / 424 | 97.6% | 10 | Undated entries are excluded from time-series axes |
| `description` | 424 / 424 | 100% | 0 | Verified from canonical source |
| `size` | 374 / 424 | 88.2% | 50 | Blank when stored download size could not be measured from the source |
| `scale` | 415 / 424 | 97.9% | 9 | Verified from canonical source |
| `task` | 424 / 424 | 100% | 0 | Verified from canonical source |
| `license` | 249 / 424 | 58.7% | 175 | Left blank when source does not state a data license or upstream terms conflict |
| `downloadUrl` | 348 / 424 | 82.1% | 76 | Blank when files require manual request, registration, or purchase |

## Methodology Notes

- Every number and chart above is generated directly from `datasets.json` with zero external dependencies and no wall-clock timestamps.
- Aggregate storage size (total GB/TB) and aggregate sample counts are deliberately omitted: entries report heterogeneous units, multilingual totals alongside Turkish subsets, and derived releases that overlap with upstream corpora (see [METHODOLOGY.md](../METHODOLOGY.md)).
- Multi-task entries are counted once by their primary task in the task-gap chart so category and catalog totals reconcile exactly.
