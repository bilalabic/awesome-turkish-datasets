# Contributing

Thanks for helping. Corrections and additions are welcome, and a blank field is a perfectly good contribution.

## What is listed

The catalog lists datasets for Turkish across language, speech, vision and multimodal AI. Each one has a Turkish portion that can be identified, a documented place to get it, and values checked against the dataset's own sources. Open, gated, registration-gated, application-gated and paid datasets are all listed, with their conditions stated. [METHODOLOGY.md](../METHODOLOGY.md) has the full rules.

## Two ways to contribute

**Open an issue.** No Git needed. Use the forms to [suggest a dataset](https://github.com/bilalabic/awesome-turkish-datasets/issues/new?template=suggest-dataset.yml) or [report a problem](https://github.com/bilalabic/awesome-turkish-datasets/issues/new?template=report-problem.yml) with an entry.

**Send a pull request.** Edit only `datasets.json`, plus `scripts/readme.tmpl.md` if you are changing prose. Do not edit `README.md`, `analysis/`, or `assets/` by hand. Using Node.js 24, run:

```sh
node scripts/build.mjs
node scripts/check.mjs
node scripts/build-site.mjs --out _site
node scripts/check-site.mjs --dir _site
```

`node scripts/build.mjs` regenerates `README.md` (including entries, task group headings and totals), `analysis/README.md`, `analysis/summary.json`, and `assets/*.svg` from `datasets.json`, `scripts/task-groups.json` and `scripts/readme.tmpl.md`. `node scripts/check.mjs` validates the entries and `README.md` against the conventions below. The last two commands build and validate the static site in `_site` (ignored by Git). CI runs `node scripts/check.mjs`, `node scripts/build.mjs --check`, `node scripts/build-site.mjs --out _site` and `node scripts/check-site.mjs --dir _site` on Node.js 24 for every pull request.

## Entry fields

Each entry in `datasets.json` has 16 ordered string fields (`""` when unknown or inapplicable); see [METHODOLOGY.md](../METHODOLOGY.md#metadata) and [How to read an entry](../README.md#how-to-read-an-entry). In short:

- **Release date:** the earliest verifiable public release. For a dataset first published on Hugging Face, that is when its repository was created. The 2022-03-02 date Hugging Face shows for migrated datasets is not a release date.
- **Size:** the size of the data files, in decimal units (KB, MB, GB).
- **Task:** one or more controlled labels from [`scripts/task-groups.json`](../scripts/task-groups.json), with the primary task first and additional labels separated by `; `.
- **License:** recorded only when it covers the data, not just the code or documentation. Leave it blank when the dataset's own sources disagree.
- **Access:** one of `Open`, `Gated`, `Registration Required`, `Application Required` or `Paid`.
- **Description:** 8 words or fewer. Say when the data is synthetic, translated or derived.
- **Origin:** one of `Original`, `Translated`, `Synthetic`, `Template`, `Derived`, or blank when undocumented or substantially mixed.
- **Derivative of (`derivativeOf`):** exact `dataset` name(s) of direct upstream parent(s) already listed in `datasets.json`, separated by `; ` (leave blank for standalone entries or external upstreams).
- **Paper URL (`paperUrl`):** canonical paper link (`arXiv`, `ACL Anthology`, `DOI`, or official proceedings page) when distinct from `sourceUrl` and `downloadUrl`.
- **Last verified (`lastVerified`):** UTC `YYYY-MM-DD` date of the most recent live inspection of the primary source; leave blank if not directly inspected.

You do not need to update README entries, task group headings, totals, analysis tables, or charts by hand: running `node scripts/build.mjs` updates them automatically from `datasets.json`, and CI verifies all generated files with `node scripts/build.mjs --check`.

## Disclosure

Authors are welcome to submit their own datasets. Please say whether you are the author, maintainer, employer or funder. A disclosed relationship does not count against a submission.

A dataset released by an individual or a company less than 14 days earlier, with no paper or institutional publisher, waits until it is 14 days old. A wait is not a rejection.

## What is not listed

- Mirrors and re-uploads of a dataset already listed
- Bundles of datasets that are already listed on their own
- Undocumented data uploads
- Datasets with no obtainable copy
- Papers without released data
- Datasets whose main role is to promote a product, service or website
- Datasets that expose personal contact or ID details, such as phone numbers, email addresses or ID numbers

## What happens next

Every submission is checked against its source, whoever sends it. Values may be adjusted to match what the source says. A missing value is better than a guess.

## Code of conduct

Participation in this repository is governed by the [Code of Conduct](../CODE_OF_CONDUCT.md).

## Security and accessibility

- See the [Security Policy](../SECURITY.md) to report a vulnerability in the site or scripts, or to request urgent removal of a dataset that exposes personal data.
- See the [Accessibility Statement](../ACCESSIBILITY.md) for the catalog site's accessibility practices, known limitations, and how to report an accessibility issue.
