# Methodology

This document describes how datasets are discovered, reviewed, verified, and added to **Awesome Turkish Datasets**.

The goal is to build a broad but reliable catalog of datasets available for Turkish while keeping the repository simple, transparent, and easy to maintain.

## Catalog Scope

Datasets are organized into three main areas:

* **Text, NLP & LLM**
* **Speech & Audio**
* **Vision, OCR & Multimodal**

The repository documentation and metadata are written in English. Official dataset names are preserved and are not translated.

## Research Workflow

Dataset discovery follows a staged process rather than adding results directly from web searches.

```text
Existing catalogs and resource lists
        ↓
Candidate dataset inventory
        ↓
Deduplication
        ↓
Official-source verification
        ↓
Independent gap search
        ↓
Final catalog
```

### 1. Existing Sources

The first stage collects candidate datasets from existing Turkish dataset catalogs, resource lists, academic surveys, GitHub repositories, Hugging Face collections, and other established sources.

At this stage, the objective is discovery rather than complete metadata verification.

### 2. Candidate Inventory

Dataset names and source links are collected into a temporary candidate inventory.

The same dataset may appear in several sources. These occurrences are consolidated before detailed verification begins.

### 3. Deduplication

Exact mirrors and duplicate uploads are treated as a single dataset. When a dataset is published on several platforms, the entry links to the creator's own release: the project page, the paper, the repository, or the archive record the creator cites. Copies on other platforms are not listed separately.

Different official versions may remain separate when they represent distinct releases.

Derived datasets may be listed separately when they introduce meaningful changes such as translation, annotation, filtering, merging, augmentation, expansion, or task conversion. Their description names the datasets they are built from. A re-upload, re-split, or format conversion is not a meaningful change.

### 4. Verification

Each candidate is checked against primary sources whenever possible.

Preferred sources are:

1. Official dataset pages or dataset cards
2. Official repositories
3. Dataset papers
4. Project or institutional pages

Third-party catalogs and awesome lists are primarily used for discovery.

Missing metadata is not guessed.

Before an entry is listed, the data itself is inspected rather than only its description: the files are located and opened, the Turkish content is confirmed by reading actual samples, and the license is read where the data is distributed. A language tag, a split named after a language, or a figure repeated by another catalog is treated as a claim to be checked, not as evidence.

### 5. Independent Gap Search

After existing catalogs have been consolidated and deduplicated, additional searches are performed to find datasets that may have been missed.

Research may include:

* GitHub
* Hugging Face
* ACL Anthology
* arXiv and academic publications
* Zenodo
* OPUS
* OpenSLR
* Dataverse
* Mendeley Data
* Kaggle
* University and research laboratory pages
* Shared-task and benchmark repositories

Both English and Turkish search terms are used.

## Inclusion Criteria

A dataset may be included when:

* It was originally created or collected in Turkish.
* It is a published Turkish translation of another dataset.
* It is multilingual but contains a clearly identifiable Turkish subset.
* It is intended for training, evaluation, benchmarking, or research.
* Its existence and Turkish relevance can be verified.
* A documented access or source page is available.

Benchmark and evaluation datasets are included.

There is no minimum size. A small dataset can be listed when its source states what the instances are, how they were produced, and where the files can be obtained.

Datasets do not need to be freely downloadable. Gated, registration-required, application-required, and paid datasets may also be listed when their access conditions are clearly documented.

## Multilingual Datasets

Being multilingual is not enough for inclusion.

A multilingual dataset is included only when the Turkish portion can be clearly identified through at least one of the following:

* A dedicated `tr` or `Turkish` split
* A Turkish configuration or selectable language
* A language filter that allows Turkish data to be isolated
* A documented Turkish sample, sentence, token, image, pair, or audio-hour count
* A clearly defined Turkish evaluation subset

A dataset is not included solely because a model trained on it supports Turkish or because Turkish may be present somewhere in the corpus.

## Dataset Origin

Each entry records the creation origin of its primary Turkish payload in `origin` using a controlled vocabulary:

* **Original** — created, recorded, annotated, or collected directly in Turkish from raw non-dataset sources
* **Translated** — created by translating another language into Turkish (human, machine, or LLM translation)
* **Synthetic** — primary Turkish payload newly generated in Turkish by an AI/ML model (such as an LLM, TTS, voice cloning, or diffusion model), even when seeded from an upstream corpus
* **Template** — primary Turkish payload deterministically generated from hand-crafted templates, grammars, or lexicons
* **Derived** — curated or transformed from an existing named dataset or corpus (filtering, cleaning, subsetting, merging, alignment, audio restoration, or adding new annotations) without translating into Turkish or generating new primary Turkish content
* **Blank (`""`)** — primary source does not document creation origin, or the Turkish payload substantially mixes multiple origin mechanisms (for example, original questions paired with LLM-generated answers, mixed original/translated benchmark suites, or bidirectional bitext without a single foreign-to-Turkish direction)

Multilingual scope is orthogonal to creation origin (`Multilingual-TR` is retired). Multilingual datasets are classified strictly by how their **Turkish portion** was created.

When more than one mechanism applies to the primary Turkish payload (and the dataset is not a heterogeneous mix left blank), precedence runs **Template > Synthetic > Translated > Derived > Original**. Using a model solely to translate foreign text counts as `Translated`, and using a model solely to filter, score, or restore existing Turkish data counts as `Derived`. Origin is recorded only from explicit primary-source evidence and is never inferred without evidence.

## Generated and Translated Data

Synthetic, template-generated, model-generated, and machine-translated datasets may be listed.

When the source states how the data was produced, the description says so, for example "Synthetic", "Template-based", or "Machine-translated". Rows that were generated, augmented, or labeled automatically are not described as collected or manually annotated. When the source does not say, the entry does not guess.

## Exclusion Criteria

The catalog generally excludes:

* Model repositories without a released dataset
* Multilingual datasets whose Turkish portion cannot be identified
* Exact mirrors or duplicate uploads
* Test files, demos, and samples that are not documented as a resource for others
* Undocumented data dumps
* Unreleased or only announced datasets
* Resources whose dataset status or Turkish relevance cannot be verified
* Datasets that exist mainly to promote a product, service, or website
* Datasets that expose contact or identity details of private individuals, such as phone numbers, email addresses, or ID numbers

Dataset collections and resource lists may be used as discovery sources, but they are not counted as individual datasets.

## Submissions

Anyone may suggest a dataset, including its author.

A submitter who is the author, maintainer, employer, or funder of a dataset says so in the pull request or issue. A disclosed relationship does not count against a dataset. A relationship that was not disclosed and comes to light later can lead to the entry being held or removed.

Every submission is verified the same way, whoever sends it. A page written by the dataset's author can confirm what the dataset contains, but not that others use it.

Datasets published by companies, including paid ones, are listed on the same terms as any other. Signs that a dataset exists mainly to promote something include fields that route users to a product or website, and the same submission sent to many lists at once. Neither sign decides on its own.

A dataset released by an individual or a company less than 14 days before it is submitted, without a paper or an institutional publisher, waits until it is 14 days old. A wait is not a rejection.

Contributors do not need to edit `README.md`, `analysis/`, or `assets/` by hand. After editing `datasets.json`, run `node scripts/build.mjs` to regenerate `README.md` (including task groups and totals), `analysis/`, and `assets/`, and run `node scripts/check.mjs` to validate the changes; CI checks that all generated files are up to date on every pull request.

## Metadata

Each entry in `datasets.json` has the following 16 fields, in this order. Every key is present on every object as a string (`""` when unknown or inapplicable). The README is generated from the first 12 fields; the last 4 fields power provenance analysis, filtering, and dataset detail pages.

| Field             | Description                                                                                                                   |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| **released**      | First documented public release: `YYYY`, `YYYY-MM` or `YYYY-MM-DD`; empty when unknown                                        |
| **dataset**       | Official dataset name (must not contain `;`)                                                                                  |
| **category**      | Section of the README: Text, NLP & LLM; Speech & Audio; or Vision, OCR & Multimodal                                           |
| **description**   | Short description drawn from the official page, paper, or dataset card                                                        |
| **sourceUrl**     | Canonical source: dataset card, repository, catalog record, or project page                                                   |
| **downloadLabel** | Link text for the download link (usually `Files`)                                                                             |
| **downloadUrl**   | Direct location of the files, where one is known                                                                              |
| **size**          | Storage size, with a qualifier such as (Turkish subset) when needed; a leading `~` means approximate                          |
| **scale**         | Samples, sentences, tokens, hours, images, pairs, etc.                                                                        |
| **task**          | Controlled task label(s) (`scripts/task-groups.json`); primary task first, others separated by `; `                           |
| **license**       | Published license of the data itself; empty when it could not be established                                                  |
| **access**        | Open, Gated, Registration Required, Application Required, or Paid                                                             |
| **origin**        | Creation origin of the Turkish portion: `Original`, `Translated`, `Synthetic`, `Template`, `Derived`, or empty when unknown/mixed |
| **derivativeOf**  | Exact `dataset` name(s) of direct upstream catalog parent(s) in `datasets.json`, separated by `; `; empty otherwise           |
| **paperUrl**      | Canonical paper URL introducing or describing the dataset when distinct from `sourceUrl` and `downloadUrl`; empty otherwise   |
| **lastVerified**  | UTC `YYYY-MM-DD` date of the most recent live primary-source inspection; empty when uninspectable                             |

Missing optional metadata does not automatically disqualify an otherwise valid dataset.

Unknown values remain unspecified until they can be verified.

### Lineage (`derivativeOf`)

`derivativeOf` records direct upstream dependencies that are **already listed in `datasets.json`**, using exact canonical `dataset` names separated by `; `. The catalog enforces an acyclic graph (no self-references or cycles), and `;` is reserved as the separator and forbidden inside dataset names.

* Record only direct catalog parents (for example, link a QA set built from a filtered subset to that subset rather than also listing the raw base crawl), while permitting genuine multi-parent entries.
* External upstreams that are not listed in `datasets.json` leave `derivativeOf` blank and remain documented in `description`.
* `origin` and `derivativeOf` are independent: an entry with `origin: "Derived"` may have an external upstream (`derivativeOf: ""`), while an `Original` recording or `Synthetic` generation seeded from a listed dataset still records that listed parent in `derivativeOf`.

### Papers (`paperUrl`)

`paperUrl` links to the canonical publication that introduces or documents the dataset, when distinct from `sourceUrl` and `downloadUrl` (compared case-insensitively without scheme, `www.`, trailing slash, or `#fragment`, while preserving `?query`).

* Canonical URL preference: `https://arxiv.org/abs/<id>` > `https://aclanthology.org/<id>/` > `https://doi.org/<doi>` > official open proceedings or journal landing page.
* Hugging Face dataset URLs are rejected in `paperUrl`, and entries whose `sourceUrl` is already the paper leave `paperUrl` blank.

### Verification Dates (`lastVerified`)

`lastVerified` is a strict `YYYY-MM-DD` UTC calendar date recording when the entry's live primary source (files/samples, Turkish content, license, and access conditions) was directly inspected.

* `lastVerified` must be on or before today (UTC) and not earlier than `released` when `released` is set.
* Leave `lastVerified` blank when a primary source is unreachable, behind maintenance or anti-bot gates, or otherwise could not be inspected directly.
* Do not bump `lastVerified` on typo fixes, taxonomy renames, or mechanical schema edits, and never auto-stamp it from build scripts.

## Size and Scale

`Size` and `Scale` represent different information.

Examples of **Size**:

* 850 MB
* 4.2 GB
* 120 GB

Examples of **Scale**:

* 120K samples
* 2.5M sentences
* 450 hours
* 80K images
* 35K question-answer pairs

For multilingual datasets, Turkish-specific scale should be preferred over the total multilingual dataset size whenever possible.

## Licenses

The license is the one stated by the dataset's own license file, dataset card, or paper, and it must cover the data rather than only the code or the documentation.

A license that a platform fails to detect is not a conflict when the license file names one. The license is left unspecified when the dataset's own sources disagree, or when a derived dataset states a license that its sources do not allow.

## Social Media Data

Datasets of social media posts may be listed with the license stated by their publisher. The description says that the data consists of posts, for example tweets. The catalog does not certify that redistributing the posts complies with the terms of the platform they came from.

## Release Dates

`Released` refers to the earliest verifiable public release of the dataset.

For a dataset first published on Hugging Face, this is the date its repository was created. The 2022-03-02 creation date that Hugging Face shows for datasets migrated to the Hub is not a release date.

Repository commit dates should not automatically be treated as dataset release dates.

When a release date cannot be verified reliably, it should remain unspecified.

## Dataset Versions

An entry's release date is the release of its first version. Its links, size, and scale describe the latest version and are updated when a new version appears.

Official dataset versions may be listed separately when they represent meaningful releases.

If a newer version contains all or part of an older dataset, both may remain in the catalog for historical completeness.

However, overlapping data should not be counted twice in future aggregate statistics.

## Ordering

Datasets are organized under the three main catalog sections and grouped within each section under task subheadings defined in `scripts/task-groups.json`. When a dataset carries more than one task label, it is listed once under the group of its primary (first) task.

Within each task group, datasets are ordered by release date from newest to oldest whenever reliable release information is available, with undated entries listed alphabetically at the end.

## Maintenance Principle

The catalog prioritizes verifiable information over inflated dataset counts.

A smaller number of well-documented datasets is more useful than a larger list containing uncertain, duplicated, or unverifiable resources.

> **Comprehensive, but verifiable.**
