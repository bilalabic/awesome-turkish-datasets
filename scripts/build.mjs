#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
//
// Generates README.md, analysis/README.md, analysis/summary.json, and assets/*.svg
// from datasets.json, scripts/task-groups.json and scripts/readme.tmpl.md.
//
//   node scripts/build.mjs           write generated files
//   node scripts/build.mjs --check   exit 1 if any generated file differs
//
// No dependencies.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve, join, dirname } from 'node:path';
import { computeSummary, renderAnalysisArtifacts } from './build-analysis.mjs';

export const KEYS = [
  'released', 'dataset', 'category', 'description', 'sourceUrl', 'downloadLabel',
  'downloadUrl', 'size', 'scale', 'task', 'license', 'access',
  'origin', 'derivativeOf', 'paperUrl', 'lastVerified'
];
export const CATEGORIES = ['Text, NLP & LLM', 'Speech & Audio', 'Vision, OCR & Multimodal'];
export const ORIGINS = ['Original', 'Translated', 'Synthetic', 'Template', 'Derived'];

export function loadTaskGroups(filePath = join(import.meta.dirname, 'task-groups.json')) {
  return JSON.parse(readFileSync(filePath, 'utf8').replace(/^\uFEFF/, ''));
}

export function primaryTask(entry) {
  return String(entry?.task ?? '').split(';')[0].trim();
}

// One entry: a linked name and description, then the facts line.
export function entryText(e) {
  const meta = [e.released, e.scale, e.size, e.task, e.license, e.access,
    e.downloadUrl && `[${e.downloadLabel || 'Files'}](${e.downloadUrl})`].filter(Boolean).join(' · ');
  return `- **[${e.dataset}](${e.sourceUrl})**${e.description ? ' — ' + e.description : ''}  \n  ${meta}`;
}

// Missing month or day sorts as 00.
const dateKey = r => {
  const [y, m = '00', d = '00'] = r.split('-');
  return `${y}-${m}-${d}`;
};

// Newest first (ties keep JSON order); undated entries last, by lowercased name in code-point order.
export function sortSection(list) {
  const dated = list.filter(e => e.released);
  const undated = list.filter(e => !e.released);
  dated.sort((a, b) => { const x = dateKey(a.released), y = dateKey(b.released); return x < y ? 1 : x > y ? -1 : 0; });
  const low = e => e.dataset.toLowerCase();
  undated.sort((a, b) => (low(a) < low(b) ? -1 : low(a) > low(b) ? 1 : 0));
  return [...dated, ...undated];
}

// Groups entries within a category by their primary (first) task in task-groups.json order,
// skipping empty groups and sorting each group with sortSection.
export function groupSection(category, list, taskGroups = loadTaskGroups()) {
  const specs = taskGroups?.categories?.[category];
  if (!Array.isArray(specs)) throw new Error(`No task groups configured for category: ${category}`);
  const byTask = new Map();
  const buckets = specs.map(g => {
    const bucket = { heading: g.heading, entries: [] };
    for (const task of g.tasks) byTask.set(task, bucket);
    return bucket;
  });
  for (const e of list) {
    const task = primaryTask(e);
    const bucket = byTask.get(task);
    if (!bucket) throw new Error(`No task group in "${category}" for "${e.dataset}" (primary task: "${task}")`);
    bucket.entries.push(e);
  }
  return buckets
    .filter(b => b.entries.length > 0)
    .map(b => ({ heading: b.heading, entries: sortSection(b.entries) }));
}

// Matches GitHub Markdown heading anchor generation (html-pipeline / github-slugger).
export function githubAnchor(heading) {
  return String(heading)
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}\p{Pc} -]/gu, '')
    .replace(/ /g, '-');
}

export function renderToc(data, taskGroups = loadTaskGroups()) {
  const seen = new Map();
  const anchorFor = heading => {
    const base = githubAnchor(heading);
    const n = seen.get(base) || 0;
    seen.set(base, n + 1);
    return n === 0 ? base : `${base}-${n}`;
  };
  return CATEGORIES.map(category => {
    const list = data.filter(e => e.category === category);
    const groups = groupSection(category, list, taskGroups);
    return [
      `- [${category}](#${anchorFor(category)}) (${list.length})`,
      ...groups.map(g => `  - [${g.heading}](#${anchorFor(g.heading)}) (${g.entries.length})`)
    ].join('\n');
  }).join('\n');
}

export function renderSection(category, data, taskGroups = loadTaskGroups()) {
  return groupSection(category, data.filter(e => e.category === category), taskGroups)
    .map(g => `### ${g.heading}\n\n${g.entries.map(entryText).join('\n')}`)
    .join('\n\n');
}

export function renderReadme(template, data, taskGroups = loadTaskGroups(), summary = computeSummary(data)) {
  const t = summary.totals;
  return template.replace(/\r\n/g, '\n').replace(/\{\{(\w+)(?::([^}]*))?\}\}/g, (_, kind, arg) => {
    if (kind === 'total' && arg === undefined) return String(data.length);
    if (kind === 'openCount' && arg === undefined) return String(t.open);
    if (kind === 'openPermissiveCount' && arg === undefined) return String(t.openPermissive);
    if (kind === 'openUnstatedCount' && arg === undefined) return String(t.openUnstated);
    if (kind === 'toc' && arg === undefined) return renderToc(data, taskGroups);
    if (kind === 'count' && CATEGORIES.includes(arg)) return String(data.filter(e => e.category === arg).length);
    if (kind === 'entries' && CATEGORIES.includes(arg)) return renderSection(arg, data, taskGroups);
    throw new Error(`Unknown placeholder: ${_}`);
  });
}

// Runs only when executed directly, so check.mjs can import the helpers above.
if (import.meta.filename === resolve(process.argv[1] ?? '')) {
  const args = process.argv.slice(2);
  if (args.some(a => a !== '--check')) { console.error('Usage: node scripts/build.mjs [--check]'); process.exit(2); }
  const root = resolve(import.meta.dirname, '..');
  const rawJson = readFileSync(join(root, 'datasets.json'), 'utf8');
  const data = JSON.parse(rawJson);
  const taskGroups = loadTaskGroups(join(root, 'scripts', 'task-groups.json'));
  const { summary, files: analysisFiles } = renderAnalysisArtifacts(data, rawJson);
  const outputs = {
    'README.md': renderReadme(readFileSync(join(root, 'scripts', 'readme.tmpl.md'), 'utf8'), data, taskGroups, summary),
    ...analysisFiles
  };
  if (args.includes('--check')) {
    const stale = Object.entries(outputs).filter(([f, text]) => {
      try { return readFileSync(join(root, f), 'utf8') !== text; } catch { return true; }
    }).map(([f]) => f);
    if (stale.length) {
      console.error('Generated files are out of date: run node scripts/build.mjs');
      console.error(`Differs from generated output: ${stale.join(', ')}`);
      process.exit(1);
    }
    console.log(`Generated files are up to date (${data.length} entries, ${Object.keys(outputs).length} files).`);
  } else {
    for (const [f, text] of Object.entries(outputs)) {
      const target = join(root, f);
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, text, { encoding: 'utf8' });
    }
    console.log(`Wrote ${Object.keys(outputs).length} generated files (${data.length} entries).`);
  }
}
