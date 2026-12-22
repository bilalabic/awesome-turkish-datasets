#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
//
// Builds the static site from _web/ and datasets.json.
//
//   node scripts/build-site.mjs [--out _site]
//
// The catalog table is pre-rendered so crawlers and readers without JavaScript see it.
// Every entry also gets a page at d/<slug>/. Output is deterministic and is never committed.
// No dependencies.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync, readdirSync, statSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { KEYS, CATEGORIES, ORIGINS, sortSection } from './build.mjs';
import { computeSummary, READINESS_TIERS, HOST_GROUPS, ORIGIN_BUCKETS } from './build-analysis.mjs';

const BASE = 'https://awesome-turkish-datasets.ilyntlabs.com/';
const REPO = 'https://github.com/ilynt/awesome-turkish-datasets';
const METHODOLOGY = `${REPO}/blob/main/METHODOLOGY.md`;
const SITE_NAME = 'Awesome Turkish Datasets';
const SITE_TAGLINE = 'A verified catalog of datasets for Turkish NLP, LLMs, speech and vision';
const OG_IMAGE = `${BASE}og.png`;
const ABOUT_PLACEHOLDER = '<p class="subtitle about" id="aboutLine">Turkish datasets, each checked against its own source.</p>';

const args = process.argv.slice(2);
const outIndex = args.indexOf('--out');
if (args.some((a, i) => a !== '--out' && i !== outIndex + 1) || (outIndex !== -1 && !args[outIndex + 1])) {
  console.error('Usage: node scripts/build-site.mjs [--out _site]');
  process.exit(2);
}
const root = resolve(import.meta.dirname, '..');
const out = resolve(outIndex === -1 ? '_site' : args[outIndex + 1]);

const read = file => readFileSync(join(root, file), 'utf8').replace(/\r\n/g, '\n');
const html = read('_web/index.html');
const rawJson = readFileSync(join(root, 'datasets.json'), 'utf8');
const data = JSON.parse(rawJson);
const summary = computeSummary(data, rawJson);

// ---------------------------------------------------------------- helpers

// Replace exactly one occurrence, so a changed template fails the build loudly.
function swap(text, from, to) {
  if (text.split(from).length !== 2) throw new Error(`index.html: expected exactly one of: ${from}`);
  return text.replace(from, () => to);
}

const esc = value => String(value)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// JSON inside a <script> block must not be able to close it.
const jsonLd = obj => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

const dash = value => (value && String(value).trim()) || '—';

function safeUrl(value) {
  if (!value || value === '—') return '';
  try {
    const url = new URL(value);
    return ['http:', 'https:'].includes(url.protocol) ? url.href : '';
  } catch {
    return '';
  }
}

// Missing month or day sorts as 00, matching scripts/build.mjs and the client.
function normalizeDate(value) {
  const match = String(value || '').trim().match(/^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?$/);
  if (!match) return '';
  const year = Number(match[1]);
  const month = match[2] === undefined ? 0 : Number(match[2]);
  const day = match[3] === undefined ? 0 : Number(match[3]);
  if (match[2] !== undefined && (month < 1 || month > 12)) return '';
  if (match[3] !== undefined) {
    if (day < 1 || day > 31) return '';
    const check = new Date(Date.UTC(year, month - 1, day));
    if (check.getUTCFullYear() !== year || check.getUTCMonth() !== month - 1 || check.getUTCDate() !== day) return '';
  }
  return `${match[1]}-${match[2] || '00'}-${match[3] || '00'}`;
}
const newestFirst = (a, b) => {
  const da = normalizeDate(a.released);
  const db = normalizeDate(b.released);
  if (da !== db) return da < db ? 1 : -1;
  return a.dataset.localeCompare(b.dataset, 'tr');
};

function accessClass(access) {
  const value = access.toLowerCase();
  if (value === 'open') return 'open';
  if (value === 'gated' || value.includes('required')) return 'gated';
  if (value === 'paid') return 'paid';
  return '';
}

const taskLabels = e => (e.task || '').split(';').map(t => t.trim()).filter(t => t && t !== '—');

// ---------------------------------------------------------------- slugs

// The slug function lives once, in index.html, between the marker comments.
const slugSource = html.match(/\/\/ slug:start\n([\s\S]*?)\/\/ slug:end/);
if (!slugSource) throw new Error('index.html: slug:start / slug:end markers not found');
const { slugify, assignSlugs } = new Function(`${slugSource[1]}\nreturn { slugify, assignSlugs };`)();

const slugs = assignSlugs(data.map(e => e.dataset), (name, slug) =>
  console.warn(`Warning: slug collision for "${name}", using "${slug}"`));
data.forEach((e, i) => { e.slug = slugs[i]; });
const pageUrl = e => `${BASE}d/${e.slug}/`;

function slugCountsOf(values) {
  const counts = new Map();
  for (const value of new Set(values.filter(Boolean))) {
    const slug = slugify(value);
    counts.set(slug, (counts.get(slug) || 0) + 1);
  }
  return counts;
}
const filterParam = (counts, value) => {
  const slug = slugify(value);
  return counts.get(slug) === 1 ? slug : value;
};
const categorySlugCounts = slugCountsOf(data.map(e => e.category));
const originSlugCounts = slugCountsOf([...ORIGINS, 'Not stated']);
const accessSlugCounts = slugCountsOf(data.map(e => e.access));
const taskSlugCounts = slugCountsOf(data.flatMap(taskLabels));
const LICENSE_TIERS = ['Permissive', 'ShareAlike', 'NC / Custom', 'Not stated'];
const licenseSlugCounts = slugCountsOf([...LICENSE_TIERS, ...data.map(e => e.license || 'Not stated')]);

const byName = new Map(data.map(e => [e.dataset, e]));
const parentEntries = e => String(e.derivativeOf || '')
  .split(';')
  .map(s => s.trim())
  .filter(Boolean)
  .map(name => byName.get(name))
  .filter(Boolean);
const childrenByName = new Map();
for (const e of data) {
  for (const parent of parentEntries(e)) {
    if (!childrenByName.has(parent.dataset)) childrenByName.set(parent.dataset, []);
    childrenByName.get(parent.dataset).push(e);
  }
}
for (const list of childrenByName.values()) list.sort(newestFirst);

// ---------------------------------------------------------------- counts

const count = category => data.filter(e => e.category === category).length;
const [nText, nSpeech, nVision] = CATEGORIES.map(count);
const aboutLine = `${data.length.toLocaleString('en-US')} datasets: ${nText.toLocaleString('en-US')} text, ${nSpeech.toLocaleString('en-US')} speech, ${nVision.toLocaleString('en-US')} vision. Each one is checked against its own source.`;

// ---------------------------------------------------------------- index

function renderRow(item) {
  const name = esc(item.dataset);
  // data-label feeds the stacked-card layout on narrow screens
  const cell = (text, label, cls = '') => `<td${cls ? ` class="${cls}"` : ''} data-label="${label}">${esc(dash(text))}</td>`;
  const sourceUrl = safeUrl(item.sourceUrl);
  const source = sourceUrl
    ? `<a class="source-link" href="${esc(sourceUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Source of ${name} (opens in a new tab)">Source ↗\uFE0E</a>`
    : '';
  const access = dash(item.access);
  const downloadUrl = safeUrl(item.downloadUrl);
  const label = dash(item.downloadLabel);
  const download = downloadUrl
    ? `<a class="download-link" href="${esc(downloadUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Files for ${name} (opens in a new tab)">${esc(label === '—' ? 'Open' : label)} ↗\uFE0E</a>`
    : '—';
  return [
    '<tr>',
    cell(item.released, 'Released'),
    `<td data-label="Dataset"><a class="dataset-name" href="./d/${item.slug}/">${name}</a>${source}</td>`,
    `<td data-label="Category"><span class="pill category-pill">${esc(dash(item.category))}</span></td>`,
    cell(item.description, 'Description', 'description'),
    cell(item.size, 'Size'),
    cell(item.scale, 'Scale', 'scale'),
    cell(item.task, 'Task', 'task'),
    cell(item.license, 'License', 'license'),
    `<td data-label="Access"><span class="${`pill ${accessClass(access)}`.trim()}">${esc(access)}</span></td>`,
    `<td data-label="Download">${download}</td>`,
    '</tr>'
  ].join('');
}

const indexLd = {
  '@context': 'https://schema.org',
  '@type': 'DataCatalog',
  name: SITE_NAME,
  alternateName: ['Türkçe Veri Setleri Kataloğu', 'Turkish Datasets Catalog'],
  description: `${SITE_TAGLINE}. ${data.length} datasets, each checked against its own source.`,
  url: BASE,
  inLanguage: 'en',
  about: { '@type': 'Language', name: 'Turkish', alternateName: 'tr' },
  license: 'https://creativecommons.org/licenses/by/4.0/',
  dataset: data.map(e => ({ '@type': 'Dataset', name: e.dataset, url: pageUrl(e) }))
};

let index = html;
index = swap(index, '<main class="page" id="app" hidden>', '<main class="page" id="app">');
index = swap(index, '<tbody id="datasetBody"></tbody>',
  `<tbody id="datasetBody">\n${[...data].sort(newestFirst).map(renderRow).join('\n')}\n</tbody>`);
// The default sort label comes from the template, so the no-JS line matches what render() prints first.
const defaultSort = html.match(/<option value="date-desc">([^<]*)<\/option>/);
if (!defaultSort) throw new Error('index.html: date-desc sort option not found');
index = swap(index, '<span id="resultCount" aria-live="polite">Loading catalog…</span>',
  `<span id="resultCount" aria-live="polite">Showing ${data.length.toLocaleString('en-US')} of ${data.length.toLocaleString('en-US')} · sorted by ${defaultSort[1]}</span>`);
index = swap(index, '<span class="stat-value" id="totalStat">—</span>', `<span class="stat-value" id="totalStat">${data.length.toLocaleString('en-US')}</span>`);
index = swap(index, '<span class="stat-value" id="textStat">—</span>', `<span class="stat-value" id="textStat">${nText.toLocaleString('en-US')}</span>`);
index = swap(index, '<span class="stat-value" id="speechStat">—</span>', `<span class="stat-value" id="speechStat">${nSpeech.toLocaleString('en-US')}</span>`);
index = swap(index, '<span class="stat-value" id="visionStat">—</span>', `<span class="stat-value" id="visionStat">${nVision.toLocaleString('en-US')}</span>`);
index = swap(index, ABOUT_PLACEHOLDER, `<p class="subtitle about" id="aboutLine">${esc(aboutLine)}</p>`);
index = swap(index, '</head>', `  ${jsonLd(indexLd)}\n</head>`);

// ---------------------------------------------------------------- detail pages

const styleBlock = html.match(/<style>[\s\S]*?<\/style>/)[0];
const detailStyle = `<style>
    .page.detail { width: min(860px, calc(100% - 32px)); }
    .crumbs { margin: 0 0 16px; color: var(--muted); font-size: 0.88rem; }
    .crumbs a { color: var(--muted); }
    .crumbs a:hover { color: var(--text); }
    #content:focus-visible { outline: 2px solid var(--ring); outline-offset: 2px; }
    .summary { margin: 16px 0 0; }
    .detail-description { margin: 8px 0 0; color: var(--muted); }
    .facts { display: grid; grid-template-columns: max-content 1fr; align-items: baseline; gap: 8px 24px; margin: 24px 0; padding: 24px; border-radius: var(--radius); background: var(--surface); }
    .facts dt { color: var(--muted); font-size: 0.8125rem; font-weight: 600; }
    .facts dd { margin: 0; min-width: 0; overflow-wrap: anywhere; }
    .related { padding-left: 24px; }
    .related li { margin: 4px 0; }
    @media (max-width: 480px) { .facts { grid-template-columns: 1fr; gap: 4px; padding: 16px; } .facts dd { margin-bottom: 8px; } }
  </style>`;

const FAVICON = `<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%230969da'/%3E%3Ctext x='16' y='23' font-size='20' font-weight='700' text-anchor='middle' fill='white' font-family='sans-serif'%3ET%3C/text%3E%3C/svg%3E" />`;
const SKIP_LINK = '<a class="skip-link" href="#content">Skip to content</a>';
const THEME_HEAD_SCRIPT = `<script>try { var t = localStorage.getItem('catalog-theme'); if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t; } catch (e) {}</script>`;
const THEME_BUTTON = '<button class="icon-button" id="themeToggle" type="button" aria-label="Toggle color theme" aria-pressed="false" title="Toggle color theme"><span aria-hidden="true">◐</span></button>';
const THEME_TOGGLE_SCRIPT = `<script>(function () {
    var btn = document.getElementById('themeToggle');
    if (!btn) return;
    var root = document.documentElement;
    var media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : { matches: false };
    function isDark() { return root.dataset.theme === 'dark' || (!root.dataset.theme && media.matches); }
    function sync() {
      var dark = isDark();
      var label = dark ? 'Dark theme active, switch to light theme' : 'Light theme active, switch to dark theme';
      btn.setAttribute('aria-pressed', String(dark));
      btn.setAttribute('aria-label', label);
      btn.title = dark ? 'Switch to light theme' : 'Switch to dark theme';
    }
    sync();
    if (media.addEventListener) media.addEventListener('change', sync);
    btn.addEventListener('click', function () {
      var next = isDark() ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('catalog-theme', next); } catch (e) {}
      sync();
    });
  })();</script>`;

const LICENSES = {
  'CC BY 4.0': 'https://creativecommons.org/licenses/by/4.0/',
  'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/',
  'CC BY-NC 4.0': 'https://creativecommons.org/licenses/by-nc/4.0/',
  'CC BY-NC-SA 4.0': 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
  'CC BY-ND 4.0': 'https://creativecommons.org/licenses/by-nd/4.0/',
  'CC BY-NC-ND 4.0': 'https://creativecommons.org/licenses/by-nc-nd/4.0/',
  'CC BY 3.0': 'https://creativecommons.org/licenses/by/3.0/',
  'CC BY-SA 3.0': 'https://creativecommons.org/licenses/by-sa/3.0/',
  'CC BY-NC 3.0': 'https://creativecommons.org/licenses/by-nc/3.0/',
  'CC BY-NC-SA 3.0': 'https://creativecommons.org/licenses/by-nc-sa/3.0/',
  'CC BY-NC-ND 3.0': 'https://creativecommons.org/licenses/by-nc-nd/3.0/',
  'CC BY 2.5': 'https://creativecommons.org/licenses/by/2.5/',
  'CC BY 2.0': 'https://creativecommons.org/licenses/by/2.0/',
  'CC BY 2.0 FR': 'https://creativecommons.org/licenses/by/2.0/fr/',
  'CC0 1.0': 'https://creativecommons.org/publicdomain/zero/1.0/',
  'Apache-2.0': 'https://www.apache.org/licenses/LICENSE-2.0',
  'MIT': 'https://opensource.org/licenses/MIT',
  'GPL-3.0': 'https://www.gnu.org/licenses/gpl-3.0.html',
  'LGPL-3.0': 'https://www.gnu.org/licenses/lgpl-3.0.html',
  'BSD-3-Clause': 'https://opensource.org/licenses/BSD-3-Clause',
  'MPL-2.0': 'https://www.mozilla.org/MPL/2.0/',
  'CDLA-Permissive-2.0': 'https://cdla.dev/permissive-2-0/',
  'ODC Attribution': 'https://opendatacommons.org/licenses/by/',
  'Gemma Terms of Use': 'https://ai.google.dev/gemma/terms'
};

function summaryOf(e) {
  const tasks = taskLabels(e);
  let text = `${e.dataset} is a Turkish ${tasks.length ? tasks.join(', ') + ' ' : ''}dataset in the ${e.category} section`;
  if (e.released) text += `, released ${e.released}`;
  text += '.';
  const contents = e.scale && e.size ? `${e.scale} (${e.size})` : e.scale || e.size;
  if (contents) text += ` It contains ${contents}.`;
  text += ` License: ${e.license || 'not stated by the source'}.`;
  if (e.access) text += ` Access: ${e.access}.`;
  return text;
}

function metaDescription(text) {
  if (text.length <= 160) return text;
  const cut = text.slice(0, 159);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s.,;:(]+$/, '') + '…';
}

function related(e) {
  const mine = new Set(taskLabels(e));
  const others = data.filter(o => o !== e);
  const shared = others.filter(o => taskLabels(o).some(t => mine.has(t))).sort(newestFirst);
  const picked = shared.slice(0, 6);
  if (picked.length < 6) {
    const sameCategory = others.filter(o => o.category === e.category && !picked.includes(o)).sort(newestFirst);
    picked.push(...sameCategory.slice(0, 6 - picked.length));
  }
  return picked;
}

function datasetLd(e, summary) {
  const description = e.description ? `${e.description.replace(/[.\s]+$/, '')}. ${summary}` : summary;
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: e.dataset,
    description,
    url: pageUrl(e)
  };
  const source = safeUrl(e.sourceUrl);
  if (source) ld.sameAs = source;
  if (e.access === 'Open') ld.isAccessibleForFree = true;
  else if (e.access === 'Paid') ld.isAccessibleForFree = false;
  if (LICENSES[e.license]) ld.license = LICENSES[e.license];
  ld.inLanguage = 'tr';
  ld.keywords = [...new Set([...taskLabels(e), e.category, 'Turkish'].filter(Boolean))];
  if (e.released) ld.datePublished = e.released;
  ld.includedInDataCatalog = { '@type': 'DataCatalog', name: SITE_NAME, url: BASE };
  const download = safeUrl(e.downloadUrl);
  if (download) ld.distribution = [{ '@type': 'DataDownload', contentUrl: download }];
  const paper = safeUrl(e.paperUrl);
  if (paper) ld.citation = paper;
  const parents = parentEntries(e);
  if (parents.length) {
    ld.isBasedOn = parents.map(p => ({ '@type': 'Dataset', name: p.dataset, url: pageUrl(p) }));
  }
  return ld;
}

function renderDetail(e) {
  const summary = summaryOf(e);
  const title = `${e.dataset} – Turkish dataset | ${SITE_NAME}`;
  const description = metaDescription(summary);
  const url = pageUrl(e);
  const source = safeUrl(e.sourceUrl);
  const download = safeUrl(e.downloadUrl);
  const paper = safeUrl(e.paperUrl);
  const parents = parentEntries(e);
  const children = childrenByName.get(e.dataset) || [];
  const ext = (href, text) => `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(text)} ↗\uFE0E</a>`;
  const categoryHtml = e.category
    ? `<a href="../../?category=${encodeURIComponent(filterParam(categorySlugCounts, e.category))}">${esc(e.category)}</a>`
    : '—';
  const originHtml = e.origin
    ? `<a href="../../?origin=${encodeURIComponent(filterParam(originSlugCounts, e.origin))}">${esc(e.origin)}</a>`
    : '—';
  const tasks = taskLabels(e);
  const taskHtml = tasks.length
    ? tasks.map(t => `<a href="../../?task=${encodeURIComponent(filterParam(taskSlugCounts, t))}">${esc(t)}</a>`).join('; ')
    : '—';
  const licenseHtml = e.license
    ? `<a href="../../?license=${encodeURIComponent(filterParam(licenseSlugCounts, e.license))}">${esc(e.license)}</a>`
    : '—';
  const rows = [
    ['Released', e.released ? esc(e.released) : '—'],
    ['Category', categoryHtml],
    ['Description', e.description ? esc(e.description) : '—'],
    ['Size', e.size ? esc(e.size) : '—'],
    ['Scale', e.scale ? esc(e.scale) : '—'],
    ['Task', taskHtml],
    ['Origin', originHtml],
    ...(parents.length ? [['Derived from', parents.map(p => `<a href="../${p.slug}/">${esc(p.dataset)}</a>`).join('; ')]] : []),
    ...(children.length ? [['Derived datasets', children.map(c => `<a href="../${c.slug}/">${esc(c.dataset)}</a>`).join('; ')]] : []),
    ['License', licenseHtml],
    ['Access', e.access ? esc(e.access) : '—'],
    ['Source', source ? ext(source, source) : '—'],
    ['Files', download ? ext(download, e.downloadLabel || 'Files') : '—'],
    ...(paper ? [['Paper', ext(paper, paper)]] : []),
    ['Last verified', e.lastVerified ? esc(e.lastVerified) : '—']
  ];
  const report = `${REPO}/issues/new?template=report-problem.yml&entry=${encodeURIComponent(e.dataset)}`;
  const list = related(e);
  return `<!doctype html>
<!-- SPDX-License-Identifier: Apache-2.0 -->
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="color-scheme" content="light dark" />
  <meta name="theme-color" content="#fbfbfc" media="(prefers-color-scheme: light)" />
  <meta name="theme-color" content="#121212" media="(prefers-color-scheme: dark)" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <link rel="canonical" href="${url}" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:type" content="article" />
  <meta property="og:image" content="${OG_IMAGE}" />
  <meta name="twitter:card" content="summary_large_image" />
  ${FAVICON}
  ${styleBlock}
  ${detailStyle}
  ${THEME_HEAD_SCRIPT}
  ${jsonLd(datasetLd(e, summary))}
</head>
<body>
  ${SKIP_LINK}
  <main class="page detail">
    <header class="topbar">
      <div>
        <p class="eyebrow"><a href="../../">${SITE_NAME}</a></p>
        <nav class="crumbs" aria-label="Breadcrumb"><a href="../../">Catalog</a> › ${categoryHtml} › <span aria-current="page">${esc(e.dataset)}</span></nav>
      </div>
      <div class="header-actions">
        <a class="button" href="../../">All datasets</a>
        <a class="button" href="../../stats/">Stats</a>
        ${THEME_BUTTON}
      </div>
    </header>

    <h1 id="content" tabindex="-1">${esc(e.dataset)}</h1>
    <p class="summary">${esc(summary)}</p>${e.description ? `\n    <p class="detail-description">${esc(e.description)}</p>` : ''}

    <dl class="facts">
${rows.map(([k, v]) => `      <dt>${k}</dt><dd>${v}</dd>`).join('\n')}
    </dl>

    <p><a href="${esc(report)}" target="_blank" rel="noopener noreferrer">Report a problem with this entry ↗\uFE0E</a></p>

    <section aria-labelledby="related-heading">
      <h2 id="related-heading">Related datasets</h2>
      <ul class="related">
${list.map(o => `        <li><a href="../${o.slug}/">${esc(o.dataset)}</a></li>`).join('\n')}
      </ul>
    </section>

    <footer>
      <span>Every entry is checked against the dataset's own source before it is listed. Maintained by <a href="https://ilyntlabs.com">Ilynt Labs</a>.</span>
      <span class="footer-links">
        <a href="../../">Catalog</a>
        <a href="../../stats/">Stats</a>
        <a href="${METHODOLOGY}" target="_blank" rel="noopener noreferrer">Methodology ↗\uFE0E</a>
      </span>
    </footer>
  </main>
  ${THEME_TOGGLE_SCRIPT}
</body>
</html>
`;
}

// ---------------------------------------------------------------- 404 page

const notFoundStyle = `<style>
    .page.not-found { width: min(860px, calc(100% - 32px)); }
    #content:focus-visible { outline: 2px solid var(--ring); outline-offset: 2px; }
    .not-found-card { margin: 24px 0; padding: 32px 24px; border-radius: var(--radius); background: var(--surface); }
    .not-found-code { margin: 0 0 8px; color: var(--muted); font-size: 0.875rem; font-weight: 600; letter-spacing: 0.04em; }
    .not-found-text { margin: 12px 0 0; max-width: 56ch; color: var(--muted); }
    .not-found-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 24px; }
  </style>`;

function render404() {
  const title = `Page not found | ${SITE_NAME}`;
  return `<!doctype html>
<!-- SPDX-License-Identifier: Apache-2.0 -->
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="color-scheme" content="light dark" />
  <meta name="robots" content="noindex" />
  <meta name="theme-color" content="#fbfbfc" media="(prefers-color-scheme: light)" />
  <meta name="theme-color" content="#121212" media="(prefers-color-scheme: dark)" />
  <title>${esc(title)}</title>
  ${FAVICON}
  ${styleBlock}
  ${notFoundStyle}
  ${THEME_HEAD_SCRIPT}
</head>
<body>
  ${SKIP_LINK}
  <main class="page not-found">
    <header class="topbar">
      <div>
        <p class="eyebrow"><a href="${BASE}">${SITE_NAME}</a></p>
      </div>
      <div class="header-actions">
        <a class="button" href="${BASE}">All datasets</a>
        <a class="button" href="${BASE}stats/">Stats</a>
        ${THEME_BUTTON}
      </div>
    </header>

    <section class="not-found-card" id="content" tabindex="-1" aria-labelledby="not-found-heading">
      <p class="not-found-code">404</p>
      <h1 id="not-found-heading">Page not found</h1>
      <p class="not-found-text">This page does not exist. A dataset entry may have been renamed or removed if its source could no longer be verified.</p>
      <div class="not-found-actions">
        <a class="button" href="${BASE}">Back to catalog</a>
        <a class="button" href="${REPO}" target="_blank" rel="noopener noreferrer">View repository ↗\uFE0E</a>
      </div>
    </section>

    <footer>
      <span>Every entry is checked against the dataset's own source before it is listed. Maintained by <a href="https://ilyntlabs.com">Ilynt Labs</a>.</span>
      <span class="footer-links">
        <a href="${BASE}">Catalog</a>
        <a href="${BASE}stats/">Stats</a>
        <a href="${METHODOLOGY}" target="_blank" rel="noopener noreferrer">Methodology ↗\uFE0E</a>
      </span>
    </footer>
  </main>
  ${THEME_TOGGLE_SCRIPT}
</body>
</html>
`;
}

// ---------------------------------------------------------------- stats page

const statsStyle = `<style>
    :root {
      --tier-perm: #3d915a;
      --tier-sa: #0969da;
      --tier-nc: #8250df;
      --tier-blank: #9aa5b1;
      --tier-gated: #d0a03a;
      --tier-paid: #cf6f69;
      --host-gh: #32383f;
      --origin-original: #3d915a;
      --origin-translated: #0969da;
      --origin-synthetic: #8250df;
      --origin-template: #d0a03a;
      --origin-derived: #1b7c83;
      --origin-unstated: #9aa5b1;
    }
    @media (prefers-color-scheme: dark) {
      :root:not([data-theme="light"]) {
        --tier-perm: #5ea376;
        --tier-sa: #5aa7f8;
        --tier-nc: #a985ea;
        --tier-blank: #57606a;
        --tier-gated: #c4a259;
        --tier-paid: #c47f7a;
        --host-gh: #c9d1d9;
        --origin-original: #5ea376;
        --origin-translated: #5aa7f8;
        --origin-synthetic: #a985ea;
        --origin-template: #c4a259;
        --origin-derived: #56b6c2;
        --origin-unstated: #57606a;
      }
    }
    :root[data-theme="dark"] {
      --tier-perm: #5ea376;
      --tier-sa: #5aa7f8;
      --tier-nc: #a985ea;
      --tier-blank: #57606a;
      --tier-gated: #c4a259;
      --tier-paid: #c47f7a;
      --host-gh: #c9d1d9;
      --origin-original: #5ea376;
      --origin-translated: #5aa7f8;
      --origin-synthetic: #a985ea;
      --origin-template: #c4a259;
      --origin-derived: #56b6c2;
      --origin-unstated: #57606a;
    }
    .page.stats-page { width: min(1120px, calc(100% - 32px)); }
    .crumbs { margin: 0 0 8px; color: var(--muted); font-size: 0.875rem; }
    .crumbs a { color: var(--muted); }
    .crumbs a:hover { color: var(--text); }
    #content:focus-visible { outline: 2px solid var(--ring); outline-offset: 2px; }
    .kpi-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; margin: 24px 0 32px; }
    .kpi-card { display: block; padding: 16px; border: 1px solid var(--border); border-radius: var(--radius); background: var(--surface); color: inherit; text-decoration: none; }
    a.kpi-card:hover { background: var(--surface-strong); border-color: var(--accent); }
    .kpi-card:focus-visible { outline: 2px solid var(--ring); outline-offset: 2px; }
    .kpi-value { display: block; font-size: 1.5rem; font-weight: 700; letter-spacing: -0.02em; line-height: 1.2; }
    .kpi-label { display: block; margin-top: 4px; font-size: 0.875rem; font-weight: 600; }
    .kpi-sub { display: block; margin-top: 2px; font-size: 0.78rem; color: var(--muted); }
    .stats-section { margin: 0 0 32px; padding: 24px; border: 1px solid var(--border); border-radius: var(--radius); background: var(--surface-2); }
    .stats-section h2 { margin: 0 0 4px; font-size: 1.15rem; font-weight: 650; }
    .section-desc { margin: 0 0 16px; color: var(--muted); font-size: 0.875rem; }
    .legend-row { display: flex; flex-wrap: wrap; gap: 8px 16px; margin: 0 0 16px; font-size: 0.8125rem; color: var(--text); }
    .legend-item { display: inline-flex; align-items: center; gap: 6px; }
    .swatch { width: 10px; height: 10px; border-radius: 2px; flex: 0 0 auto; }
    .stack-list { display: flex; flex-direction: column; gap: 12px; }
    .stack-row { display: grid; grid-template-columns: 200px minmax(0, 1fr) 156px; align-items: center; gap: 12px; }
    .stack-row.era-row { grid-template-columns: 126px minmax(0, 1fr) 68px; }
    .stack-row.era-row .stack-track { height: 18px; }
    .stack-label { font-size: 0.875rem; font-weight: 500; color: var(--text); text-decoration: none; text-align: right; }
    a.stack-label:hover { color: var(--accent); text-decoration: underline; }
    .stack-track { display: flex; height: 22px; border-radius: 4px; overflow: hidden; background: var(--surface); border: 1px solid var(--border); }
    .stack-seg { height: 100%; }
    .stack-meta { font-size: 0.8125rem; color: var(--muted); white-space: nowrap; }
    .stack-meta strong { color: var(--text); font-weight: 600; }
    .access-pills { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 16px; padding-top: 16px; border-top: 1px solid var(--border); }
    .pill-group-label { width: 100%; margin: 0 0 2px; font-size: 0.75rem; font-weight: 600; color: var(--muted); text-transform: uppercase; letter-spacing: 0.04em; }
    .filter-pill { display: inline-flex; align-items: center; gap: 6px; padding: 5px 11px; border: 1px solid var(--border); border-radius: 999px; background: var(--surface); color: var(--text); font-size: 0.8125rem; text-decoration: none; }
    .filter-pill:hover { border-color: var(--accent); color: var(--accent); }
    .filter-pill strong { font-weight: 600; }
    .growth-wrap svg { display: block; width: 100%; height: auto; }
    .growth-details { margin-top: 12px; }
    .growth-details summary { cursor: pointer; font-size: 0.8125rem; color: var(--muted); }
    .task-bars { display: flex; flex-direction: column; gap: 6px; }
    .task-row { display: grid; grid-template-columns: 230px minmax(0, 1fr) 108px; align-items: center; gap: 12px; padding: 3px 6px; border-radius: 6px; color: inherit; text-decoration: none; }
    .task-row:hover { background: var(--surface); }
    .task-row:focus-visible { outline: 2px solid var(--ring); outline-offset: 1px; }
    .task-name { font-size: 0.84rem; text-align: right; color: var(--text); }
    .task-row:hover .task-name { color: var(--accent); }
    .task-bar-outer { height: 14px; display: flex; align-items: center; }
    .task-bar-inner { display: flex; height: 14px; border-radius: 3px; overflow: hidden; }
    .task-count { font-size: 0.8rem; color: var(--muted); white-space: nowrap; }
    .task-count strong { color: var(--text); font-weight: 600; }
    .zero-flag { color: var(--dot-paid); }
    .two-col { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; margin-bottom: 32px; }
    .two-col .stats-section { margin-bottom: 0; }
    .rank-list { display: flex; flex-direction: column; gap: 8px; }
    .rank-row { display: grid; grid-template-columns: minmax(0, 1fr) 90px 52px; align-items: center; gap: 10px; padding: 3px 6px; border-radius: 6px; color: inherit; text-decoration: none; font-size: 0.84rem; }
    a.rank-row:hover { background: var(--surface); }
    a.rank-row:hover .rank-name { color: var(--accent); }
    .rank-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .rank-track { display: block; height: 8px; border-radius: 999px; background: var(--surface); overflow: hidden; }
    .rank-fill { display: block; height: 100%; border-radius: 999px; background: var(--accent); }
    .rank-val { text-align: right; font-variant-numeric: tabular-nums; color: var(--muted); font-size: 0.8125rem; }
    .mini-table-wrap { overflow-x: auto; max-width: 100%; }
    table.mini-table { display: table; width: 100%; min-width: 0; border-collapse: collapse; font-size: 0.84rem; font-variant-numeric: tabular-nums; }
    table.mini-table thead { display: table-header-group; position: static; width: auto; height: auto; margin: 0; overflow: visible; clip: auto; white-space: normal; }
    table.mini-table tbody { display: table-row-group; }
    table.mini-table tr { display: table-row; margin: 0; padding: 0; border: 0; border-radius: 0; }
    table.mini-table th, table.mini-table td { display: table-cell; position: static; padding: 8px 10px; border-bottom: 1px solid var(--border); background: transparent; box-shadow: none; text-align: left; text-transform: none; letter-spacing: 0; vertical-align: middle; }
    table.mini-table td::before { display: none; content: none; }
    table.mini-table th { color: var(--muted); font-weight: 600; font-size: 0.78rem; white-space: nowrap; }
    table.mini-table th:nth-child(5), table.mini-table td:nth-child(5) { text-align: right; }
    table.mini-table td.num, table.mini-table th.num { text-align: right; font-variant-numeric: tabular-nums; }
    table.mini-table tbody tr:last-child td { border-bottom: 0; }
    .subhead { margin: 20px 0 10px; font-size: 0.9rem; font-weight: 600; color: var(--muted); }
    @media (max-width: 900px) {
      .kpi-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .two-col { grid-template-columns: 1fr; }
      .stack-row { grid-template-columns: 140px minmax(0, 1fr) 136px; }
      .stack-row.era-row { grid-template-columns: 126px minmax(0, 1fr) 68px; }
      .task-row { grid-template-columns: 168px minmax(0, 1fr) 96px; }
    }
    @media (max-width: 600px) {
      .stats-section { padding: 16px; }
      .kpi-grid { grid-template-columns: 1fr; }
      .stack-row, .stack-row.era-row, .task-row { grid-template-columns: 1fr; gap: 4px; }
      .stack-label, .task-name { text-align: left; }
    }
  </style>`;

const TIER_VARS = {
  openPermissive: 'var(--tier-perm)',
  openShareAlike: 'var(--tier-sa)',
  openNcOrCustom: 'var(--tier-nc)',
  openUnstated: 'var(--tier-blank)',
  gatedOrRegistration: 'var(--tier-gated)',
  paid: 'var(--tier-paid)'
};

const HOST_VARS = {
  huggingface: 'var(--accent)',
  github: 'var(--host-gh)',
  elraLdc: 'var(--tier-paid)',
  doiArchive: 'var(--tier-perm)',
  other: 'var(--tier-blank)'
};

const ORIGIN_VARS = {
  Original: 'var(--origin-original)',
  Translated: 'var(--origin-translated)',
  Synthetic: 'var(--origin-synthetic)',
  Template: 'var(--origin-template)',
  Derived: 'var(--origin-derived)',
  unstated: 'var(--origin-unstated)'
};

function renderInlineGrowthSvg(s) {
  const W = 820;
  const H = 260;
  const pad = { top: 24, right: 16, bottom: 32, left: 40 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;
  const series = s.years.series;
  const rawMax = Math.max(...series.map(x => x.total), 1);
  const step = rawMax <= 100 ? 25 : 50;
  const maxY = Math.max(step, Math.ceil((rawMax * 1.1) / step) * step);
  const xStep = plotW / series.length;
  const barW = Math.min(36, Math.max(16, Math.floor(xStep * 0.56)));
  const yOf = v => pad.top + plotH - (v / maxY) * plotH;
  const catVars = {
    'Text, NLP & LLM': 'var(--accent)',
    'Speech & Audio': 'var(--dot-open)',
    'Vision, OCR & Multimodal': 'var(--dot-gated)'
  };
  const parts = [];
  for (let v = 0; v <= maxY; v += step) {
    const y = yOf(v).toFixed(1);
    parts.push(`<line x1="${pad.left}" y1="${y}" x2="${W - pad.right}" y2="${y}" stroke="var(--border)" ${v === 0 ? '' : 'stroke-dasharray="3 3"'} />`);
    parts.push(`<text x="${pad.left - 8}" y="${Number(y) + 4}" text-anchor="end" fill="var(--muted)" font-size="11">${v}</text>`);
  }
  series.forEach((row, idx) => {
    const cx = pad.left + (idx + 0.5) * xStep;
    const x = cx - barW / 2;
    let acc = 0;
    for (const cat of CATEGORIES) {
      const val = row.byCategory[cat] || 0;
      if (val <= 0) continue;
      const y1 = yOf(acc + val);
      const y2 = yOf(acc);
      parts.push(`<rect x="${x.toFixed(1)}" y="${y1.toFixed(1)}" width="${barW}" height="${Math.max(1, y2 - y1).toFixed(1)}" fill="${catVars[cat]}" />`);
      acc += val;
    }
    if (row.total > 0) {
      parts.push(`<text x="${cx.toFixed(1)}" y="${(yOf(row.total) - 5).toFixed(1)}" text-anchor="middle" fill="var(--muted)" font-size="11">${row.total}</text>`);
    }
    parts.push(`<text x="${cx.toFixed(1)}" y="${pad.top + plotH + 18}" text-anchor="middle" fill="var(--muted)" font-size="11">${esc(row.period)}</text>`);
  });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Annual dataset releases by modality from before 2016 to ${s.years.maxYear}">${parts.join('')}</svg>`;
}

function renderStatsPage() {
  const t = summary.totals;
  const title = `Catalog statistics | ${SITE_NAME}`;
  const description = `Interactive statistics for ${t.entries} verified Turkish datasets across modalities, origins, lineage, release years, licenses, tasks, and hosting platforms.`;
  const url = `${BASE}stats/`;

  const catHref = c => `../?category=${encodeURIComponent(filterParam(categorySlugCounts, c))}`;
  const originHref = o => `../?origin=${encodeURIComponent(filterParam(originSlugCounts, o))}`;
  const accHref = a => `../?access=${encodeURIComponent(filterParam(accessSlugCounts, a))}`;
  const taskHref = task => `../?task=${encodeURIComponent(filterParam(taskSlugCounts, task))}`;
  const licHref = lic => `../?license=${encodeURIComponent(filterParam(licenseSlugCounts, lic === '(unstated)' ? 'Not stated' : lic))}`;

  const tierLegend = READINESS_TIERS.map(tier =>
    `<span class="legend-item"><span class="swatch" style="background:${TIER_VARS[tier.key]}"></span>${esc(tier.label)}</span>`
  ).join('');

  const hostLegend = HOST_GROUPS.map(hg =>
    `<span class="legend-item"><span class="swatch" style="background:${HOST_VARS[hg.key]}"></span>${esc(hg.label)}</span>`
  ).join('');

  const originLegend = ORIGIN_BUCKETS.map(bucket =>
    `<span class="legend-item"><span class="swatch" style="background:${ORIGIN_VARS[bucket.key]}"></span>${esc(bucket.label)}</span>`
  ).join('');

  const renderOriginRow = row => {
    const segs = row.total > 0
      ? ORIGIN_BUCKETS.map(bucket => {
          const n = row.counts[bucket.key] || 0;
          if (!n) return '';
          const w = ((n / row.total) * 100).toFixed(2);
          return `<span class="stack-seg" style="width:${w}%;background:${ORIGIN_VARS[bucket.key]}" title="${esc(bucket.label)}: ${n}"></span>`;
        }).join('')
      : '';
    const origP = row.total > 0 ? Math.round(((row.counts.Original || 0) / row.total) * 100) : 0;
    const statedP = row.total > 0 ? Math.round(((row.total - (row.counts.unstated || 0)) / row.total) * 100) : 0;
    const labelHtml = row.href
      ? `<a class="stack-label" href="${esc(row.href)}">${esc(row.label)} (${row.total})</a>`
      : `<span class="stack-label">${esc(row.label)} (${row.total})</span>`;
    return `      <div class="stack-row">
        ${labelHtml}
        <div class="stack-track" role="img" aria-label="${esc(row.label)}: ${origP}% original, ${statedP}% stated origin">${segs}</div>
        <span class="stack-meta"><strong>${origP}% orig.</strong> · ${statedP}% stated</span>
      </div>`;
  };

  const originModalityRows = [
    { label: 'All catalog', href: '../', total: t.entries, counts: summary.origins.overall },
    ...summary.categories.map(c => ({ label: c.name, href: catHref(c.name), total: c.count, counts: summary.origins.byCategory[c.name] }))
  ].map(renderOriginRow).join('\n');

  const originEraRows = summary.origins.byEra
    .map(era => renderOriginRow({ label: era.label, href: null, total: era.total, counts: era.counts }))
    .join('\n');

  const originPills = ORIGIN_BUCKETS
    .filter(bucket => (summary.origins.overall[bucket.key] || 0) > 0)
    .map(bucket => {
      const count = summary.origins.overall[bucket.key] || 0;
      const share = t.entries ? Number(((count / t.entries) * 100).toFixed(1)) : 0;
      const href = originHref(bucket.filterValue);
      return `<a class="filter-pill" href="${esc(href)}"><span class="swatch" style="background:${ORIGIN_VARS[bucket.key]}"></span><span>${esc(bucket.label)}</span> <strong>${count}</strong> <span>(${share}%)</span></a>`;
    }).join('\n        ');

  const topParents = summary.lineage.topParents;
  const maxChildren = Math.max(...topParents.map(p => p.children), 1);
  const topParentRows = topParents.map(p => {
    const target = byName.get(p.dataset);
    const w = ((p.children / maxChildren) * 100).toFixed(1);
    const href = target ? `../d/${target.slug}/` : null;
    if (href) {
      return `        <a class="rank-row" href="${esc(href)}">
          <span class="rank-name">${esc(p.dataset)}</span>
          <span class="rank-track"><span class="rank-fill" style="width:${w}%"></span></span>
          <span class="rank-val" title="Direct derivatives">${p.children}</span>
        </a>`;
    }
    return `        <div class="rank-row">
          <span class="rank-name">${esc(p.dataset)}</span>
          <span class="rank-track"><span class="rank-fill" style="width:${w}%"></span></span>
          <span class="rank-val" title="Direct derivatives">${p.children}</span>
        </div>`;
  }).join('\n');

  const modalityRows = [
    { label: 'All catalog', href: '../', total: t.entries, tiers: summary.readinessTiers.overall },
    ...summary.categories.map(c => ({ label: c.name, href: catHref(c.name), total: c.count, tiers: c.tiers }))
  ].map(row => {
    const segs = READINESS_TIERS.map(tier => {
      const n = row.tiers[tier.key] || 0;
      if (!n) return '';
      const w = ((n / row.total) * 100).toFixed(2);
      return `<span class="stack-seg" style="width:${w}%;background:${TIER_VARS[tier.key]}" title="${esc(tier.label)}: ${n}"></span>`;
    }).join('');
    const permP = Math.round((row.tiers.openPermissive / row.total) * 100);
    const openN = row.tiers.openPermissive + row.tiers.openShareAlike + row.tiers.openNcOrCustom + row.tiers.openUnstated;
    const openP = Math.round((openN / row.total) * 100);
    return `      <div class="stack-row">
        <a class="stack-label" href="${esc(row.href)}">${esc(row.label)} (${row.total})</a>
        <div class="stack-track" role="img" aria-label="${esc(row.label)}: ${permP}% open permissive, ${openP}% open">${segs}</div>
        <span class="stack-meta"><strong>${permP}% perm.</strong> · ${openP}% open</span>
      </div>`;
  }).join('\n');

  const accessPills = summary.access.map(a =>
    `<a class="filter-pill" href="${esc(accHref(a.access))}"><span>${esc(a.access)}</span> <strong>${a.count}</strong> <span>(${a.sharePct}%)</span></a>`
  ).join('\n        ');

  const openTierPills = [
    { key: 'openPermissive', tier: 'Permissive', label: 'Open · Permissive' },
    { key: 'openShareAlike', tier: 'ShareAlike', label: 'Open · ShareAlike' },
    { key: 'openNcOrCustom', tier: 'NC / Custom', label: 'Open · NC / Custom' },
    { key: 'openUnstated', tier: 'Not stated', label: 'Open · Unstated' }
  ].map(item => {
    const count = summary.readinessTiers.overall[item.key] || 0;
    const share = t.entries ? Number(((count / t.entries) * 100).toFixed(1)) : 0;
    const href = `${accHref('Open')}&license=${encodeURIComponent(filterParam(licenseSlugCounts, item.tier))}`;
    return `<a class="filter-pill" href="${esc(href)}"><span class="swatch" style="background:${TIER_VARS[item.key]}"></span><span>${esc(item.label)}</span> <strong>${count}</strong> <span>(${share}%)</span></a>`;
  }).join('\n        ');

  const maxTaskTotal = Math.max(...summary.primaryTasks.map(x => x.total), 1);
  const taskRows = summary.primaryTasks.map(item => {
    const widthPct = ((item.total / maxTaskTotal) * 100).toFixed(2);
    const segs = READINESS_TIERS.map(tier => {
      const n = item.tiers[tier.key] || 0;
      if (!n) return '';
      const segPct = ((n / item.total) * 100).toFixed(2);
      return `<span class="stack-seg" style="width:${segPct}%;background:${TIER_VARS[tier.key]}" title="${esc(tier.label)}: ${n}"></span>`;
    }).join('');
    const perm = item.tiers.openPermissive;
    const permHtml = perm === 0 ? '<span class="zero-flag">0 perm.</span>' : `${perm} perm.`;
    return `      <a class="task-row" href="${esc(taskHref(item.task))}">
        <span class="task-name">${esc(item.task)}</span>
        <span class="task-bar-outer"><span class="task-bar-inner" style="width:${widthPct}%">${segs}</span></span>
        <span class="task-count"><strong>${item.total}</strong> (${permHtml})</span>
      </a>`;
  }).join('\n');

  const topLicenses = summary.licenses.slice(0, 14);
  const maxLic = Math.max(...topLicenses.map(l => l.count), 1);
  const licenseRows = topLicenses.map(l => {
    const label = l.license === '(unstated)' ? 'Not stated' : l.license;
    const w = ((l.count / maxLic) * 100).toFixed(1);
    return `        <a class="rank-row" href="${esc(licHref(l.license))}">
          <span class="rank-name">${esc(label)}</span>
          <span class="rank-track"><span class="rank-fill" style="width:${w}%"></span></span>
          <span class="rank-val">${l.count}</span>
        </a>`;
  }).join('\n');

  const eraRows = summary.hosting.byEra.map(era => {
    const segs = era.total > 0
      ? HOST_GROUPS.map(hg => {
          const n = era.counts[hg.key] || 0;
          if (!n) return '';
          const w = ((n / era.total) * 100).toFixed(2);
          return `<span class="stack-seg" style="width:${w}%;background:${HOST_VARS[hg.key]}" title="${esc(hg.label)}: ${n}"></span>`;
        }).join('')
      : '';
    const hfP = era.total > 0 ? Math.round(((era.counts.huggingface || 0) / era.total) * 100) : 0;
    return `        <div class="stack-row era-row">
          <span class="stack-label">${esc(era.label)}</span>
          <div class="stack-track">${segs}</div>
          <span class="stack-meta"><strong>${hfP}%</strong> HF</span>
        </div>`;
  }).join('\n');

  const topDomainRows = summary.hosting.topDomains.slice(0, 8).map(d =>
    `          <tr><td>${esc(d.domain)}</td><td class="num">${d.count}</td><td class="num">${d.sharePct}%</td></tr>`
  ).join('\n');

  const yearTableRows = summary.years.series.map(y =>
    `          <tr><td>${esc(y.period)}</td><td class="num">${y.byCategory['Text, NLP & LLM']}</td><td class="num">${y.byCategory['Speech & Audio']}</td><td class="num">${y.byCategory['Vision, OCR & Multimodal']}</td><td class="num">${y.total}</td><td class="num">${y.cumulative}</td></tr>`
  ).join('\n');

  const completenessRows = summary.completeness.map(c =>
    `          <tr><td><code>${esc(c.field)}</code></td><td class="num">${c.populated}</td><td class="num">${c.missing}</td><td class="num">${c.coveragePct}%</td></tr>`
  ).join('\n');

  const statsLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description,
    url,
    isPartOf: { '@type': 'DataCatalog', name: SITE_NAME, url: BASE }
  };

  return `<!doctype html>
<!-- SPDX-License-Identifier: Apache-2.0 -->
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="color-scheme" content="light dark" />
  <meta name="theme-color" content="#fbfbfc" media="(prefers-color-scheme: light)" />
  <meta name="theme-color" content="#121212" media="(prefers-color-scheme: dark)" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <link rel="canonical" href="${url}" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:type" content="website" />
  <meta property="og:image" content="${OG_IMAGE}" />
  <meta name="twitter:card" content="summary_large_image" />
  ${FAVICON}
  ${styleBlock}
  ${statsStyle}
  ${THEME_HEAD_SCRIPT}
  ${jsonLd(statsLd)}
</head>
<body>
  ${SKIP_LINK}
  <main class="page stats-page">
    <header class="topbar">
      <div>
        <p class="eyebrow"><a href="../">${SITE_NAME}</a></p>
        <nav class="crumbs" aria-label="Breadcrumb"><a href="../">Catalog</a> › <span aria-current="page">Stats</span></nav>
        <h1 id="content" tabindex="-1">Catalog statistics</h1>
        <p class="subtitle">Deterministic overview of ${t.entries.toLocaleString('en-US')} verified datasets. Click any modality, reuse tier, access type, origin, task, or license to filter the catalog.</p>
      </div>
      <div class="header-actions">
        <a class="button" href="../">All datasets</a>
        <a class="button" href="${REPO}/blob/main/analysis/README.md" target="_blank" rel="noopener noreferrer">Analysis ↗\uFE0E</a>
        ${THEME_BUTTON}
      </div>
    </header>

    <section class="kpi-grid" aria-label="Key catalog metrics">
      <a class="kpi-card" href="../">
        <span class="kpi-value">${t.entries.toLocaleString('en-US')}</span>
        <span class="kpi-label">Verified datasets</span>
        <span class="kpi-sub">${nText} text · ${nSpeech} speech · ${nVision} vision</span>
      </a>
      <a class="kpi-card" href="${esc(accHref('Open'))}">
        <span class="kpi-value">${t.open.toLocaleString('en-US')}</span>
        <span class="kpi-label">Open access (${t.openSharePct}%)</span>
        <span class="kpi-sub">Publicly downloadable</span>
      </a>
      <a class="kpi-card" href="${esc(accHref('Open'))}&amp;license=${encodeURIComponent(filterParam(licenseSlugCounts, 'Permissive'))}">
        <span class="kpi-value">${t.openPermissive.toLocaleString('en-US')}</span>
        <span class="kpi-label">Open · Permissive (${t.openPermissiveSharePct}%)</span>
        <span class="kpi-sub">CC0, CC BY, Apache, MIT, ODC</span>
      </a>
      <a class="kpi-card" href="${esc(accHref('Open'))}&amp;license=${encodeURIComponent(filterParam(licenseSlugCounts, 'Not stated'))}">
        <span class="kpi-value">${t.openUnstated.toLocaleString('en-US')}</span>
        <span class="kpi-label">Open · License unstated</span>
        <span class="kpi-sub">${t.openUnstatedShareOfOpenPct}% of open entries left blank</span>
      </a>
    </section>

    <section class="stats-section" aria-labelledby="readiness-heading">
      <h2 id="readiness-heading">Access and license readiness</h2>
      <p class="section-desc">Practical reuse breakdown across modalities. Blank licenses indicate unconfirmed or conflicting upstream terms per methodology.</p>
      <div class="legend-row">${tierLegend}</div>
      <div class="stack-list">
${modalityRows}
      </div>
      <div class="access-pills" aria-label="Filter by open reuse tier">
        <span class="pill-group-label">Open reuse tiers</span>
        ${openTierPills}
      </div>
      <div class="access-pills" aria-label="Filter by access condition">
        <span class="pill-group-label">Access conditions</span>
        ${accessPills}
      </div>
    </section>

    <section class="stats-section" aria-labelledby="origins-heading">
      <h2 id="origins-heading">Dataset origins and lineage</h2>
      <p class="section-desc">${summary.origins.classified} of ${t.entries} entries (${t.originClassifiedSharePct}%) have a verified creation origin; ${summary.lineage.derivedEntries} entries record direct in-catalog lineage (${summary.lineage.edges} edges across ${summary.lineage.distinctParents} upstream parents). Click any origin to filter the catalog or an upstream parent to open its detail page.</p>
      <div class="legend-row">${originLegend}</div>
      <h3 class="subhead">By modality</h3>
      <div class="stack-list">
${originModalityRows}
      </div>
      <h3 class="subhead">By release era (${summary.origins.undatedTotal} undated omitted)</h3>
      <div class="stack-list">
${originEraRows}
      </div>
      <div class="access-pills" aria-label="Filter by dataset origin">
        <span class="pill-group-label">Creation origins</span>
        ${originPills}
      </div>
      <h3 class="subhead">Most-referenced upstream datasets</h3>
      <div class="rank-list">
${topParentRows}
      </div>
    </section>

    <section class="stats-section" aria-labelledby="growth-heading">
      <h2 id="growth-heading">Releases by year</h2>
      <p class="section-desc">${summary.years.datedEntries} dated entries shown (${summary.years.undatedEntries} undated entries excluded from the time axis).</p>
      <div class="legend-row">
        <span class="legend-item"><span class="swatch" style="background:var(--accent)"></span>Text, NLP &amp; LLM</span>
        <span class="legend-item"><span class="swatch" style="background:var(--dot-open)"></span>Speech &amp; Audio</span>
        <span class="legend-item"><span class="swatch" style="background:var(--dot-gated)"></span>Vision, OCR &amp; Multimodal</span>
      </div>
      <div class="growth-wrap">${renderInlineGrowthSvg(summary)}</div>
      <details class="growth-details">
        <summary>View annual release table</summary>
        <div class="mini-table-wrap">
          <table class="mini-table">
            <thead><tr><th>Period</th><th class="num">Text</th><th class="num">Speech</th><th class="num">Vision</th><th class="num">Total</th><th class="num">Cumulative</th></tr></thead>
            <tbody>
${yearTableRows}
            </tbody>
          </table>
        </div>
      </details>
    </section>

    <section class="stats-section" aria-labelledby="tasks-heading">
      <h2 id="tasks-heading">Primary tasks and license gaps</h2>
      <p class="section-desc">All ${summary.primaryTasks.length} primary tasks sorted by entry count. ${t.zeroPermissiveTaskCount} primary tasks currently have zero open-permissive datasets. Click any row to view matching entries.</p>
      <div class="legend-row">${tierLegend}</div>
      <div class="task-bars">
${taskRows}
      </div>
    </section>

    <div class="two-col">
      <section class="stats-section" aria-labelledby="licenses-heading">
        <h2 id="licenses-heading">Top licenses</h2>
        <p class="section-desc">Click any license to filter the catalog.</p>
        <div class="rank-list">
${licenseRows}
        </div>
      </section>

      <section class="stats-section" aria-labelledby="hosting-heading">
        <h2 id="hosting-heading">Hosting concentration</h2>
        <p class="section-desc">Canonical source hosts by release era (${summary.hosting.undatedTotal} undated entries omitted from era rows).</p>
        <div class="legend-row">${hostLegend}</div>
        <div class="stack-list">
${eraRows}
        </div>
        <h3 class="subhead">Top canonical domains</h3>
        <div class="mini-table-wrap">
          <table class="mini-table">
            <thead><tr><th>Domain</th><th class="num">Entries</th><th class="num">Share</th></tr></thead>
            <tbody>
${topDomainRows}
            </tbody>
          </table>
        </div>
      </section>
    </div>

    <section class="stats-section" aria-labelledby="completeness-heading">
      <h2 id="completeness-heading">Metadata completeness</h2>
      <p class="section-desc">Fields are populated only when verifiable from canonical sources; <code>derivativeOf</code> and <code>paperUrl</code> are conditional fields rather than missing metadata (SHA-256: <code>${summary.source.sha256.slice(0, 12)}</code>).</p>
      <div class="mini-table-wrap">
        <table class="mini-table">
          <thead><tr><th>Field</th><th class="num">Populated</th><th class="num">Blank</th><th class="num">Coverage</th></tr></thead>
          <tbody>
${completenessRows}
          </tbody>
        </table>
      </div>
    </section>

    <footer>
      <span>Every entry is checked against the dataset's own source before it is listed. Maintained by <a href="https://ilyntlabs.com">Ilynt Labs</a>.</span>
      <span class="footer-links">
        <a href="../">Catalog</a>
        <a href="../datasets.json" download>datasets.json</a>
        <a href="${METHODOLOGY}" target="_blank" rel="noopener noreferrer">Methodology ↗\uFE0E</a>
      </span>
    </footer>
  </main>
  ${THEME_TOGGLE_SCRIPT}
</body>
</html>
`;
}

// ---------------------------------------------------------------- text files

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[BASE, `${BASE}stats/`, ...data.map(pageUrl)].map(u => `  <url><loc>${esc(u)}</loc></url>`).join('\n')}
</urlset>
`;

const robots = `User-agent: *
Allow: /

Sitemap: ${BASE}sitemap.xml
`;

const llms = `# ${SITE_NAME}

> ${SITE_TAGLINE}. ${data.length} entries, each with a release date, size, license, access type, and source-verified provenance.

Every entry is checked against the dataset's own source before it is listed. Dates, sizes, licenses, access types, creation origins, in-catalog lineage, and canonical papers are copied from primary sources, and any value a source does not state is left blank rather than guessed. An entry that cannot be verified is removed.

## Catalog

- [datasets.json](${BASE}datasets.json): the full catalog as JSON, one 16-field object per dataset (including \`origin\`, \`derivativeOf\`, \`paperUrl\`, and \`lastVerified\`)
- [datasets.csv](${BASE}datasets.csv): the full catalog as CSV (16 columns), one row per dataset
- [Catalog statistics](${BASE}stats/): interactive breakdown by modality, year, access, license, origin, lineage, task, and host
- [llms-full.txt](${BASE}llms-full.txt): every entry as Markdown, grouped by section
- [Methodology](${METHODOLOGY}): how entries are verified

## Sections

${CATEGORIES.map(c => `- ${c}: ${count(c)} datasets`).join('\n')}
`;

// RFC 4180 quoting with LF line endings, matching the 16 documented KEYS.
const csvField = value => (/[",\r\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value);
const datasetsCsv = [
  KEYS,
  ...data.map(e => KEYS.map(k => String(e[k] ?? '')))
].map(row => row.map(csvField).join(',')).join('\n') + '\n';

function fullEntry(e) {
  const fields = [
    e.released && `Released: ${e.released}`,
    e.description && `Description: ${e.description}`,
    e.scale && `Scale: ${e.scale}`,
    e.size && `Size: ${e.size}`,
    e.task && `Task: ${e.task}`,
    e.origin && `Origin: ${e.origin}`,
    e.derivativeOf && `Derived from: ${e.derivativeOf}`,
    `License: ${e.license || 'not stated'}`,
    e.access && `Access: ${e.access}`,
    e.sourceUrl && `Source: ${e.sourceUrl}`,
    e.downloadUrl && `${e.downloadLabel || 'Files'}: ${e.downloadUrl}`,
    e.paperUrl && `Paper: ${e.paperUrl}`,
    e.lastVerified && `Last verified: ${e.lastVerified}`
  ].filter(Boolean).join(' | ');
  return `### ${e.dataset}\n${pageUrl(e)}\n${fields}\n`;
}

const llmsFull = `# ${SITE_NAME}

> ${SITE_TAGLINE}.

${CATEGORIES.map(c => `## ${c}\n\n${sortSection(data.filter(e => e.category === c)).map(fullEntry).join('\n')}`).join('\n')}`;

// ---------------------------------------------------------------- write

const write = (file, text) => {
  const target = join(out, file);
  mkdirSync(join(target, '..'), { recursive: true });
  writeFileSync(target, text, 'utf8');
};

mkdirSync(out, { recursive: true });
rmSync(join(out, 'd'), { recursive: true, force: true });
rmSync(join(out, 'stats'), { recursive: true, force: true });
write('index.html', index);
write('stats/index.html', renderStatsPage());
write('404.html', render404());
copyFileSync(join(root, 'datasets.json'), join(out, 'datasets.json'));
write('datasets.csv', datasetsCsv);
for (const e of data) write(`d/${e.slug}/index.html`, renderDetail(e));
write('sitemap.xml', sitemap);
write('robots.txt', robots);
write('llms.txt', llms);
write('llms-full.txt', llmsFull);
// Every other file in _web/ (og.png, search-engine verification files and so on)
// is published unchanged at the site root. index.html is the template rendered above.
for (const name of readdirSync(join(root, '_web'))) {
  if (name === 'index.html') continue;
  const source = join(root, '_web', name);
  if (statSync(source).isFile()) copyFileSync(source, join(out, name));
}

console.log(`Built ${out}: index + stats + ${data.length} detail pages, 404, datasets.csv, sitemap with ${data.length + 2} URLs.`);
