#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
//
// Validates datasets.json, scripts/task-groups.json, and checks that README.md matches them.
//
//   node scripts/check.mjs [--today YYYY-MM-DD]
//
// Prints every error and exits 1 if there is at least one. No dependencies.
import { readFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import vm from 'node:vm';
import { KEYS, CATEGORIES, ORIGINS, entryText, githubAnchor, groupSection, primaryTask } from './build.mjs';

const ACCESS = ['Open', 'Gated', 'Registration Required', 'Application Required', 'Paid'];
const LABELS = { 'Text, NLP & LLM': 'text/NLP', 'Speech & Audio': 'speech', 'Vision, OCR & Multimodal': 'vision/multimodal' };
const BINARY_SIZE_UNIT_RE = /(?:^|[\s\d])(?:KiB|MiB|GiB|TiB)\b/i;
const SIZE_RE = /^~?((?:0|[1-9]\d{0,2}(?:,\d{3})*|[1-9]\d*)(?:\.\d+)?) (?:B|KB|MB|GB|TB)(?: \(\S(?:[^()]*\S)?\))?$/;
const root = resolve(import.meta.dirname, '..');

const daysIn = (y, m) => (m === 2 ? ((y % 4 === 0 && y % 100 !== 0) || y % 400 === 0 ? 29 : 28) : [4, 6, 9, 11].includes(m) ? 30 : 31);
const isRealDate = value => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!m) return false;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  return y >= 1 && mo >= 1 && mo <= 12 && d >= 1 && d <= daysIn(y, mo);
};

const args = process.argv.slice(2);
let today = null;
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--today' && today === null && i + 1 < args.length) today = args[++i];
  else { console.error('Usage: node scripts/check.mjs [--today YYYY-MM-DD]'); process.exit(2); }
}
if (today !== null) {
  if (!isRealDate(today)) {
    console.error(`Invalid --today value ${JSON.stringify(today)}: expected a real YYYY-MM-DD calendar date`);
    process.exit(2);
  }
} else {
  const n = new Date(), p = v => String(v).padStart(2, '0');
  today = `${n.getUTCFullYear()}-${p(n.getUTCMonth() + 1)}-${p(n.getUTCDate())}`;
}

const errors = [];
const err = (name, msg) => errors.push(`${name ? name + ': ' : ''}${msg}`);
const q = JSON.stringify;

let rawData;
let data;
let readme;
let taskGroups;
let slugify;
try {
  rawData = readFileSync(join(root, 'datasets.json'), 'utf8');
  data = JSON.parse(rawData.replace(/^\uFEFF/, ''));
} catch (e) { console.error(`Cannot read datasets.json: ${e.message}`); process.exit(2); }
try { readme = readFileSync(join(root, 'README.md'), 'utf8').replace(/^\uFEFF/, ''); }
catch (e) { console.error(`Cannot read README.md: ${e.message}`); process.exit(2); }
try { taskGroups = JSON.parse(readFileSync(join(root, 'scripts', 'task-groups.json'), 'utf8').replace(/^\uFEFF/, '')); }
catch (e) { console.error(`Cannot read scripts/task-groups.json: ${e.message}`); process.exit(2); }
try {
  const templateHtml = readFileSync(join(root, '_web', 'index.html'), 'utf8').replace(/\r\n/g, '\n');
  const slugSource = templateHtml.match(/\/\/ slug:start\n([\s\S]*?)\/\/ slug:end/);
  if (!slugSource) throw new Error('slug:start / slug:end markers not found');
  ({ slugify } = vm.runInNewContext(
    `(() => {\n${slugSource[1]}\nreturn { slugify };\n})()`,
    Object.create(null),
    { filename: '_web/index.html#slug' }
  ));
} catch (e) { console.error(`Cannot load slugify from _web/index.html: ${e.message}`); process.exit(2); }
if (!Array.isArray(data)) { console.error('datasets.json must contain a top-level array'); process.exit(2); }

// ---- canonical datasets.json format
if (rawData.startsWith('\uFEFF')) err('datasets.json', 'contains UTF-8 BOM');
if (rawData.includes('\r')) err('datasets.json', 'contains CR (\\r); expected LF-only line endings');
const normalizedData = rawData.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
if (normalizedData !== `${JSON.stringify(data, null, 1)}\n`) {
  err('datasets.json', 'is not in canonical format (expected JSON.stringify(data, null, 1) + "\\n")');
}

// ---- task-groups.json validation
const vocabSet = new Set();
const groupOf = new Map();
const validHeadings = new Map();
const mappedVocab = new Set();

if (!taskGroups || typeof taskGroups !== 'object' || Array.isArray(taskGroups)) {
  err('scripts/task-groups.json', 'must contain a top-level object');
} else {
  if (!Array.isArray(taskGroups.vocabulary) || taskGroups.vocabulary.length === 0) {
    err('scripts/task-groups.json', 'vocabulary must be a non-empty array');
  } else {
    for (const v of taskGroups.vocabulary) {
      if (typeof v !== 'string' || !v || v !== v.trim() || /[;\u0000-\u001f\u007f]/.test(v)) {
        err('scripts/task-groups.json', `invalid vocabulary label: ${q(v)}`);
        continue;
      }
      if (vocabSet.has(v)) err('scripts/task-groups.json', `duplicate vocabulary label: ${q(v)}`);
      vocabSet.add(v);
    }
  }

  const cats = taskGroups.categories;
  if (!cats || typeof cats !== 'object' || Array.isArray(cats)) {
    err('scripts/task-groups.json', 'categories must be an object');
  } else {
    for (const k of Object.keys(cats)) {
      if (!CATEGORIES.includes(k)) err('scripts/task-groups.json', `unexpected category: ${q(k)}`);
    }
    for (const c of CATEGORIES) {
      const specs = cats[c];
      if (!Array.isArray(specs) || specs.length === 0) {
        err('scripts/task-groups.json', `category ${q(c)} must be a non-empty array of groups`);
        continue;
      }
      const catTaskMap = new Map();
      const catHeadings = new Set();
      for (const g of specs) {
        if (!g || typeof g !== 'object' || Array.isArray(g)) {
          err('scripts/task-groups.json', `${c}: group entry must be an object`);
          continue;
        }
        if (typeof g.heading !== 'string' || !g.heading || g.heading !== g.heading.trim() || /[\u0000-\u001f\u007f]/.test(g.heading)) {
          err('scripts/task-groups.json', `${c}: invalid group heading: ${q(g.heading)}`);
          continue;
        }
        if (catHeadings.has(g.heading)) err('scripts/task-groups.json', `${c}: duplicate group heading: ${q(g.heading)}`);
        catHeadings.add(g.heading);
        if (!Array.isArray(g.tasks) || g.tasks.length === 0) {
          err('scripts/task-groups.json', `${c} > ${g.heading}: tasks must be a non-empty array`);
          continue;
        }
        for (const t of g.tasks) {
          if (typeof t !== 'string' || !vocabSet.has(t)) {
            err('scripts/task-groups.json', `${c} > ${g.heading}: task ${q(t)} is not in vocabulary`);
            continue;
          }
          if (catTaskMap.has(t)) {
            err('scripts/task-groups.json', `${c}: task ${q(t)} assigned to both ${q(catTaskMap.get(t))} and ${q(g.heading)}`);
            continue;
          }
          catTaskMap.set(t, g.heading);
          mappedVocab.add(t);
        }
      }
      groupOf.set(c, catTaskMap);
      validHeadings.set(c, catHeadings);
    }
    for (const v of vocabSet) {
      if (!mappedVocab.has(v)) err('scripts/task-groups.json', `vocabulary label ${q(v)} is not mapped to any category group`);
    }
  }
}

// ---- entry shape and values
const isHttp = v => {
  if (/\s/.test(v)) return false;
  try { const u = new URL(v); return (u.protocol === 'http:' || u.protocol === 'https:') && u.hostname !== ''; } catch { return false; }
};
const isHfDatasetUrl = v => {
  try {
    const u = new URL(v);
    return (u.protocol === 'http:' || u.protocol === 'https:')
      && (u.hostname === 'huggingface.co' || u.hostname === 'www.huggingface.co')
      && /^\/datasets\/[^/]+/.test(u.pathname);
  } catch {
    return false;
  }
};
const normalizeUrl = v => {
  try {
    const u = new URL(v);
    const host = u.hostname.toLowerCase().replace(/^www\./, '');
    const port = u.port ? `:${u.port}` : '';
    const pathname = u.pathname.replace(/\/+$/, '') || '/';
    return `${host}${port}${pathname}${u.search}`;
  } catch {
    return '';
  }
};
const rawSlugOf = name => {
  const slug = slugify(name);
  if (!slug) return '';
  if (slug === 'dataset' && slugify(`${name} 1`) !== 'dataset-1') return '';
  return slug;
};
const entries = [];
data.forEach((e, i) => {
  const name = e && typeof e.dataset === 'string' && e.dataset ? e.dataset : `#${i}`;
  if (e === null || typeof e !== 'object' || Array.isArray(e)) return err(name, 'entry is not an object');
  const keys = Object.keys(e);
  const missing = KEYS.filter(k => !keys.includes(k));
  const extra = keys.filter(k => !KEYS.includes(k));
  if (missing.length) err(name, `missing keys: ${missing.join(', ')}`);
  if (extra.length) err(name, `unexpected keys: ${extra.join(', ')}`);
  if (!missing.length && !extra.length && keys.some((k, j) => k !== KEYS[j])) err(name, `keys are not in the documented order (found: ${keys.join(', ')})`);
  const clean = {};
  for (const k of KEYS) {
    const v = e[k];
    if (!(k in e)) { clean[k] = ''; continue; }
    if (typeof v !== 'string') { err(name, `${k} must be a string`); clean[k] = ''; continue; }
    if (v !== v.trim()) err(name, `${k} has leading or trailing whitespace: ${q(v)}`);
    if (/[\u0000-\u001f\u007f]/.test(v)) err(name, `${k} contains a control character or line break`);
    clean[k] = v;
  }
  if (!clean.dataset) err(name, 'dataset name is empty');
  else if (clean.dataset.includes(';')) err(name, `dataset name must not contain ";" (reserved as derivativeOf separator): ${q(clean.dataset)}`);
  if (!CATEGORIES.includes(clean.category)) err(name, `category ${q(clean.category)} is not one of the three sections`);
  if (!ACCESS.includes(clean.access)) {
    err(name, clean.access === '' ? `access is empty (expected one of: ${ACCESS.join(', ')})` : `access ${q(clean.access)} is not one of: ${ACCESS.join(', ')}`);
  }
  if (!clean.task) {
    err(name, 'task is empty');
  } else {
    const parts = clean.task.split(';').map(s => s.trim());
    if (parts.some(p => !p) || parts.join('; ') !== clean.task) {
      err(name, `task must separate labels with "; " without empty items: ${q(clean.task)}`);
    }
    const nonEmpty = parts.filter(Boolean);
    if (new Set(nonEmpty).size !== nonEmpty.length) {
      err(name, `task contains duplicate labels: ${q(clean.task)}`);
    }
    for (const label of new Set(nonEmpty)) {
      if (!vocabSet.has(label)) err(name, `task label ${q(label)} is not in scripts/task-groups.json vocabulary`);
    }
    const first = nonEmpty[0];
    if (first && CATEGORIES.includes(clean.category) && vocabSet.has(first) && !groupOf.get(clean.category)?.has(first)) {
      err(name, `primary task ${q(first)} has no group in "${clean.category}" (scripts/task-groups.json)`);
    }
  }
  if (clean.released !== '') {
    const m = /^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?$/.exec(clean.released);
    if (!m) err(name, `released ${q(clean.released)} does not match YYYY, YYYY-MM or YYYY-MM-DD`);
    else {
      const [y, mo, d] = [Number(m[1]), m[2] === undefined ? null : Number(m[2]), m[3] === undefined ? null : Number(m[3])];
      if (y < 1 || (mo !== null && (mo < 1 || mo > 12)) || (d !== null && (d < 1 || d > daysIn(y, mo)))) err(name, `released ${q(clean.released)} is not a real date`);
      else {
        const [ty, tm, td] = today.split('-').map(Number);
        const after = y !== ty ? y > ty : mo === null ? false : mo !== tm ? mo > tm : d === null ? false : d > td;
        if (after) err(name, `released ${q(clean.released)} is after today (${today})`);
      }
    }
    if (clean.released === '2022-03-02' && isHfDatasetUrl(clean.sourceUrl)) {
      err(name, 'released "2022-03-02" is the Hugging Face Hub migration date, not a release date (METHODOLOGY.md)');
    }
  }
  if (!isHttp(clean.sourceUrl)) err(name, `sourceUrl is not a valid http(s) URL: ${q(clean.sourceUrl)}`);
  if (clean.downloadUrl !== '' && !isHttp(clean.downloadUrl)) err(name, `downloadUrl is not a valid http(s) URL: ${q(clean.downloadUrl)}`);
  if (clean.downloadUrl !== '' && clean.downloadLabel === '') {
    err(name, 'downloadUrl is set but downloadLabel is empty');
  } else if (clean.downloadUrl === '' && clean.downloadLabel !== '') {
    err(name, `downloadLabel ${q(clean.downloadLabel)} is set but downloadUrl is empty`);
  }
  if (clean.size !== '') {
    if (BINARY_SIZE_UNIT_RE.test(clean.size)) {
      err(name, `size ${q(clean.size)} uses a binary unit (KiB/MiB/GiB/TiB); use decimal units (B, KB, MB, GB, TB)`);
    } else {
      const m = SIZE_RE.exec(clean.size);
      if (!m) {
        err(name, `size ${q(clean.size)} does not match decimal format ("~?<number> <B|KB|MB|GB|TB> [(qualifier)]")`);
      } else if (!(Number(m[1].replace(/,/g, '')) > 0)) {
        err(name, `size ${q(clean.size)} must be greater than zero`);
      }
    }
  }
  if (clean.origin !== '' && !ORIGINS.includes(clean.origin)) {
    err(name, `origin ${q(clean.origin)} is not one of: ${ORIGINS.join(', ')}`);
  }
  if (clean.paperUrl !== '') {
    if (!isHttp(clean.paperUrl)) {
      err(name, `paperUrl is not a valid http(s) URL: ${q(clean.paperUrl)}`);
    } else {
      if (isHfDatasetUrl(clean.paperUrl)) {
        err(name, `paperUrl must not be a Hugging Face dataset URL: ${q(clean.paperUrl)}`);
      }
      const normPaper = normalizeUrl(clean.paperUrl);
      if (normPaper && normPaper === normalizeUrl(clean.sourceUrl)) {
        err(name, `paperUrl duplicates sourceUrl: ${q(clean.paperUrl)}`);
      }
      if (clean.downloadUrl !== '' && normPaper && normPaper === normalizeUrl(clean.downloadUrl)) {
        err(name, `paperUrl duplicates downloadUrl: ${q(clean.paperUrl)}`);
      }
    }
  }
  if (clean.lastVerified !== '') {
    if (!isRealDate(clean.lastVerified)) {
      err(name, `lastVerified ${q(clean.lastVerified)} must be a real YYYY-MM-DD calendar date`);
    } else {
      if (clean.lastVerified > today) {
        err(name, `lastVerified ${q(clean.lastVerified)} is after today (${today})`);
      }
      if (clean.released !== '' && /^\d{4}(?:-\d{2}(?:-\d{2})?)?$/.test(clean.released) && clean.lastVerified.slice(0, clean.released.length) < clean.released) {
        err(name, `lastVerified ${q(clean.lastVerified)} is before released ${q(clean.released)}`);
      }
    }
  }
  entries.push(clean);
});

const seen = new Map();
const seenLower = new Map();
const seenSlug = new Map();
for (const e of entries) {
  if (!e.dataset) continue;
  seen.set(e.dataset, (seen.get(e.dataset) || 0) + 1);
  const lower = e.dataset.toLowerCase();
  const firstLower = seenLower.get(lower);
  if (firstLower === undefined) seenLower.set(lower, e.dataset);
  else if (firstLower !== e.dataset) err(e.dataset, `dataset name collides case-insensitively with ${q(firstLower)}`);
  const slug = rawSlugOf(e.dataset);
  if (!slug) {
    err(e.dataset, 'dataset name produces an empty URL slug');
  } else {
    const firstSlug = seenSlug.get(slug);
    if (firstSlug === undefined) seenSlug.set(slug, e.dataset);
    else if (firstSlug !== e.dataset) err(e.dataset, `slug ${q(slug)} collides with ${q(firstSlug)}`);
  }
}
for (const [n, c] of seen) if (c > 1) err(n, `dataset name appears ${c} times`);

// ---- derivativeOf validation and cycle detection
const byName = new Map(entries.map(e => [e.dataset, e]));
const derivativeParents = new Map();
for (const e of entries) {
  if (!e.derivativeOf) continue;
  const parts = e.derivativeOf.split(';').map(s => s.trim());
  if (parts.some(p => !p) || parts.join('; ') !== e.derivativeOf) {
    err(e.dataset, `derivativeOf must separate dataset names with "; " without empty items: ${q(e.derivativeOf)}`);
  }
  const nonEmpty = parts.filter(Boolean);
  if (new Set(nonEmpty).size !== nonEmpty.length) {
    err(e.dataset, `derivativeOf contains duplicate dataset names: ${q(e.derivativeOf)}`);
  }
  const validParents = [];
  for (const parent of new Set(nonEmpty)) {
    if (parent === e.dataset) {
      err(e.dataset, `derivativeOf cannot reference itself: ${q(parent)}`);
    } else if (!byName.has(parent)) {
      const hint = seenLower.get(parent.toLowerCase());
      err(
        e.dataset,
        hint
          ? `derivativeOf ${q(parent)} does not match exact casing of catalog entry ${q(hint)}`
          : `derivativeOf ${q(parent)} does not match any dataset in datasets.json`
      );
    } else {
      validParents.push(parent);
    }
  }
  if (validParents.length) derivativeParents.set(e.dataset, validParents);
}

const visitState = new Map();
const visitStack = [];
const visitIndex = new Map();
const reportedCycles = new Set();
const visitDerivative = node => {
  visitState.set(node, 1);
  visitIndex.set(node, visitStack.length);
  visitStack.push(node);
  for (const parent of derivativeParents.get(node) || []) {
    const state = visitState.get(parent) || 0;
    if (state === 1) {
      const cycle = [...visitStack.slice(visitIndex.get(parent)), parent];
      const key = cycle.join(' -> ');
      if (!reportedCycles.has(key)) {
        reportedCycles.add(key);
        err(node, `derivativeOf cycle detected: ${key}`);
      }
    } else if (state === 0) {
      visitDerivative(parent);
    }
  }
  visitStack.pop();
  visitIndex.delete(node);
  visitState.set(node, 2);
};
for (const node of derivativeParents.keys()) {
  if ((visitState.get(node) || 0) === 0) visitDerivative(node);
}

// ---- README parsing
const lines = readme.replace(/\r\n?/g, '\n').split('\n');
const sections = new Map();
const counts = { total: null, byLabel: {}, contents: {} };
const toc = [];
const tocByCategory = new Map();
const headingAnchorCounts = new Map();
const docHeadingAnchors = new Set();
let sawContents = false;
let inContents = false;
let tocCategory = null;
let cur = null;
let curGroup = null;
lines.forEach((line, i) => {
  const anyHeading = /^#{1,6}\s+(.+?)\s*$/.exec(line);
  if (anyHeading) {
    const base = githubAnchor(anyHeading[1]);
    const n = headingAnchorCounts.get(base) || 0;
    headingAnchorCounts.set(base, n + 1);
    docHeadingAnchors.add(n === 0 ? base : `${base}-${n}`);
  }
  const t = /^\*\*(\d[\d,]*) datasets\*\* — (.*)$/.exec(line);
  if (t) {
    counts.total = Number(t[1].replace(/,/g, ''));
    for (const part of t[2].split(' · ')) { const m = /^(\d[\d,]*) (.+)$/.exec(part.trim()); if (m) counts.byLabel[m[2]] = Number(m[1].replace(/,/g, '')); }
    return;
  }
  const h = /^##\s+(.+?)\s*$/.exec(line);
  if (h) {
    inContents = h[1] === 'Contents';
    if (inContents) {
      if (sawContents) err(null, `section "Contents" appears twice (line ${i + 1})`);
      sawContents = true;
      tocCategory = null;
    }
    curGroup = null;
    cur = CATEGORIES.includes(h[1]) ? { name: h[1], entries: [], groups: [], seenGroups: new Map() } : null;
    if (cur) { if (sections.has(h[1])) err(null, `section "${h[1]}" appears twice`); sections.set(h[1], cur); }
    return;
  }
  if (inContents) {
    const c = /^- \[(.+?)\]\(#([^)]*)\) \((\d[\d,]*)\)\s*$/.exec(line);
    if (c) {
      if (!CATEGORIES.includes(c[1])) {
        err(null, `Contents: unexpected category link ${q(c[1])} (line ${i + 1})`);
        tocCategory = null;
        return;
      }
      const n = Number(c[3].replace(/,/g, ''));
      counts.contents[c[1]] = n;
      tocCategory = { category: c[1], anchor: c[2], count: n, lineNo: i + 1, groups: [] };
      if (tocByCategory.has(c[1])) {
        err(null, `Contents: category "${c[1]}" appears twice (lines ${tocByCategory.get(c[1]).lineNo} and ${i + 1})`);
      } else {
        tocByCategory.set(c[1], tocCategory);
      }
      toc.push(tocCategory);
      return;
    }
    const sub = /^ {2}- \[(.+?)\]\(#([^)]*)\) \((\d[\d,]*)\)\s*$/.exec(line);
    if (sub) {
      if (!tocCategory) {
        err(null, `Contents: task group link ${q(sub[1])} appears without a parent category (line ${i + 1})`);
      } else {
        tocCategory.groups.push({ heading: sub[1], anchor: sub[2], count: Number(sub[3].replace(/,/g, '')), lineNo: i + 1 });
      }
      return;
    }
    if (/^\s*-\s+/.test(line)) {
      err(null, `Contents: malformed TOC item (line ${i + 1}): ${q(line)}`);
    }
    return;
  }
  if (!cur) return;
  const sh = /^###\s+(.+?)\s*$/.exec(line);
  if (sh) {
    const heading = sh[1];
    if (cur.seenGroups.has(heading)) {
      err(null, `${cur.name}: group "### ${heading}" appears twice (lines ${cur.seenGroups.get(heading)} and ${i + 1})`);
    } else {
      cur.seenGroups.set(heading, i + 1);
    }
    if (validHeadings.get(cur.name) && !validHeadings.get(cur.name).has(heading)) {
      err(null, `${cur.name}: unknown group heading "### ${heading}" (line ${i + 1})`);
    }
    curGroup = { heading, lineNo: i + 1, entries: [] };
    cur.groups.push(curGroup);
    return;
  }
  const m = /^- \*\*\[(.*?)\]\(.*?\)\*\*/.exec(line);
  if (m) {
    const next = lines[i + 1];
    const entryObj = {
      name: m[1],
      text: line + (next !== undefined && /^ {2}\S/.test(next) ? '\n' + next : ''),
      lineNo: i + 1,
      group: curGroup ? curGroup.heading : null
    };
    cur.entries.push(entryObj);
    if (curGroup) curGroup.entries.push(entryObj);
    else err(m[1], `listed under "## ${cur.name}" without a "###" task group heading (line ${i + 1})`);
  }
});
for (const c of CATEGORIES) if (!sections.has(c)) err(null, `README has no "## ${c}" section`);

// ---- README and JSON sync
const inReadme = new Map();
for (const [cat, s] of sections) {
  for (const r of s.entries) {
    if (inReadme.has(r.name)) { err(r.name, `listed twice in README (lines ${inReadme.get(r.name).lineNo} and ${r.lineNo})`); continue; }
    inReadme.set(r.name, { ...r, cat });
  }
}
for (const e of entries) {
  const r = inReadme.get(e.dataset);
  if (!r) { err(e.dataset, `in datasets.json (${e.category}) but missing from README`); continue; }
  if (r.cat !== e.category) err(e.dataset, `README lists it under "${r.cat}" (line ${r.lineNo}) but datasets.json says "${e.category}"`);
  else {
    const wantGroup = groupOf.get(e.category)?.get(primaryTask(e));
    if (wantGroup && r.group !== null && r.group !== wantGroup) {
      err(e.dataset, `README lists it under "### ${r.group}" (line ${r.lineNo}) but primary task ${q(primaryTask(e))} belongs in "### ${wantGroup}"`);
    }
  }
  if (r.text !== entryText(e)) err(e.dataset, `README line ${r.lineNo} differs from datasets.json: expected ${q(entryText(e))}, found ${q(r.text)}`);
}
for (const [n, r] of inReadme) if (!byName.has(n)) err(n, `in README (${r.cat}, line ${r.lineNo}) but missing from datasets.json`);

// ---- totals
const per = Object.fromEntries(CATEGORIES.map(c => [c, entries.filter(e => e.category === c).length]));
if (counts.total === null) err(null, 'header totals line ("**N datasets** — …") not found in README');
else {
  if (counts.total !== entries.length) err(null, `header says ${counts.total} datasets but datasets.json has ${entries.length}`);
  for (const c of CATEGORIES) if (counts.byLabel[LABELS[c]] !== per[c]) err(null, `header says ${counts.byLabel[LABELS[c]]} ${LABELS[c]} but datasets.json has ${per[c]} in "${c}"`);
}
for (const c of CATEGORIES) if (counts.contents[c] !== per[c]) err(null, `Contents says ${counts.contents[c]} for "${c}" but datasets.json has ${per[c]}`);

// ---- README Contents task-group TOC consistency
if (!sawContents) {
  err(null, 'README has no "## Contents" section');
} else {
  const tocCats = toc.map(item => item.category);
  const uniqueTocCats = tocCats.filter((c, idx) => tocCats.indexOf(c) === idx);
  const presentWantCats = CATEGORIES.filter(cat => tocByCategory.has(cat));
  const catOrderMismatch = uniqueTocCats.findIndex((c, idx) => c !== presentWantCats[idx]);
  if (catOrderMismatch >= 0) {
    err(null, `Contents: category order differs at position ${catOrderMismatch + 1}: expected "${presentWantCats[catOrderMismatch]}", found "${uniqueTocCats[catOrderMismatch]}"`);
  }

  const seenTocAnchors = new Map();
  const nextTocAnchor = heading => {
    const base = githubAnchor(heading);
    const n = seenTocAnchors.get(base) || 0;
    seenTocAnchors.set(base, n + 1);
    return n === 0 ? base : `${base}-${n}`;
  };

  for (const c of CATEGORIES) {
    const wantCatAnchor = nextTocAnchor(c);
    const tocEntry = tocByCategory.get(c);
    const catMap = groupOf.get(c);
    const validEntries = catMap ? entries.filter(e => e.category === c && catMap.has(primaryTask(e))) : [];
    const expectedGroups = catMap ? groupSection(c, validEntries, taskGroups) : [];
    const expectedTocGroups = expectedGroups.map(g => ({
      heading: g.heading,
      anchor: nextTocAnchor(g.heading),
      count: g.entries.length
    }));
    if (!tocEntry) continue;

    if (tocEntry.anchor !== wantCatAnchor) {
      err(null, `Contents: anchor for "${c}" is "#${tocEntry.anchor}", expected "#${wantCatAnchor}" (line ${tocEntry.lineNo})`);
    } else if (!docHeadingAnchors.has(tocEntry.anchor)) {
      err(null, `Contents: anchor "#${tocEntry.anchor}" for "${c}" does not match any README heading (line ${tocEntry.lineNo})`);
    }
    if (!catMap) continue;

    const expectedByHeading = new Map(expectedTocGroups.map(g => [g.heading, g]));
    const seenSub = new Map();
    for (const g of tocEntry.groups) {
      if (seenSub.has(g.heading)) {
        err(null, `Contents > ${c}: group "${g.heading}" appears twice (lines ${seenSub.get(g.heading)} and ${g.lineNo})`);
      } else {
        seenSub.set(g.heading, g.lineNo);
      }
      const exp = expectedByHeading.get(g.heading);
      if (!exp) {
        err(null, `Contents > ${c}: unexpected task group link "${g.heading}" (line ${g.lineNo})`);
      } else {
        if (g.anchor !== exp.anchor) {
          err(null, `Contents > ${c}: anchor for "${g.heading}" is "#${g.anchor}", expected "#${exp.anchor}" (line ${g.lineNo})`);
        } else if (!docHeadingAnchors.has(g.anchor)) {
          err(null, `Contents > ${c}: anchor "#${g.anchor}" for "${g.heading}" does not match any README heading (line ${g.lineNo})`);
        }
        if (g.count !== exp.count) {
          err(null, `Contents > ${c}: "${g.heading}" says (${g.count}) but group has ${exp.count} entries (line ${g.lineNo})`);
        }
      }
    }

    const missing = expectedTocGroups.filter(g => !seenSub.has(g.heading)).map(g => g.heading);
    if (missing.length) {
      err(null, `Contents > ${c}: missing task group link(s): ${missing.map(h => q(h)).join(', ')}`);
    }
    const haveOrder = tocEntry.groups
      .map(g => g.heading)
      .filter((h, idx, arr) => expectedByHeading.has(h) && arr.indexOf(h) === idx);
    const wantOrder = expectedTocGroups.map(g => g.heading).filter(h => seenSub.has(h));
    const orderAt = haveOrder.findIndex((h, idx) => h !== wantOrder[idx]);
    if (orderAt >= 0) {
      err(null, `Contents > ${c}: task group order differs at position ${orderAt + 1}: expected ${q(wantOrder[orderAt])}, found ${q(haveOrder[orderAt])}`);
    }
  }
}

// ---- README group order and within-group order (newest first, undated last)
for (const c of CATEGORIES) {
  const s = sections.get(c);
  const catMap = groupOf.get(c);
  if (!s || !catMap) continue;
  for (const g of s.groups) {
    if (g.entries.length === 0) err(null, `${c}: empty group "### ${g.heading}" (line ${g.lineNo})`);
  }
  const validEntries = entries.filter(e => e.category === c && catMap.has(primaryTask(e)));
  const expectedGroups = groupSection(c, validEntries, taskGroups);
  const wantHeadings = expectedGroups.map(g => g.heading);
  const haveHeadings = s.groups.map(g => g.heading);
  const expectedByHeading = new Map(expectedGroups.map(g => [g.heading, g.entries]));

  if (haveHeadings.length !== wantHeadings.length || haveHeadings.some((h, i) => h !== wantHeadings[i])) {
    const missing = wantHeadings.filter(h => !s.seenGroups.has(h));
    const extra = s.groups
      .filter(g => g.entries.length > 0 && !expectedByHeading.has(g.heading) && validHeadings.get(c)?.has(g.heading))
      .map(g => g.heading);
    if (missing.length) err(null, `${c}: missing group heading(s): ${missing.map(h => `"### ${h}"`).join(', ')}`);
    if (extra.length) err(null, `${c}: unexpected group heading(s): ${extra.map(h => `"### ${h}"`).join(', ')}`);
    const presentHave = haveHeadings.filter((h, idx) => expectedByHeading.has(h) && haveHeadings.indexOf(h) === idx);
    const presentWant = wantHeadings.filter(h => s.seenGroups.has(h));
    const at = presentHave.findIndex((h, i) => h !== presentWant[i]);
    if (at >= 0) err(null, `${c}: group order differs at position ${at + 1}: expected "### ${presentWant[at]}", found "### ${presentHave[at]}"`);
  }

  for (const g of s.groups) {
    const wantEntries = expectedByHeading.get(g.heading);
    if (!wantEntries) continue;
    const want = wantEntries.map(e => e.dataset);
    const have = g.entries
      .map(r => r.name)
      .filter(n => {
        const e = byName.get(n);
        return e && e.category === c && catMap.get(primaryTask(e)) === g.heading;
      });
    if (have.length === want.length) {
      const at = have.findIndex((n, i) => n !== want[i]);
      if (at >= 0) err(null, `${c} > ${g.heading}: order differs from the sort rule at position ${at + 1}: expected "${want[at]}", found "${have[at]}"`);
    }
  }
}

console.log(`check: ${entries.length} entries (${CATEGORIES.map(c => `${per[c]} ${LABELS[c]}`).join(' · ')}), ${inReadme.size} in README`);
if (errors.length) {
  console.log(`\n${errors.length} error(s):`);
  errors.forEach(m => console.log('  ' + m));
  process.exit(1);
}
console.log('No errors.');
