#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
//
// Validates the built static site output against datasets.json.
//
//   node scripts/check-site.mjs [--dir _site]
//
// Prints every error and exits 1 if there is at least one. No dependencies.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { resolve, join } from 'node:path';
import vm from 'node:vm';
import { KEYS, ORIGINS } from './build.mjs';
import { computeSummary, ORIGIN_BUCKETS, PERMISSIVE_LICENSES, SHAREALIKE_LICENSES } from './build-analysis.mjs';

const BASE = 'https://bilalabic.github.io/awesome-turkish-datasets/';

const REQUIRED_FILES = [
  'index.html',
  'stats/index.html',
  '404.html',
  'datasets.json',
  'datasets.csv',
  'sitemap.xml',
  'robots.txt',
  'llms.txt',
  'llms-full.txt',
  'og.png'
];

const TEMPLATE_LEAK_RE = /undefined|"null"|>null</;

const args = process.argv.slice(2);
let dirArg = '_site';
let sawDir = false;
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--dir' && !sawDir && args[i + 1]) {
    dirArg = args[++i];
    sawDir = true;
  } else {
    console.error('Usage: node scripts/check-site.mjs [--dir _site]');
    process.exit(2);
  }
}

const root = resolve(import.meta.dirname, '..');
const dir = resolve(dirArg);

let rootJsonBuf;
let data;
try {
  rootJsonBuf = readFileSync(join(root, 'datasets.json'));
  data = JSON.parse(rootJsonBuf.toString('utf8').replace(/^\uFEFF/, ''));
} catch (e) {
  console.error(`Cannot read datasets.json: ${e.message}`);
  process.exit(2);
}
if (!Array.isArray(data)) {
  console.error('datasets.json must contain a top-level array');
  process.exit(2);
}

let slugify;
let assignSlugs;
let webLicenseTiers;
let webPermissiveLicenses;
let webShareAlikeLicenses;
let webOrigins;
let webCsvFields;
try {
  const templateHtml = readFileSync(join(root, '_web', 'index.html'), 'utf8').replace(/\r\n/g, '\n');
  const slugSource = templateHtml.match(/\/\/ slug:start\n([\s\S]*?)\/\/ slug:end/);
  if (!slugSource) throw new Error('slug:start / slug:end markers not found');
  ({ slugify, assignSlugs } = vm.runInNewContext(
    `(() => {\n${slugSource[1]}\nreturn { slugify, assignSlugs };\n})()`,
    Object.create(null),
    { filename: '_web/index.html#slug' }
  ));
  const tierSource = templateHtml.match(/\/\/ license-tiers:start\n([\s\S]*?)\/\/ license-tiers:end/);
  if (!tierSource) throw new Error('license-tiers:start / license-tiers:end markers not found');
  ({
    LICENSE_TIERS: webLicenseTiers,
    PERMISSIVE_LICENSES: webPermissiveLicenses,
    SHAREALIKE_LICENSES: webShareAlikeLicenses
  } = vm.runInNewContext(
    `(() => {\n${tierSource[1]}\nreturn { LICENSE_TIERS, PERMISSIVE_LICENSES, SHAREALIKE_LICENSES };\n})()`,
    Object.create(null),
    { filename: '_web/index.html#license-tiers' }
  ));
  const originsSource = templateHtml.match(/\/\/ origins:start\n([\s\S]*?)\/\/ origins:end/);
  if (!originsSource) throw new Error('origins:start / origins:end markers not found');
  ({ ORIGINS: webOrigins } = vm.runInNewContext(
    `(() => {\n${originsSource[1]}\nreturn { ORIGINS };\n})()`,
    Object.create(null),
    { filename: '_web/index.html#origins' }
  ));
  const csvFieldsSource = templateHtml.match(/\/\/ csv-fields:start\n([\s\S]*?)\/\/ csv-fields:end/);
  if (!csvFieldsSource) throw new Error('csv-fields:start / csv-fields:end markers not found');
  ({ CSV_FIELDS: webCsvFields } = vm.runInNewContext(
    `(() => {\n${csvFieldsSource[1]}\nreturn { CSV_FIELDS };\n})()`,
    Object.create(null),
    { filename: '_web/index.html#csv-fields' }
  ));
} catch (e) {
  console.error(`Cannot load template helpers from _web/index.html: ${e.message}`);
  process.exit(2);
}

const summary = computeSummary(data, rootJsonBuf.toString('utf8'));
const expectedSlugs = assignSlugs(data.map(e => e.dataset));
const entryBySlug = new Map(expectedSlugs.map((slug, i) => [slug, data[i]]));
const slugByName = new Map(data.map((e, i) => [e.dataset, expectedSlugs[i]]));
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
const taskLabels = e => (e.task || '').split(';').map(t => t.trim()).filter(t => t && t !== '—');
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
const taskSlugCounts = slugCountsOf(data.flatMap(taskLabels));
const licenseSlugCounts = slugCountsOf([...webLicenseTiers, ...data.map(e => e.license || 'Not stated')]);

const errors = [];
const err = (target, msg) => errors.push(`${target ? `${target}: ` : ''}${msg}`);

const sameSet = (a, b) => a.size === b.size && [...a].every(v => b.has(v));
const sameArray = (a, b) => Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((v, i) => v === b[i]);
if (!sameSet(webPermissiveLicenses, PERMISSIVE_LICENSES)) {
  err('_web/index.html', 'PERMISSIVE_LICENSES does not match scripts/build-analysis.mjs');
}
if (!sameSet(webShareAlikeLicenses, SHAREALIKE_LICENSES)) {
  err('_web/index.html', 'SHAREALIKE_LICENSES does not match scripts/build-analysis.mjs');
}
if (!sameArray(webOrigins, ORIGINS)) {
  err('_web/index.html', `ORIGINS does not match scripts/build.mjs (expected ${JSON.stringify(ORIGINS)})`);
}
if (!sameArray(webCsvFields, KEYS)) {
  err('_web/index.html', `CSV_FIELDS does not match scripts/build.mjs KEYS (expected ${JSON.stringify(KEYS)})`);
}

let checkedJsonLdBlocks = 0;
let checkedInlineScripts = 0;
let sitemapLocCount = 0;
const foundDetailSlugs = new Set();

function finish() {
  console.log(
    `check-site: ${dir} — ${REQUIRED_FILES.length} core files, ${foundDetailSlugs.size} detail pages, ` +
    `${sitemapLocCount} sitemap URLs, ${checkedJsonLdBlocks} JSON-LD blocks, ${checkedInlineScripts} inline scripts`
  );
  if (errors.length) {
    console.log(`\n${errors.length} error(s):`);
    errors.forEach(m => console.log('  ' + m));
    process.exit(1);
  }
  console.log('No errors.');
}

if (!existsSync(dir) || !statSync(dir).isDirectory()) {
  err(dirArg, 'site output directory does not exist or is not a directory');
  finish();
}

// ---------------------------------------------------------------- helpers

function getAttr(attrs, name) {
  const re = new RegExp(`(?:^|\\s)${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s"'>]+))`, 'i');
  const m = re.exec(attrs);
  return m ? (m[1] ?? m[2] ?? m[3] ?? '') : null;
}

function hasAttr(attrs, name) {
  return new RegExp(`(?:^|\\s)${name}(?:\\s*=|\\s|$)`, 'i').test(attrs);
}

function unescapeXml(value) {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'");
}

function isHttpUrl(value) {
  if (!value || /\s/.test(value)) return false;
  try {
    const u = new URL(value);
    return (u.protocol === 'http:' || u.protocol === 'https:') && u.hostname !== '';
  } catch {
    return false;
  }
}

function safeUrl(value) {
  if (!value || value === '—') return '';
  try {
    const u = new URL(value);
    return ['http:', 'https:'].includes(u.protocol) ? u.href : '';
  } catch {
    return '';
  }
}

function parseCsvRfc4180(text) {
  const rows = [];
  let row = [];
  let field = '';
  let state = 'start';
  let line = 1;
  let recordStartLine = 1;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (state === 'start') {
      if (row.length === 0) recordStartLine = line;
      if (ch === '"') {
        state = 'quoted';
      } else if (ch === ',') {
        row.push('');
      } else if (ch === '\n') {
        row.push('');
        rows.push({ line: recordStartLine, fields: row });
        row = [];
        line += 1;
      } else {
        field = ch;
        state = 'unquoted';
      }
    } else if (state === 'unquoted') {
      if (ch === ',') {
        row.push(field);
        field = '';
        state = 'start';
      } else if (ch === '\n') {
        row.push(field);
        rows.push({ line: recordStartLine, fields: row });
        field = '';
        row = [];
        state = 'start';
        line += 1;
      } else if (ch === '"') {
        return { error: `line ${line}: unescaped quote inside unquoted field` };
      } else {
        field += ch;
      }
    } else if (state === 'quoted') {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i += 1;
        } else {
          state = 'afterQuote';
        }
      } else {
        if (ch === '\n') line += 1;
        field += ch;
      }
    } else if (state === 'afterQuote') {
      if (ch === ',') {
        row.push(field);
        field = '';
        state = 'start';
      } else if (ch === '\n') {
        row.push(field);
        rows.push({ line: recordStartLine, fields: row });
        field = '';
        row = [];
        state = 'start';
        line += 1;
      } else {
        return { error: `line ${line}: unexpected character ${JSON.stringify(ch)} after closing quote` };
      }
    }
  }

  if (state === 'quoted') {
    return { error: `line ${line}: unterminated quoted field` };
  }
  if (state === 'unquoted' || state === 'afterQuote') {
    row.push(field);
    rows.push({ line: recordStartLine, fields: row });
  } else if (row.length > 0) {
    row.push('');
    rows.push({ line: recordStartLine, fields: row });
  }

  return { rows };
}

function inspectScripts(relPath, htmlText) {
  const jsonLds = [];
  const re = /<script\b((?:[^>"']|"[^"]*"|'[^']*')*)>([\s\S]*?)<\/script\s*>/gi;
  let match;
  let scriptIndex = 0;
  let lastEnd = 0;

  while ((match = re.exec(htmlText)) !== null) {
    scriptIndex += 1;
    lastEnd = re.lastIndex;
    const attrs = match[1] || '';
    const body = match[2] || '';
    if (hasAttr(attrs, 'src')) continue;

    const rawType = getAttr(attrs, 'type');
    const mime = rawType === null ? '' : rawType.split(';')[0].trim().toLowerCase();

    if (mime === 'application/ld+json') {
      checkedJsonLdBlocks += 1;
      try {
        const parsed = JSON.parse(body);
        if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
          err(relPath, `JSON-LD in <script> #${scriptIndex} must be a JSON object`);
        } else {
          jsonLds.push(parsed);
        }
      } catch (e) {
        err(relPath, `invalid JSON-LD in <script> #${scriptIndex}: ${e.message}`);
      }
      continue;
    }

    if (mime === '' || mime === 'text/javascript' || mime === 'application/javascript') {
      checkedInlineScripts += 1;
      try {
        new vm.Script(body, { filename: `${relPath}#script-${scriptIndex}` });
      } catch (e) {
        err(relPath, `syntax error in inline <script> #${scriptIndex}: ${e.message}`);
      }
    }
  }

  if (/<script\b/i.test(htmlText.slice(lastEnd))) {
    err(relPath, 'unclosed <script> tag');
  }

  return { jsonLds };
}

function stripRawTextElements(htmlText) {
  return htmlText
    .replace(/<script\b(?:[^>"']|"[^"]*"|'[^']*')*>[\s\S]*?<\/script\s*>/gi, '')
    .replace(/<style\b(?:[^>"']|"[^"]*"|'[^']*')*>[\s\S]*?<\/style\s*>/gi, '');
}

function inspectPageChrome(relPath, htmlText) {
  const markup = stripRawTextElements(htmlText);
  const hrefs = new Set();
  const ids = new Set();

  for (const m of markup.matchAll(/<[a-z][a-z0-9-]*\b((?:[^>"']|"[^"]*"|'[^']*')*)>/gi)) {
    const id = getAttr(m[1], 'id');
    if (id) ids.add(id);
  }

  let skipTarget = null;
  for (const m of markup.matchAll(/<a\b((?:[^>"']|"[^"]*"|'[^']*')*)>/gi)) {
    const attrs = m[1];
    const rawHref = getAttr(attrs, 'href');
    const href = rawHref === null ? null : unescapeXml(rawHref);
    if (href !== null) hrefs.add(href);

    const cls = (getAttr(attrs, 'class') || '').trim().split(/\s+/).filter(Boolean);
    if (cls.includes('skip-link') && skipTarget === null) {
      skipTarget = href ?? '';
    }

    const target = getAttr(attrs, 'target');
    if (target && target.toLowerCase() === '_blank') {
      const relTokens = new Set((getAttr(attrs, 'rel') || '').toLowerCase().trim().split(/\s+/).filter(Boolean));
      if (!relTokens.has('noopener') || !relTokens.has('noreferrer')) {
        err(relPath, `external link ${JSON.stringify(href || '')} with target="_blank" must set rel="noopener noreferrer"`);
      }
    }
  }

  if (skipTarget === null) {
    err(relPath, 'missing .skip-link anchor');
  } else if (!/^#[^\s#]+$/.test(skipTarget)) {
    err(relPath, `.skip-link href must be a fragment target (found ${JSON.stringify(skipTarget)})`);
  } else if (!ids.has(skipTarget.slice(1))) {
    err(relPath, `.skip-link target ${JSON.stringify(skipTarget)} does not match any element id`);
  }

  let themeButton = null;
  for (const m of markup.matchAll(/<button\b((?:[^>"']|"[^"]*"|'[^']*')*)>([\s\S]*?)<\/button\s*>/gi)) {
    if (getAttr(m[1], 'id') === 'themeToggle') {
      themeButton = { attrs: m[1], body: m[2] };
      break;
    }
  }
  if (!themeButton) {
    err(relPath, 'missing #themeToggle button');
  } else {
    const pressed = getAttr(themeButton.attrs, 'aria-pressed');
    if (pressed !== 'true' && pressed !== 'false') {
      err(relPath, `#themeToggle must set aria-pressed="false" or "true" (found ${JSON.stringify(pressed)})`);
    }
    const hasHiddenIcon = [...themeButton.body.matchAll(/<span\b((?:[^>"']|"[^"]*"|'[^']*')*)>/gi)]
      .some(m => getAttr(m[1], 'aria-hidden') === 'true');
    if (!hasHiddenIcon) {
      err(relPath, '#themeToggle icon must be wrapped in <span aria-hidden="true">');
    }
  }

  return { markup, hrefs };
}

// ---------------------------------------------------------------- required files

const presentFiles = new Set();
for (const file of REQUIRED_FILES) {
  const fullPath = join(dir, file);
  if (!existsSync(fullPath)) {
    err(file, 'required file is missing');
    continue;
  }
  const stat = statSync(fullPath);
  if (!stat.isFile()) {
    err(file, 'expected a regular file');
    continue;
  }
  if (stat.size === 0) {
    err(file, 'file is empty');
    continue;
  }
  presentFiles.add(file);
}

// ---------------------------------------------------------------- datasets.json

if (presentFiles.has('datasets.json')) {
  const siteJsonBuf = readFileSync(join(dir, 'datasets.json'));
  if (!rootJsonBuf.equals(siteJsonBuf)) {
    err('datasets.json', `byte content differs from repository datasets.json (${siteJsonBuf.length} vs ${rootJsonBuf.length} bytes)`);
  }
}

// ---------------------------------------------------------------- datasets.csv

if (presentFiles.has('datasets.csv')) {
  const csvText = readFileSync(join(dir, 'datasets.csv'), 'utf8');
  if (csvText.startsWith('\uFEFF')) {
    err('datasets.csv', 'contains UTF-8 BOM');
  }
  if (csvText.includes('\r')) {
    err('datasets.csv', 'contains CR (\\r); expected LF-only line endings');
  }
  if (!csvText.endsWith('\n')) {
    err('datasets.csv', 'missing trailing LF');
  }
  const normalizedCsv = csvText.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  const parsed = parseCsvRfc4180(normalizedCsv);
  if (parsed.error) {
    err('datasets.csv', `RFC 4180 parse error: ${parsed.error}`);
  } else {
    const { rows } = parsed;
    if (rows.length === 0) {
      err('datasets.csv', 'contains no rows');
    } else {
      const header = rows[0].fields;
      if (header.length !== KEYS.length || KEYS.some((k, i) => header[i] !== k)) {
        err('datasets.csv', `header does not match KEYS (expected ${KEYS.join(',')}; found ${header.join(',')})`);
      }
      const dataRowCount = rows.length - 1;
      if (dataRowCount !== data.length) {
        err('datasets.csv', `expected ${data.length} data rows, found ${dataRowCount}`);
      }
      for (let i = 0; i < rows.length; i++) {
        if (rows[i].fields.length !== KEYS.length) {
          err('datasets.csv', `row ${i + 1} (line ${rows[i].line}) has ${rows[i].fields.length} columns, expected ${KEYS.length}`);
        }
      }
    }
  }
}

// ---------------------------------------------------------------- index.html

if (presentFiles.has('index.html')) {
  const indexHtml = readFileSync(join(dir, 'index.html'), 'utf8');
  const { jsonLds } = inspectScripts('index.html', indexHtml);
  const { markup: indexMarkup } = inspectPageChrome('index.html', indexHtml);

  const menuMatch = indexMarkup.match(
    /<details\b(?:[^>"']|"[^"]*"|'[^']*')*\bid=(?:"downloadMenu"|'downloadMenu'|downloadMenu(?=[\s/>]))(?:[^>"']|"[^"]*"|'[^']*')*>([\s\S]*?)<\/details\s*>/i
  );
  if (!menuMatch) {
    err('index.html', '<details id="downloadMenu"> not found');
  } else {
    const menuLinks = [...menuMatch[1].matchAll(/<a\b((?:[^>"']|"[^"]*"|'[^']*')*)>/gi)];
    for (const targetFile of ['./datasets.csv', './datasets.json']) {
      const link = menuLinks.find(m => getAttr(m[1], 'href') === targetFile);
      if (!link) {
        err('index.html', `#downloadMenu is missing static link to ${targetFile}`);
      } else if (!hasAttr(link[1], 'download')) {
        err('index.html', `#downloadMenu link to ${targetFile} is missing download attribute`);
      }
    }
  }

  const appTagMatch = indexHtml.match(
    /<[a-z][a-z0-9-]*\b(?:[^>"']|"[^"]*"|'[^']*')*\bid=(?:"app"|'app'|app(?=[\s/>]))(?:[^>"']|"[^"]*"|'[^']*')*>/i
  );
  if (!appTagMatch) {
    err('index.html', 'element #app not found');
  } else {
    const attrs = appTagMatch[0].replace(/^<[a-z][a-z0-9-]*\b|\/?>$/gi, '');
    if (hasAttr(attrs, 'hidden')) {
      err('index.html', '#app still has the hidden attribute');
    }
  }

  const tbodyMatch = indexHtml.match(
    /<tbody\b(?:[^>"']|"[^"]*"|'[^']*')*\bid=(?:"datasetBody"|'datasetBody'|datasetBody(?=[\s/>]))(?:[^>"']|"[^"]*"|'[^']*')*>([\s\S]*?)<\/tbody\s*>/i
  );
  if (!tbodyMatch) {
    err('index.html', '<tbody id="datasetBody"> not found');
  } else {
    const rowCount = (tbodyMatch[1].match(/<tr\b[^>]*>/gi) || []).length;
    if (rowCount !== data.length) {
      err('index.html', `#datasetBody contains ${rowCount} <tr> rows, expected ${data.length}`);
    }
  }

  const catalogLds = jsonLds.filter(obj => obj['@type'] === 'DataCatalog');
  if (catalogLds.length !== 1) {
    err('index.html', `expected 1 DataCatalog JSON-LD block, found ${catalogLds.length}`);
  } else {
    const catalogLd = catalogLds[0];
    if (!Array.isArray(catalogLd.dataset)) {
      err('index.html', 'DataCatalog JSON-LD is missing a dataset array');
    } else if (catalogLd.dataset.length !== data.length) {
      err('index.html', `DataCatalog JSON-LD dataset.length is ${catalogLd.dataset.length}, expected ${data.length}`);
    }
  }
}

// ---------------------------------------------------------------- stats/index.html

if (presentFiles.has('stats/index.html')) {
  const statsHtml = readFileSync(join(dir, 'stats/index.html'), 'utf8');
  const leak = TEMPLATE_LEAK_RE.exec(statsHtml);
  if (leak) {
    err('stats/index.html', `contains template error token ${JSON.stringify(leak[0])}`);
  }
  const { jsonLds } = inspectScripts('stats/index.html', statsHtml);
  const { hrefs } = inspectPageChrome('stats/index.html', statsHtml);
  if (!jsonLds.some(obj => obj['@type'] === 'WebPage')) {
    err('stats/index.html', 'expected a WebPage JSON-LD block');
  }
  for (const cat of new Set(data.map(e => e.category).filter(Boolean))) {
    const wantHref = `../?category=${encodeURIComponent(filterParam(categorySlugCounts, cat))}`;
    if (!hrefs.has(wantHref)) {
      err('stats/index.html', `missing category filter link ${JSON.stringify(wantHref)}`);
    }
  }
  const primaryTasks = new Set(data.map(e => String(e.task || '').split(';')[0].trim()).filter(Boolean));
  for (const task of primaryTasks) {
    const wantHref = `../?task=${encodeURIComponent(filterParam(taskSlugCounts, task))}`;
    if (!hrefs.has(wantHref)) {
      err('stats/index.html', `missing primary task filter link ${JSON.stringify(wantHref)}`);
    }
  }
  for (const tier of webLicenseTiers) {
    const wantHref = `../?access=open&license=${encodeURIComponent(filterParam(licenseSlugCounts, tier))}`;
    if (!hrefs.has(wantHref)) {
      err('stats/index.html', `missing open license-tier filter link ${JSON.stringify(wantHref)}`);
    }
  }
  for (const bucket of ORIGIN_BUCKETS) {
    if ((summary.origins.overall[bucket.key] || 0) <= 0) continue;
    const wantHref = `../?origin=${encodeURIComponent(filterParam(originSlugCounts, bucket.filterValue))}`;
    if (!hrefs.has(wantHref)) {
      err('stats/index.html', `missing origin filter link ${JSON.stringify(wantHref)}`);
    }
  }
  for (const parent of summary.lineage.topParents) {
    const parentSlug = slugByName.get(parent.dataset);
    if (!parentSlug) continue;
    const wantHref = `../d/${parentSlug}/`;
    if (!hrefs.has(wantHref)) {
      err('stats/index.html', `missing top upstream parent detail link ${JSON.stringify(wantHref)} for ${JSON.stringify(parent.dataset)}`);
    }
  }
}

// ---------------------------------------------------------------- 404.html

if (presentFiles.has('404.html')) {
  const notFoundHtml = readFileSync(join(dir, '404.html'), 'utf8');
  const leak = TEMPLATE_LEAK_RE.exec(notFoundHtml);
  if (leak) {
    err('404.html', `contains template error token ${JSON.stringify(leak[0])}`);
  }
  inspectScripts('404.html', notFoundHtml);
  inspectPageChrome('404.html', notFoundHtml);
}

// ---------------------------------------------------------------- detail pages

const dDir = join(dir, 'd');
if (!existsSync(dDir) || !statSync(dDir).isDirectory()) {
  err('d', 'detail pages directory is missing');
} else {
  for (const dirent of readdirSync(dDir, { withFileTypes: true })) {
    if (!dirent.isDirectory()) {
      err(`d/${dirent.name}`, 'unexpected non-directory entry inside d/');
      continue;
    }
    const pagePath = join(dDir, dirent.name, 'index.html');
    if (!existsSync(pagePath) || !statSync(pagePath).isFile()) {
      err(`d/${dirent.name}/index.html`, 'missing detail page');
      continue;
    }
    if (statSync(pagePath).size === 0) {
      err(`d/${dirent.name}/index.html`, 'detail page is empty');
      continue;
    }
    foundDetailSlugs.add(dirent.name);
  }

  if (foundDetailSlugs.size !== data.length) {
    err('d', `found ${foundDetailSlugs.size} detail pages (d/<slug>/index.html), expected ${data.length}`);
  }

  for (const [slug, entry] of entryBySlug) {
    if (!foundDetailSlugs.has(slug)) {
      err(`d/${slug}/index.html`, `missing detail page for ${JSON.stringify(entry.dataset)}`);
    }
  }
  for (const slug of [...foundDetailSlugs].sort()) {
    if (!entryBySlug.has(slug)) {
      err(`d/${slug}/index.html`, 'unexpected detail page not matching any entry in datasets.json');
    }
  }

  for (const slug of [...foundDetailSlugs].sort()) {
    const relPath = `d/${slug}/index.html`;
    const detailHtml = readFileSync(join(dDir, slug, 'index.html'), 'utf8');

    const leak = TEMPLATE_LEAK_RE.exec(detailHtml);
    if (leak) {
      err(relPath, `contains template error token ${JSON.stringify(leak[0])}`);
    }

    const { jsonLds } = inspectScripts(relPath, detailHtml);
    const { hrefs } = inspectPageChrome(relPath, detailHtml);
    const datasetLds = jsonLds.filter(obj => obj['@type'] === 'Dataset');
    if (datasetLds.length !== 1) {
      err(relPath, `expected 1 Dataset JSON-LD block, found ${datasetLds.length}`);
      continue;
    }

    const ld = datasetLds[0];
    const entry = entryBySlug.get(slug);
    if (!entry) continue;

    if (entry.category) {
      const wantCategoryHref = `../../?category=${encodeURIComponent(filterParam(categorySlugCounts, entry.category))}`;
      if (!hrefs.has(wantCategoryHref)) {
        err(relPath, `missing category filter link ${JSON.stringify(wantCategoryHref)}`);
      }
    }
    if (entry.license) {
      const wantLicenseHref = `../../?license=${encodeURIComponent(filterParam(licenseSlugCounts, entry.license))}`;
      if (!hrefs.has(wantLicenseHref)) {
        err(relPath, `missing license filter link ${JSON.stringify(wantLicenseHref)}`);
      }
    }
    for (const task of taskLabels(entry)) {
      const wantTaskHref = `../../?task=${encodeURIComponent(filterParam(taskSlugCounts, task))}`;
      if (!hrefs.has(wantTaskHref)) {
        err(relPath, `missing task filter link ${JSON.stringify(wantTaskHref)}`);
      }
    }
    if (entry.origin) {
      const wantOriginHref = `../../?origin=${encodeURIComponent(filterParam(originSlugCounts, entry.origin))}`;
      if (!hrefs.has(wantOriginHref)) {
        err(relPath, `missing origin filter link ${JSON.stringify(wantOriginHref)}`);
      }
    }

    const paper = safeUrl(entry.paperUrl);
    if (paper) {
      if (!hrefs.has(paper)) {
        err(relPath, `missing paperUrl link ${JSON.stringify(paper)}`);
      }
      if (ld.citation !== paper) {
        err(relPath, `Dataset JSON-LD citation is ${JSON.stringify(ld.citation)}, expected ${JSON.stringify(paper)}`);
      }
    } else if ('citation' in ld) {
      err(relPath, `Dataset JSON-LD must not set citation when paperUrl is empty (found ${JSON.stringify(ld.citation)})`);
    }

    const parents = parentEntries(entry);
    if (parents.length) {
      for (const p of parents) {
        const wantParentHref = `../${slugByName.get(p.dataset)}/`;
        if (!hrefs.has(wantParentHref)) {
          err(relPath, `missing Derived from link ${JSON.stringify(wantParentHref)} for ${JSON.stringify(p.dataset)}`);
        }
      }
      const wantIsBasedOn = parents.map(p => ({
        '@type': 'Dataset',
        name: p.dataset,
        url: `${BASE}d/${slugByName.get(p.dataset)}/`
      }));
      if (
        !Array.isArray(ld.isBasedOn) ||
        ld.isBasedOn.length !== wantIsBasedOn.length ||
        wantIsBasedOn.some((w, idx) => {
          const got = ld.isBasedOn[idx];
          return !got || got['@type'] !== w['@type'] || got.name !== w.name || got.url !== w.url;
        })
      ) {
        err(relPath, `Dataset JSON-LD isBasedOn does not match derivativeOf (${JSON.stringify(ld.isBasedOn)})`);
      }
    } else if ('isBasedOn' in ld) {
      err(relPath, `Dataset JSON-LD must not set isBasedOn when derivativeOf is empty (found ${JSON.stringify(ld.isBasedOn)})`);
    }

    const children = childrenByName.get(entry.dataset) || [];
    for (const c of children) {
      const wantChildHref = `../${slugByName.get(c.dataset)}/`;
      if (!hrefs.has(wantChildHref)) {
        err(relPath, `missing Derived datasets backlink ${JSON.stringify(wantChildHref)} for ${JSON.stringify(c.dataset)}`);
      }
    }

    if ('dateModified' in ld) {
      err(relPath, `Dataset JSON-LD must not set dateModified (found ${JSON.stringify(ld.dateModified)})`);
    }

    if (ld.name !== entry.dataset) {
      err(relPath, `Dataset JSON-LD name is ${JSON.stringify(ld.name)}, expected ${JSON.stringify(entry.dataset)}`);
    }

    if (entry.access === 'Open') {
      if (ld.isAccessibleForFree !== true) {
        err(relPath, `Dataset JSON-LD isAccessibleForFree is ${JSON.stringify(ld.isAccessibleForFree)}, expected true for access "Open"`);
      }
    } else if (entry.access === 'Paid') {
      if (ld.isAccessibleForFree !== false) {
        err(relPath, `Dataset JSON-LD isAccessibleForFree is ${JSON.stringify(ld.isAccessibleForFree)}, expected false for access "Paid"`);
      }
    } else if ('isAccessibleForFree' in ld) {
      err(relPath, `Dataset JSON-LD must not set isAccessibleForFree for access ${JSON.stringify(entry.access)} (found ${JSON.stringify(ld.isAccessibleForFree)})`);
    }
  }
}

// ---------------------------------------------------------------- sitemap.xml

if (presentFiles.has('sitemap.xml')) {
  const sitemap = readFileSync(join(dir, 'sitemap.xml'), 'utf8');
  if (/404\.html/i.test(sitemap)) {
    err('sitemap.xml', 'must not contain 404.html');
  }

  const locs = [...sitemap.matchAll(/<loc>([^<]*)<\/loc>/g)].map(m => unescapeXml(m[1].trim()));
  sitemapLocCount = locs.length;
  if (locs.length !== data.length + 2) {
    err('sitemap.xml', `expected ${data.length + 2} <loc> entries, found ${locs.length}`);
  }
  if (!locs.some(loc => /\/stats\/$/.test(loc))) {
    err('sitemap.xml', 'missing <loc> URL for stats/');
  }

  const seenLocs = new Set();
  const locSlugs = new Set();
  for (const loc of locs) {
    if (!isHttpUrl(loc)) {
      err('sitemap.xml', `invalid <loc> URL: ${JSON.stringify(loc)}`);
    }
    if (seenLocs.has(loc)) {
      err('sitemap.xml', `duplicate <loc> URL: ${JSON.stringify(loc)}`);
    }
    seenLocs.add(loc);
    const m = /\/d\/([^/]+)\/$/.exec(loc);
    if (m) locSlugs.add(m[1]);
  }

  for (const slug of entryBySlug.keys()) {
    if (!locSlugs.has(slug)) {
      err('sitemap.xml', `missing <loc> URL for d/${slug}/`);
    }
  }
}

finish();
