# Accessibility Statement

**Awesome Turkish Datasets** aims to make its searchable catalog site ([bilalabic.github.io/awesome-turkish-datasets](https://bilalabic.github.io/awesome-turkish-datasets/)), its statistics view (`stats/`), its generated dataset detail pages (`d/<slug>/`), and its repository documentation usable for as many people as possible, regardless of device, browser, or assistive technology.

## Target Standard

We aim to conform to the [Web Content Accessibility Guidelines (WCAG) 2.1](https://www.w3.org/TR/WCAG21/) at **Level AA** across the catalog site, statistics page, and dataset detail pages.

## Accessibility Features

The catalog site, statistics page, and detail pages include the following measures:

- **Keyboard navigation and focus visibility:** Interactive controls — category filter cards, search input, filter dropdowns (category, origin, access, task, license, and sort), sort headers, active filter chips, the download menu, the theme toggle, the scrollable catalog table container, and clickable filter and lineage links on `stats/` and dataset detail pages — are reachable by keyboard with visible `:focus-visible` focus rings. On the catalog page, press `/` to focus the search input and `Esc` to clear search or close the download menu; removing a filter chip moves focus to the next remaining chip or back to its control.
- **Skip links:** The catalog page provides a **Skip to catalog** link that becomes visible on keyboard focus and jumps directly to the dataset table (`#catalogTable`). The statistics page (`stats/`), generated dataset detail pages (`d/<slug>/`), and `404.html` provide a **Skip to content** link that becomes visible on keyboard focus and jumps directly to the main content (`#content`).
- **Semantic markup and ARIA:** Pages use semantic landmarks (`<main>`, `<header>`, `<nav>`, `<section>`, `<footer>`), structured headings, a labeled data table (`<caption>` and `<th scope="col">`) on the catalog page, and breadcrumb navigation (`aria-label="Breadcrumb"`) on the statistics and detail pages, with structured definition lists (`<dl>`) on dataset detail pages and labeled charts (`role="img"`, `aria-label`) paired with an expandable data table on `stats/`. On the catalog page, the active sorted column exposes `aria-sort` (`ascending` or `descending`), live filter and sort updates are announced through an `aria-live="polite"` status region, category filter buttons expose `aria-pressed`, external links include descriptive labels noting that they open in a new tab, and decorative symbols are hidden with `aria-hidden="true"`.
- **Light and dark themes:** The site respects the operating system's `prefers-color-scheme` preference and provides a manual light/dark theme toggle saved in `localStorage`. Access status indicators and selected category filters pair visual styling with text labels rather than relying on color alone.
- **Reduced motion:** CSS transitions are disabled when `prefers-reduced-motion: reduce` is active.
- **Responsive mobile layout:** Filter controls adapt across desktop (2-row layout preserving DOM/Tab order), tablet (`761px`–`1080px`), narrow tablet/mobile (`481px`–`760px` paired controls with a full-width Reset button), and small mobile (`480px` and below single-column stack). At viewport widths of `760px` and below, catalog table rows reflow into stacked cards with per-field labels while keeping table headers in the accessibility tree so screen readers retain column context. On `stats/`, summary grids and bar charts collapse into single columns below `600px` and data tables scroll horizontally inside contained wrappers. On dataset detail pages, metadata key-value grids stack into a single column on narrow viewports (`480px` and below).
- **Static HTML and alternative formats:** The catalog table, the `stats/` view, and all dataset detail pages are pre-rendered as static HTML so core content remains readable without JavaScript. The full catalog is also available in [`README.md`](README.md), [`analysis/README.md`](analysis/README.md), [`datasets.json`](datasets.json), and CSV format (`datasets.csv` on the catalog site).

## Known Limitations

Despite these efforts, some limitations remain:

- **Third-party dataset links:** The catalog links to external dataset cards, repositories, archives, and papers hosted by third parties (such as Hugging Face, GitHub, Zenodo, OPUS, and university pages). We do not control the accessibility of those external websites or the underlying dataset files.
- **Interactive controls require JavaScript:** While the pre-rendered catalog table, detail pages, and downloadable data files work without JavaScript, live search, filtering, sorting, and exporting the current filtered view require JavaScript enabled.
- **Wide desktop table at intermediate widths:** Between `761px` and `1080px` (or under high browser zoom before the `760px` card layout activates), the 10-column catalog table can require horizontal scrolling inside its keyboard-focusable container.
- **Manual assistive-technology testing:** Automated site checks (`scripts/check-site.mjs`) validate generated HTML structure on every pull request, but pages are not continuously tested across every screen reader, browser, and operating system combination.

## Reporting an Accessibility Issue

If you encounter an accessibility barrier on the catalog site, a dataset detail page, or the repository documentation, please let us know:

1. Open an issue on the [GitHub issues page](https://github.com/bilalabic/awesome-turkish-datasets/issues/new?labels=accessibility) (if GitHub does not pre-apply the label for your account, mention accessibility in the title or body so a maintainer can add the `accessibility` label).
2. If you prefer not to open a public issue or need an alternative contact route, reach out to [@bilalabic](https://github.com/bilalabic) on GitHub.

To help us reproduce and fix the problem, please include:

- The page URL (catalog index, detail page, or documentation file)
- Your browser, operating system, and any assistive technology or zoom setting used
- A short description of what happened and what you expected

Pull requests that improve accessibility are also welcome; see [`.github/CONTRIBUTING.md`](.github/CONTRIBUTING.md) for local build and validation steps.
