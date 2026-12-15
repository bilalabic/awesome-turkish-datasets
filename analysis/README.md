<!-- Generated from datasets.json by scripts/build.mjs. Do not edit by hand; run: node scripts/build.mjs -->
# Catalog Analysis

Deterministic profile of **440 verified datasets** in [`datasets.json`](../datasets.json) (SHA-256: `c018fc090cd5`, machine-readable snapshot: [`summary.json`](summary.json)).

## Key Findings

- **Open access vs. permissive licensing:** 377 of 440 entries (85.7%) are openly downloadable, but only **132 (30%)** carry an open permissive license (`CC0 1.0`, `CC BY`, `Apache-2.0`, `MIT`, `BSD-3-Clause`, `CDLA-Permissive-2.0`, `ODC Attribution`). Another **158 open entries (41.9% of open)** have their license intentionally left blank because the source does not specify a data license or upstream terms conflict.
- **Task-level bottlenecks:** **1 of 35 primary tasks** currently have zero open-permissive datasets, and **5 tasks** have 3 or fewer entries in total.
- **Recent release acceleration:** 254 of 440 entries (57.7%) were released in 2024–2026.
- **Platform concentration:** Canonical sources hosted on Hugging Face rose from **12.4%** (2022 and earlier) to **89%** (2024–2026), while persistent DOI repositories (Zenodo / OSF) account for **16 entries (3.6%)** across the entire catalog.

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
| **All catalog** | 440 | 132 (30%) | 52 | 35 | 158 (35.9%) | 32 | 31 |
| Text, NLP & LLM | 307 | 92 (30%) | 46 | 20 | 108 (35.2%) | 24 | 17 |
| Speech & Audio | 61 | 16 (26.2%) | 4 | 4 | 20 (32.8%) | 5 | 12 |
| Vision, OCR & Multimodal | 72 | 24 (33.3%) | 2 | 11 | 30 (41.7%) | 3 | 2 |

## Primary Tasks and License Gaps

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/task-license-gaps-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../assets/task-license-gaps.svg">
  <img alt="Primary tasks by license readiness" src="../assets/task-license-gaps.svg">
</picture>

### Primary Tasks Without Open-Permissive Datasets (1)

| Primary task | Entries | Open · ShareAlike | Open · NC / Custom | Open · Unstated | Gated / Reg. / Paid |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Audio Captioning | 3 | 0 | 0 | 3 | 0 |

## Hosting Concentration and Archival Risk

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/hosting-concentration-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../assets/hosting-concentration.svg">
  <img alt="Hosting platform concentration by release era" src="../assets/hosting-concentration.svg">
</picture>

| Era | Entries | Hugging Face | GitHub | ELRA / LDC | Zenodo / OSF (DOI) | Academic & Other |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| **All catalog** | 440 | 270 (61.4%) | 58 (13.2%) | 29 | 16 (3.6%) | 67 |
| 2022 and earlier | 137 | 17 (12.4%) | 45 (32.8%) | 18 | 6 (4.4%) | 51 |
| 2023 | 39 | 27 (69.2%) | 4 (10.3%) | 7 | 0 (0%) | 1 |
| 2024–2026 | 254 | 226 (89%) | 9 (3.5%) | 4 | 10 (3.9%) | 5 |

## Metadata Completeness

| Field | Populated | Coverage | Blank | Notes |
| :--- | ---: | ---: | ---: | :--- |
| `released` | 430 / 440 | 97.7% | 10 | Undated entries are excluded from time-series axes |
| `description` | 440 / 440 | 100% | 0 | Verified from canonical source |
| `size` | 390 / 440 | 88.6% | 50 | Blank when stored download size could not be measured from the source |
| `scale` | 431 / 440 | 98% | 9 | Verified from canonical source |
| `task` | 440 / 440 | 100% | 0 | Verified from canonical source |
| `license` | 262 / 440 | 59.5% | 178 | Left blank when source does not state a data license or upstream terms conflict |
| `downloadUrl` | 363 / 440 | 82.5% | 77 | Blank when files require manual request, registration, or purchase |

## Methodology Notes

- Every number and chart above is generated directly from `datasets.json` with zero external dependencies and no wall-clock timestamps.
- Aggregate storage size (total GB/TB) and aggregate sample counts are deliberately omitted: entries report heterogeneous units, multilingual totals alongside Turkish subsets, and derived releases that overlap with upstream corpora (see [METHODOLOGY.md](../METHODOLOGY.md)).
- Multi-task entries are counted once by their primary task in the task-gap chart so category and catalog totals reconcile exactly.
