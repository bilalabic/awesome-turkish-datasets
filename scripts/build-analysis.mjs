#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
//
// Computes deterministic catalog statistics and renders Light/Dark SVG charts,
// analysis/summary.json, and analysis/README.md from datasets.json.
// Imported by scripts/build.mjs and scripts/build-site.mjs. No dependencies.
import { createHash } from 'node:crypto';

const CATEGORIES = ['Text, NLP & LLM', 'Speech & Audio', 'Vision, OCR & Multimodal'];
const primaryTask = entry => String(entry?.task ?? '').split(';')[0].trim();

const FONT = '-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif';

export const PERMISSIVE_LICENSES = new Set([
  'CC0 1.0',
  'CC BY 4.0',
  'CC BY 3.0',
  'CC BY 2.5',
  'CC BY 2.0',
  'CC BY 2.0 FR',
  'Apache-2.0',
  'MIT',
  'BSD-3-Clause',
  'CDLA-Permissive-2.0',
  'ODC Attribution'
]);

export const SHAREALIKE_LICENSES = new Set([
  'CC BY-SA 4.0',
  'CC BY-SA 3.0',
  'CC BY-SA 3.0 / GFDL',
  'MPL-2.0',
  'GPL-3.0',
  'LGPL-3.0'
]);

export const READINESS_TIERS = [
  { key: 'openPermissive', label: 'Open · Permissive', shortLabel: 'Permissive' },
  { key: 'openShareAlike', label: 'Open · ShareAlike', shortLabel: 'ShareAlike' },
  { key: 'openNcOrCustom', label: 'Open · NC / Custom', shortLabel: 'NC / Custom' },
  { key: 'openUnstated', label: 'Open · Unstated license', shortLabel: 'Unstated' },
  { key: 'gatedOrRegistration', label: 'Gated / Reg.', shortLabel: 'Gated / Reg.' },
  { key: 'paid', label: 'Paid', shortLabel: 'Paid' }
];

export const HOST_GROUPS = [
  { key: 'huggingface', label: 'Hugging Face' },
  { key: 'github', label: 'GitHub' },
  { key: 'elraLdc', label: 'ELRA / LDC' },
  { key: 'doiArchive', label: 'Zenodo / OSF (DOI)' },
  { key: 'other', label: 'Academic & Other' }
];

export const ORIGIN_BUCKETS = [
  { key: 'Original', label: 'Original', filterValue: 'Original' },
  { key: 'Translated', label: 'Translated', filterValue: 'Translated' },
  { key: 'Synthetic', label: 'Synthetic', filterValue: 'Synthetic' },
  { key: 'Template', label: 'Template', filterValue: 'Template' },
  { key: 'Derived', label: 'Derived', filterValue: 'Derived' },
  { key: 'unstated', label: 'Unstated / Mixed', filterValue: 'Not stated' }
];

const THEMES = {
  light: {
    bg: '#fbfbfc',
    surface: '#f4f5f7',
    plotBg: '#ffffff',
    text: '#24292f',
    muted: '#5c6670',
    border: '#e4e7eb',
    grid: '#e4e7eb',
    line: '#24292f',
    halo: '#fbfbfc',
    categories: {
      'Text, NLP & LLM': '#0969da',
      'Speech & Audio': '#4ea36a',
      'Vision, OCR & Multimodal': '#d0a03a'
    },
    tiers: {
      openPermissive: '#3d915a',
      openShareAlike: '#0969da',
      openNcOrCustom: '#8250df',
      openUnstated: '#9aa5b1',
      gatedOrRegistration: '#d0a03a',
      paid: '#cf6f69'
    },
    tierText: {
      openPermissive: '#ffffff',
      openShareAlike: '#ffffff',
      openNcOrCustom: '#ffffff',
      openUnstated: '#24292f',
      gatedOrRegistration: '#24292f',
      paid: '#ffffff'
    },
    hosts: {
      huggingface: '#0969da',
      github: '#32383f',
      elraLdc: '#cf6f69',
      doiArchive: '#3d915a',
      other: '#9aa5b1'
    },
    hostText: {
      huggingface: '#ffffff',
      github: '#ffffff',
      elraLdc: '#ffffff',
      doiArchive: '#ffffff',
      other: '#24292f'
    },
    origins: {
      Original: '#3d915a',
      Translated: '#0969da',
      Synthetic: '#8250df',
      Template: '#d0a03a',
      Derived: '#1b7c83',
      unstated: '#9aa5b1'
    },
    originText: {
      Original: '#ffffff',
      Translated: '#ffffff',
      Synthetic: '#ffffff',
      Template: '#24292f',
      Derived: '#ffffff',
      unstated: '#24292f'
    }
  },
  dark: {
    bg: '#121212',
    surface: '#1b1b1b',
    plotBg: '#161616',
    text: '#e6e6e6',
    muted: '#a3a3a3',
    border: '#2c2c2c',
    grid: '#2c2c2c',
    line: '#e6e6e6',
    halo: '#121212',
    categories: {
      'Text, NLP & LLM': '#6cb6ff',
      'Speech & Audio': '#6bae82',
      'Vision, OCR & Multimodal': '#c4a259'
    },
    tiers: {
      openPermissive: '#5ea376',
      openShareAlike: '#5aa7f8',
      openNcOrCustom: '#a985ea',
      openUnstated: '#57606a',
      gatedOrRegistration: '#c4a259',
      paid: '#c47f7a'
    },
    tierText: {
      openPermissive: '#121212',
      openShareAlike: '#121212',
      openNcOrCustom: '#121212',
      openUnstated: '#e6e6e6',
      gatedOrRegistration: '#121212',
      paid: '#121212'
    },
    hosts: {
      huggingface: '#5aa7f8',
      github: '#c9d1d9',
      elraLdc: '#c47f7a',
      doiArchive: '#5ea376',
      other: '#57606a'
    },
    hostText: {
      huggingface: '#121212',
      github: '#121212',
      elraLdc: '#121212',
      doiArchive: '#121212',
      other: '#e6e6e6'
    },
    origins: {
      Original: '#5ea376',
      Translated: '#5aa7f8',
      Synthetic: '#a985ea',
      Template: '#c4a259',
      Derived: '#56b6c2',
      unstated: '#57606a'
    },
    originText: {
      Original: '#121212',
      Translated: '#121212',
      Synthetic: '#121212',
      Template: '#121212',
      Derived: '#121212',
      unstated: '#e6e6e6'
    }
  }
};

export function classifyLicense(license) {
  if (!license) return 'unstated';
  if (PERMISSIVE_LICENSES.has(license)) return 'permissive';
  if (SHAREALIKE_LICENSES.has(license)) return 'shareAlike';
  return 'ncOrCustom';
}

export function classifyReadiness(entry) {
  if (entry.access === 'Paid') return 'paid';
  if (entry.access !== 'Open') return 'gatedOrRegistration';
  const kind = classifyLicense(entry.license);
  if (kind === 'permissive') return 'openPermissive';
  if (kind === 'shareAlike') return 'openShareAlike';
  if (kind === 'ncOrCustom') return 'openNcOrCustom';
  return 'openUnstated';
}

export function classifyHost(sourceUrl) {
  let host = '';
  let pathname = '';
  try {
    const u = new URL(sourceUrl);
    host = u.hostname.toLowerCase().replace(/^www\./, '');
    pathname = u.pathname;
  } catch {
    return { host: '', group: 'other' };
  }
  if (host === 'huggingface.co') return { host, group: 'huggingface' };
  if (host === 'github.com') return { host, group: 'github' };
  if (host === 'catalog.elra.info' || host === 'catalog.ldc.upenn.edu') return { host, group: 'elraLdc' };
  if (
    host === 'zenodo.org' ||
    host === 'osf.io' ||
    (host === 'doi.org' && /^\/(?:10\.5281\/zenodo\.|10\.17605\/osf\.io\/)/i.test(pathname))
  ) {
    return { host, group: 'doiArchive' };
  }
  return { host, group: 'other' };
}

function emptyTiers() {
  return Object.fromEntries(READINESS_TIERS.map(t => [t.key, 0]));
}

function emptyHosts() {
  return Object.fromEntries(HOST_GROUPS.map(g => [g.key, 0]));
}

function emptyOrigins() {
  return Object.fromEntries(ORIGIN_BUCKETS.map(b => [b.key, 0]));
}

export function classifyOrigin(origin) {
  const value = String(origin || '').trim();
  return ORIGIN_BUCKETS.some(b => b.key !== 'unstated' && b.key === value) ? value : 'unstated';
}

const pct = (part, total) => (total > 0 ? Number(((part / total) * 100).toFixed(1)) : 0);
const roundPct = (part, total) => (total > 0 ? Math.round((part / total) * 100) : 0);

const esc = s => String(s)
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

export function computeSummary(data, rawJson = JSON.stringify(data, null, 1) + '\n') {
  const total = data.length;
  const sha256 = createHash('sha256').update(rawJson, 'utf8').digest('hex');

  const categoryCounts = Object.fromEntries(CATEGORIES.map(c => [c, 0]));
  const accessCounts = {};
  const licenseCounts = {};
  const overallTiers = emptyTiers();
  const tiersByCategory = Object.fromEntries(CATEGORIES.map(c => [c, emptyTiers()]));

  const yearMap = new Map();
  let undated = 0;
  let maxYear = 2026;
  const CUTOFF = 2016;

  const primaryTaskMap = new Map();
  const allTaskTagCounts = new Map();

  const overallHosts = emptyHosts();
  const hostsByEra = {
    '<=2022': emptyHosts(),
    '2023': emptyHosts(),
    '2024-2026': emptyHosts(),
    undated: emptyHosts()
  };
  const eraTotals = { '<=2022': 0, '2023': 0, '2024-2026': 0, undated: 0 };
  const domainCounts = new Map();

  const overallOrigins = emptyOrigins();
  const originsByCategory = Object.fromEntries(CATEGORIES.map(c => [c, emptyOrigins()]));
  const originsByEra = {
    '<=2022': emptyOrigins(),
    '2023': emptyOrigins(),
    '2024-2026': emptyOrigins(),
    undated: emptyOrigins()
  };

  const derivedSet = new Set();
  const parentChildCounts = new Map();
  let lineageEdges = 0;
  let multiParentEntries = 0;

  const completeness = {
    released: 0,
    description: 0,
    size: 0,
    scale: 0,
    task: 0,
    license: 0,
    downloadUrl: 0,
    origin: 0,
    derivativeOf: 0,
    paperUrl: 0,
    lastVerified: 0
  };

  for (const e of data) {
    categoryCounts[e.category] = (categoryCounts[e.category] || 0) + 1;
    accessCounts[e.access] = (accessCounts[e.access] || 0) + 1;
    const licKey = e.license || '(unstated)';
    licenseCounts[licKey] = (licenseCounts[licKey] || 0) + 1;

    const tier = classifyReadiness(e);
    overallTiers[tier]++;
    tiersByCategory[e.category][tier]++;

    // Years
    let year = null;
    if (e.released) {
      const m = /^(\d{4})/.exec(e.released);
      if (m) {
        year = Number(m[1]);
        if (year > maxYear) maxYear = year;
      }
    }
    if (year === null) {
      undated++;
    } else {
      const bucket = year < CUTOFF ? `<${CUTOFF}` : String(year);
      if (!yearMap.has(bucket)) {
        yearMap.set(bucket, { bucket, total: 0, byCategory: Object.fromEntries(CATEGORIES.map(c => [c, 0])) });
      }
      const row = yearMap.get(bucket);
      row.total++;
      row.byCategory[e.category]++;
    }

    // Tasks
    const pt = primaryTask(e);
    if (!primaryTaskMap.has(pt)) {
      primaryTaskMap.set(pt, { task: pt, total: 0, tiers: emptyTiers(), categories: {} });
    }
    const trow = primaryTaskMap.get(pt);
    trow.total++;
    trow.tiers[tier]++;
    trow.categories[e.category] = (trow.categories[e.category] || 0) + 1;

    const tags = String(e.task || '').split(';').map(s => s.trim()).filter(Boolean);
    for (const tag of tags) {
      allTaskTagCounts.set(tag, (allTaskTagCounts.get(tag) || 0) + 1);
    }

    // Hosts & eras
    const { host, group } = classifyHost(e.sourceUrl);
    overallHosts[group]++;
    if (host) domainCounts.set(host, (domainCounts.get(host) || 0) + 1);
    const era = year === null ? 'undated' : year <= 2022 ? '<=2022' : year === 2023 ? '2023' : '2024-2026';
    hostsByEra[era][group]++;
    eraTotals[era]++;

    // Origins & lineage
    const originKey = classifyOrigin(e.origin);
    overallOrigins[originKey]++;
    originsByCategory[e.category][originKey]++;
    originsByEra[era][originKey]++;

    const parents = String(e.derivativeOf || '').split(';').map(s => s.trim()).filter(Boolean);
    if (parents.length > 0) {
      derivedSet.add(e.dataset);
      lineageEdges += parents.length;
      if (parents.length > 1) multiParentEntries++;
      for (const parent of parents) {
        parentChildCounts.set(parent, (parentChildCounts.get(parent) || 0) + 1);
      }
    }

    // Completeness
    for (const k of Object.keys(completeness)) {
      if (e[k] && String(e[k]).trim() !== '') completeness[k]++;
    }
  }

  // Build ordered year series
  const yearBuckets = [`<${CUTOFF}`];
  for (let y = CUTOFF; y <= maxYear; y++) yearBuckets.push(String(y));
  let cum = 0;
  const byYear = yearBuckets.map(bucket => {
    const row = yearMap.get(bucket) || { bucket, total: 0, byCategory: Object.fromEntries(CATEGORIES.map(c => [c, 0])) };
    cum += row.total;
    return {
      period: bucket,
      total: row.total,
      cumulative: cum,
      byCategory: row.byCategory
    };
  });

  const primaryTasks = [...primaryTaskMap.values()]
    .sort((a, b) => (b.total - a.total) || a.task.localeCompare(b.task, 'en'));

  const allTaskTags = [...allTaskTagCounts.entries()]
    .map(([task, count]) => ({ task, count }))
    .sort((a, b) => (b.count - a.count) || a.task.localeCompare(b.task, 'en'));

  const licenses = Object.entries(licenseCounts)
    .map(([license, count]) => ({
      license,
      count,
      sharePct: pct(count, total),
      classification: license === '(unstated)' ? 'unstated' : classifyLicense(license)
    }))
    .sort((a, b) => (b.count - a.count) || a.license.localeCompare(b.license, 'en'));

  const topDomains = [...domainCounts.entries()]
    .map(([domain, count]) => ({ domain, count, sharePct: pct(count, total) }))
    .sort((a, b) => (b.count - a.count) || a.domain.localeCompare(b.domain, 'en'))
    .slice(0, 15);

  const openTotal = accessCounts.Open || 0;
  const zeroPermissiveTasks = primaryTasks.filter(t => t.tiers.openPermissive === 0);
  const originClassified = total - overallOrigins.unstated;
  const rootParents = [...parentChildCounts.keys()].filter(p => !derivedSet.has(p)).length;
  const topParents = [...parentChildCounts.entries()]
    .map(([dataset, children]) => ({ dataset, children }))
    .sort((a, b) => (b.children - a.children) || a.dataset.localeCompare(b.dataset, 'en'))
    .slice(0, 10);

  return {
    schemaVersion: 2,
    source: {
      file: 'datasets.json',
      sha256,
      entries: total
    },
    totals: {
      entries: total,
      open: openTotal,
      openSharePct: pct(openTotal, total),
      openPermissive: overallTiers.openPermissive,
      openPermissiveSharePct: pct(overallTiers.openPermissive, total),
      openUnstated: overallTiers.openUnstated,
      openUnstatedShareOfOpenPct: pct(overallTiers.openUnstated, openTotal),
      datedEntries: total - undated,
      undatedEntries: undated,
      primaryTaskCount: primaryTasks.length,
      zeroPermissiveTaskCount: zeroPermissiveTasks.length,
      originClassified,
      originClassifiedSharePct: pct(originClassified, total),
      originUnstated: overallOrigins.unstated,
      derivedEntries: derivedSet.size,
      lineageEdges,
      paperBacked: completeness.paperUrl,
      paperBackedSharePct: pct(completeness.paperUrl, total),
      verifiedEntries: completeness.lastVerified,
      verifiedSharePct: pct(completeness.lastVerified, total)
    },
    categories: CATEGORIES.map(name => ({
      name,
      count: categoryCounts[name],
      sharePct: pct(categoryCounts[name], total),
      tiers: tiersByCategory[name]
    })),
    access: Object.entries(accessCounts)
      .map(([access, count]) => ({ access, count, sharePct: pct(count, total) }))
      .sort((a, b) => (b.count - a.count) || a.access.localeCompare(b.access, 'en')),
    readinessTiers: {
      overall: overallTiers,
      byCategory: tiersByCategory
    },
    years: {
      cutoffYear: CUTOFF,
      maxYear,
      datedEntries: total - undated,
      undatedEntries: undated,
      series: byYear
    },
    primaryTasks,
    allTaskTags,
    licenses,
    hosting: {
      overall: overallHosts,
      byEra: [
        { era: '<=2022', label: '2022 and earlier', total: eraTotals['<=2022'], counts: hostsByEra['<=2022'] },
        { era: '2023', label: '2023', total: eraTotals['2023'], counts: hostsByEra['2023'] },
        { era: '2024-2026', label: `2024–${maxYear}`, total: eraTotals['2024-2026'], counts: hostsByEra['2024-2026'] }
      ],
      undatedTotal: eraTotals.undated,
      topDomains
    },
    origins: {
      classified: originClassified,
      unstated: overallOrigins.unstated,
      overall: overallOrigins,
      byCategory: originsByCategory,
      byEra: [
        { era: '<=2022', label: '2022 and earlier', total: eraTotals['<=2022'], counts: originsByEra['<=2022'] },
        { era: '2023', label: '2023', total: eraTotals['2023'], counts: originsByEra['2023'] },
        { era: '2024-2026', label: `2024–${maxYear}`, total: eraTotals['2024-2026'], counts: originsByEra['2024-2026'] }
      ],
      undatedTotal: eraTotals.undated
    },
    lineage: {
      derivedEntries: derivedSet.size,
      distinctParents: parentChildCounts.size,
      rootParents,
      edges: lineageEdges,
      multiParentEntries,
      topParents
    },
    completeness: Object.entries(completeness).map(([field, populated]) => ({
      field,
      populated,
      missing: total - populated,
      coveragePct: pct(populated, total)
    }))
  };
}

// ---------------------------------------------------------------- SVG helpers

function svgShell({ width, height, title, desc, theme, body }) {
  const t = THEMES[theme];
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-labelledby="title desc">`,
    `  <title id="title">${esc(title)}</title>`,
    `  <desc id="desc">${esc(desc)}</desc>`,
    `  <style>`,
    `    text { font-family: ${FONT}; }`,
    `    .title { font-size: 17px; font-weight: 650; fill: ${t.text}; }`,
    `    .subtitle { font-size: 12px; fill: ${t.muted}; }`,
    `    .axis-label { font-size: 11px; fill: ${t.muted}; }`,
    `    .row-label { font-size: 12px; font-weight: 500; fill: ${t.text}; }`,
    `    .val-label { font-size: 11px; font-weight: 600; fill: ${t.text}; }`,
    `    .val-muted { font-size: 11px; fill: ${t.muted}; }`,
    `    .legend { font-size: 11.5px; fill: ${t.text}; }`,
    `    .bar-pct { font-size: 10.5px; font-weight: 600; }`,
    `    .footer { font-size: 10.5px; fill: ${t.muted}; }`,
    `  </style>`,
    `  <rect x="0.5" y="0.5" width="${width - 1}" height="${height - 1}" rx="10" fill="${t.bg}" stroke="${t.border}" />`,
    body,
    `</svg>\n`
  ].join('\n');
}

function niceMax(value, step) {
  return Math.max(step, Math.ceil(value / step) * step);
}

// ---------------------------------------------------------------- Chart 1: Catalog growth

export function renderCatalogGrowthSvg(summary, theme = 'light') {
  const t = THEMES[theme];
  const W = 860;
  const H = 430;
  const pad = { left: 52, right: 32 };
  const plotW = W - pad.left - pad.right;

  // Two synchronized panels sharing the exact same X axis:
  // Top panel: cumulative total curve (zero overlap with bars)
  // Bottom panel: annual stacked bars by modality
  const cumTop = 94;
  const cumH = 88;
  const barTop = 216;
  const barH = 148;

  const series = summary.years.series;
  const rawMaxAnnual = Math.max(...series.map(s => s.total), 1);
  const annualStep = rawMaxAnnual <= 100 ? 25 : 50;
  const maxAnnual = niceMax(Math.ceil(rawMaxAnnual * 1.1), annualStep);
  const cumStep = summary.years.datedEntries <= 500 ? 100 : 200;
  const maxCum = niceMax(Math.ceil(summary.years.datedEntries * 1.12), cumStep);

  const xStep = plotW / series.length;
  const barW = Math.min(36, Math.max(18, Math.floor(xStep * 0.56)));
  const yCum = v => cumTop + cumH - (v / maxCum) * cumH;
  const yAnnual = v => barTop + barH - (v / maxAnnual) * barH;

  const parts = [];
  parts.push(`  <text x="24" y="34" class="title">Catalog Growth by Release Year</text>`);
  parts.push(`  <text x="24" y="53" class="subtitle">Cumulative verified entries (top) and annual releases by modality (bottom)</text>`);

  // Legend row
  const legendItems = [
    ...CATEGORIES.map(c => ({ label: c, color: t.categories[c], type: 'rect' })),
    { label: 'Cumulative total', color: t.line, type: 'line' }
  ];
  let lx = 24;
  const ly = 72;
  for (const item of legendItems) {
    if (item.type === 'rect') {
      parts.push(`  <rect x="${lx}" y="${ly - 9}" width="10" height="10" rx="2" fill="${item.color}" />`);
    } else {
      parts.push(`  <line x1="${lx}" y1="${ly - 4}" x2="${lx + 14}" y2="${ly - 4}" stroke="${item.color}" stroke-width="2" />`);
      parts.push(`  <circle cx="${lx + 7}" cy="${ly - 4}" r="3" fill="${item.color}" />`);
    }
    const offset = item.type === 'rect' ? 15 : 19;
    parts.push(`  <text x="${lx + offset}" y="${ly}" class="legend">${esc(item.label)}</text>`);
    lx += offset + item.label.length * 6.5 + 18;
  }

  // ---- Top panel: Cumulative total
  parts.push(`  <text x="${pad.left}" y="${cumTop - 6}" class="axis-label">Cumulative</text>`);
  for (let v = 0; v <= maxCum; v += cumStep * 2) {
    const y = yCum(v).toFixed(1);
    parts.push(`  <line x1="${pad.left}" y1="${y}" x2="${W - pad.right}" y2="${y}" stroke="${t.grid}" stroke-dasharray="${v === 0 ? 'none' : '3 3'}" />`);
    parts.push(`  <text x="${pad.left - 8}" y="${Number(y) + 4}" text-anchor="end" class="axis-label">${v}</text>`);
  }
  const linePts = series.map((s, idx) => ({
    x: pad.left + (idx + 0.5) * xStep,
    y: yCum(s.cumulative),
    val: s.cumulative,
    period: s.period
  }));
  const pathD = linePts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  const areaD = `${pathD} L ${linePts[linePts.length - 1].x.toFixed(1)} ${(cumTop + cumH).toFixed(1)} L ${linePts[0].x.toFixed(1)} ${(cumTop + cumH).toFixed(1)} Z`;
  parts.push(`  <path d="${areaD}" fill="${t.line}" opacity="0.06" />`);
  parts.push(`  <path d="${pathD}" fill="none" stroke="${t.line}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" />`);
  linePts.forEach((p, i) => {
    const isLast = i === linePts.length - 1;
    parts.push(`  <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${isLast ? '3.8' : '2.8'}" fill="${t.line}" stroke="${t.bg}" stroke-width="1.4" />`);
    if (i === 0 || p.period === '2022' || isLast) {
      const anchor = isLast ? 'end' : 'middle';
      const tx = isLast ? p.x + 2 : p.x;
      parts.push(`  <text x="${tx.toFixed(1)}" y="${(p.y - 8).toFixed(1)}" text-anchor="${anchor}" class="${isLast ? 'val-label' : 'val-muted'}">${p.val}</text>`);
    }
  });

  // ---- Bottom panel: Annual releases by modality
  parts.push(`  <text x="${pad.left}" y="${barTop - 8}" class="axis-label">Annual releases</text>`);
  for (let v = 0; v <= maxAnnual; v += annualStep) {
    const y = yAnnual(v).toFixed(1);
    parts.push(`  <line x1="${pad.left}" y1="${y}" x2="${W - pad.right}" y2="${y}" stroke="${t.grid}" stroke-dasharray="${v === 0 ? 'none' : '3 3'}" />`);
    parts.push(`  <text x="${pad.left - 8}" y="${Number(y) + 4}" text-anchor="end" class="axis-label">${v}</text>`);
  }

  series.forEach((s, idx) => {
    const cx = pad.left + (idx + 0.5) * xStep;
    const x = cx - barW / 2;
    let acc = 0;
    for (const cat of CATEGORIES) {
      const val = s.byCategory[cat] || 0;
      if (val <= 0) continue;
      const y1 = yAnnual(acc + val);
      const y2 = yAnnual(acc);
      const h = Math.max(1, y2 - y1);
      parts.push(`  <rect x="${x.toFixed(1)}" y="${y1.toFixed(1)}" width="${barW}" height="${h.toFixed(1)}" fill="${t.categories[cat]}" />`);
      acc += val;
    }
    if (s.total > 0) {
      const labelY = yAnnual(s.total) - 5;
      parts.push(`  <text x="${cx.toFixed(1)}" y="${labelY.toFixed(1)}" text-anchor="middle" class="val-muted">${s.total}</text>`);
    }
    parts.push(`  <text x="${cx.toFixed(1)}" y="${barTop + barH + 18}" text-anchor="middle" class="axis-label">${esc(s.period)}</text>`);
  });

  const foot = `Source: datasets.json · ${summary.years.datedEntries} dated entries shown; ${summary.years.undatedEntries} undated entries excluded from time axis.`;
  parts.push(`  <text x="24" y="${H - 16}" class="footer">${esc(foot)}</text>`);

  return svgShell({
    width: W,
    height: H,
    title: 'Awesome Turkish Datasets — Catalog Growth by Release Year',
    desc: `Cumulative growth and annual dataset releases by modality across ${summary.years.datedEntries} dated entries.`,
    theme,
    body: parts.join('\n')
  });
}

// ---------------------------------------------------------------- Chart 2: Access & license readiness

export function renderAccessLicenseSvg(summary, theme = 'light') {
  const t = THEMES[theme];
  const W = 860;
  const rows = [
    { label: 'All catalog', total: summary.totals.entries, tiers: summary.readinessTiers.overall },
    ...summary.categories.map(c => ({ label: c.name, total: c.count, tiers: c.tiers }))
  ];
  const rowH = 44;
  const barH = 26;
  const topPad = 104;
  const H = topPad + rows.length * rowH + 46;
  const leftX = 200;
  const rightCol = 158;
  const barW = W - leftX - rightCol - 24;

  const parts = [];
  parts.push(`  <text x="24" y="34" class="title">Access and License Readiness</text>`);
  parts.push(`  <text x="24" y="53" class="subtitle">Share of entries by practical reuse tier across modalities (100% stacked)</text>`);

  // Two-row compact legend so labels never collide
  READINESS_TIERS.forEach((tier, idx) => {
    const col = idx % 3;
    const row = Math.floor(idx / 3);
    const x = 24 + col * 245;
    const y = 73 + row * 18;
    parts.push(`  <rect x="${x}" y="${y - 9}" width="10" height="10" rx="2" fill="${t.tiers[tier.key]}" />`);
    parts.push(`  <text x="${x + 15}" y="${y}" class="legend">${esc(tier.label)}</text>`);
  });

  const defs = rows.map((_, idx) => {
    const barY = topPad + idx * rowH + (rowH - barH) / 2;
    return `    <clipPath id="al-r${idx}"><rect x="${leftX}" y="${barY.toFixed(1)}" width="${barW}" height="${barH}" rx="4" /></clipPath>`;
  }).join('\n');
  parts.push(`  <defs>\n${defs}\n  </defs>`);

  rows.forEach((row, idx) => {
    const y = topPad + idx * rowH;
    const barY = y + (rowH - barH) / 2;
    const midY = barY + barH / 2 + 4;
    if (idx === 1) {
      parts.push(`  <line x1="24" y1="${y - 3}" x2="${W - 24}" y2="${y - 3}" stroke="${t.border}" />`);
    }
    parts.push(`  <text x="${leftX - 12}" y="${midY}" text-anchor="end" class="row-label">${esc(row.label)} (${row.total})</text>`);

    parts.push(`  <g clip-path="url(#al-r${idx})">`);
    let curX = leftX;
    for (const tier of READINESS_TIERS) {
      const count = row.tiers[tier.key] || 0;
      if (count <= 0 || row.total <= 0) continue;
      const w = (count / row.total) * barW;
      parts.push(`    <rect x="${curX.toFixed(1)}" y="${barY.toFixed(1)}" width="${w.toFixed(1)}" height="${barH}" fill="${t.tiers[tier.key]}" />`);
      if (w >= 32) {
        const p = roundPct(count, row.total);
        parts.push(`    <text x="${(curX + w / 2).toFixed(1)}" y="${midY}" text-anchor="middle" class="bar-pct" fill="${t.tierText[tier.key]}">${p}%</text>`);
      }
      curX += w;
    }
    parts.push(`  </g>`);
    parts.push(`  <rect x="${leftX}" y="${barY.toFixed(1)}" width="${barW}" height="${barH}" fill="none" stroke="${t.border}" rx="4" />`);

    const openN = row.tiers.openPermissive + row.tiers.openShareAlike + row.tiers.openNcOrCustom + row.tiers.openUnstated;
    const openP = roundPct(openN, row.total);
    const permP = roundPct(row.tiers.openPermissive, row.total);
    parts.push(`  <text x="${leftX + barW + 12}" y="${midY}" class="val-muted"><tspan class="val-label">${permP}% perm.</tspan> · ${openP}% open</text>`);
  });

  const foot = `Source: datasets.json (${summary.totals.entries} entries). Unstated licenses reflect unconfirmed or conflicting upstream terms per METHODOLOGY.md.`;
  parts.push(`  <text x="24" y="${H - 16}" class="footer">${esc(foot)}</text>`);

  return svgShell({
    width: W,
    height: H,
    title: 'Awesome Turkish Datasets — Access and License Readiness',
    desc: `Breakdown of ${summary.totals.entries} datasets across open permissive, ShareAlike, non-commercial/custom, unstated license, gated/registration, and paid tiers.`,
    theme,
    body: parts.join('\n')
  });
}

// ---------------------------------------------------------------- Chart 3: Primary task × license gaps

export function renderTaskLicenseGapsSvg(summary, theme = 'light') {
  const t = THEMES[theme];
  const W = 860;
  const tasks = summary.primaryTasks;
  const rowH = 23;
  const barH = 14;
  const topPad = 104;
  const H = topPad + tasks.length * rowH + 48;
  const leftX = 238;
  const rightCol = 108;
  const barW = W - leftX - rightCol - 24;
  const maxVal = niceMax(Math.max(...tasks.map(x => x.total), 1), 5);

  const parts = [];
  parts.push(`  <text x="24" y="34" class="title">Primary Tasks by License Readiness</text>`);
  parts.push(`  <text x="24" y="53" class="subtitle">All ${tasks.length} primary tasks sorted by entry count; highlights scarce areas and zero-permissive bottlenecks</text>`);

  READINESS_TIERS.forEach((tier, idx) => {
    const col = idx % 3;
    const row = Math.floor(idx / 3);
    const x = 24 + col * 245;
    const y = 73 + row * 18;
    parts.push(`  <rect x="${x}" y="${y - 9}" width="10" height="10" rx="2" fill="${t.tiers[tier.key]}" />`);
    parts.push(`  <text x="${x + 15}" y="${y}" class="legend">${esc(tier.label)}</text>`);
  });

  // Vertical gridlines
  const gridBottom = topPad + tasks.length * rowH;
  for (let v = 0; v <= maxVal; v += 10) {
    const gx = leftX + (v / maxVal) * barW;
    parts.push(`  <line x1="${gx.toFixed(1)}" y1="${topPad - 4}" x2="${gx.toFixed(1)}" y2="${gridBottom}" stroke="${t.grid}" stroke-dasharray="${v === 0 ? 'none' : '3 3'}" />`);
    parts.push(`  <text x="${gx.toFixed(1)}" y="${gridBottom + 14}" text-anchor="middle" class="axis-label">${v}</text>`);
  }

  tasks.forEach((item, idx) => {
    const y = topPad + idx * rowH;
    const barY = y + (rowH - barH) / 2;
    const midY = barY + barH / 2 + 4;
    if (idx % 2 === 1) {
      parts.push(`  <rect x="18" y="${y}" width="${W - 36}" height="${rowH}" fill="${t.surface}" opacity="0.45" rx="3" />`);
    }
    parts.push(`  <text x="${leftX - 10}" y="${midY}" text-anchor="end" class="row-label">${esc(item.task)}</text>`);

    let curX = leftX;
    for (const tier of READINESS_TIERS) {
      const count = item.tiers[tier.key] || 0;
      if (count <= 0) continue;
      const w = (count / maxVal) * barW;
      parts.push(`  <rect x="${curX.toFixed(1)}" y="${barY.toFixed(1)}" width="${Math.max(1, w).toFixed(1)}" height="${barH}" fill="${t.tiers[tier.key]}" />`);
      curX += w;
    }

    const perm = item.tiers.openPermissive;
    const permText = perm === 0 ? '0 perm.' : `${perm} perm.`;
    parts.push(`  <text x="${(curX + 8).toFixed(1)}" y="${midY}" class="val-muted"><tspan class="val-label">${item.total}</tspan> (${permText})</text>`);
  });

  const foot = `Source: datasets.json (${summary.totals.entries} entries, counted once by primary task). ${summary.totals.zeroPermissiveTaskCount} primary tasks currently have zero open-permissive datasets.`;
  parts.push(`  <text x="24" y="${H - 14}" class="footer">${esc(foot)}</text>`);

  return svgShell({
    width: W,
    height: H,
    title: 'Awesome Turkish Datasets — Primary Tasks by License Readiness',
    desc: `Entry counts and license readiness across all ${tasks.length} primary tasks in the catalog.`,
    theme,
    body: parts.join('\n')
  });
}

// ---------------------------------------------------------------- Chart 4: Hosting concentration by era

export function renderHostingConcentrationSvg(summary, theme = 'light') {
  const t = THEMES[theme];
  const W = 860;
  const rows = [
    { label: 'All catalog', total: summary.totals.entries, counts: summary.hosting.overall },
    ...summary.hosting.byEra.map(e => ({ label: e.label, total: e.total, counts: e.counts }))
  ];
  const rowH = 44;
  const barH = 26;
  const topPad = 94;
  const H = topPad + rows.length * rowH + 46;
  const leftX = 185;
  const rightCol = 152;
  const barW = W - leftX - rightCol - 24;

  const parts = [];
  parts.push(`  <text x="24" y="34" class="title">Hosting Platform Concentration by Release Era</text>`);
  parts.push(`  <text x="24" y="53" class="subtitle">Share of canonical source URLs by hosting platform across release eras (100% stacked)</text>`);

  let lx = 24;
  const ly = 73;
  for (const hg of HOST_GROUPS) {
    parts.push(`  <rect x="${lx}" y="${ly - 9}" width="10" height="10" rx="2" fill="${t.hosts[hg.key]}" />`);
    parts.push(`  <text x="${lx + 15}" y="${ly}" class="legend">${esc(hg.label)}</text>`);
    lx += 15 + hg.label.length * 6.4 + 20;
  }

  const defs = rows.map((_, idx) => {
    const barY = topPad + idx * rowH + (rowH - barH) / 2;
    return `    <clipPath id="hc-r${idx}"><rect x="${leftX}" y="${barY.toFixed(1)}" width="${barW}" height="${barH}" rx="4" /></clipPath>`;
  }).join('\n');
  parts.push(`  <defs>\n${defs}\n  </defs>`);

  rows.forEach((row, idx) => {
    const y = topPad + idx * rowH;
    const barY = y + (rowH - barH) / 2;
    const midY = barY + barH / 2 + 4;
    if (idx === 1) {
      parts.push(`  <line x1="24" y1="${y - 3}" x2="${W - 24}" y2="${y - 3}" stroke="${t.border}" />`);
    }
    parts.push(`  <text x="${leftX - 12}" y="${midY}" text-anchor="end" class="row-label">${esc(row.label)} (${row.total})</text>`);

    parts.push(`  <g clip-path="url(#hc-r${idx})">`);
    let curX = leftX;
    for (const hg of HOST_GROUPS) {
      const count = row.counts[hg.key] || 0;
      if (count <= 0 || row.total <= 0) continue;
      const w = (count / row.total) * barW;
      parts.push(`    <rect x="${curX.toFixed(1)}" y="${barY.toFixed(1)}" width="${w.toFixed(1)}" height="${barH}" fill="${t.hosts[hg.key]}" />`);
      if (w >= 32) {
        const p = roundPct(count, row.total);
        parts.push(`    <text x="${(curX + w / 2).toFixed(1)}" y="${midY}" text-anchor="middle" class="bar-pct" fill="${t.hostText[hg.key]}">${p}%</text>`);
      }
      curX += w;
    }
    parts.push(`  </g>`);
    parts.push(`  <rect x="${leftX}" y="${barY.toFixed(1)}" width="${barW}" height="${barH}" fill="none" stroke="${t.border}" rx="4" />`);

    const hfP = roundPct(row.counts.huggingface || 0, row.total);
    const doiP = pct(row.counts.doiArchive || 0, row.total);
    parts.push(`  <text x="${leftX + barW + 12}" y="${midY}" class="val-muted"><tspan class="val-label">${hfP}% HF</tspan> · ${doiP}% DOI</text>`);
  });

  const foot = `Source: datasets.json (${summary.totals.entries} entries; ${summary.hosting.undatedTotal} undated entries included in All catalog only).`;
  parts.push(`  <text x="24" y="${H - 16}" class="footer">${esc(foot)}</text>`);

  return svgShell({
    width: W,
    height: H,
    title: 'Awesome Turkish Datasets — Hosting Platform Concentration by Release Era',
    desc: `Shift in canonical dataset hosting across release eras, showing Hugging Face concentration and persistent DOI archive coverage.`,
    theme,
    body: parts.join('\n')
  });
}

// ---------------------------------------------------------------- Chart 5: Dataset origins by modality and era

export function renderDatasetOriginsSvg(summary, theme = 'light') {
  const t = THEMES[theme];
  const W = 860;
  const rows = [
    { label: 'All catalog', total: summary.totals.entries, counts: summary.origins.overall },
    ...summary.categories.map(c => ({ label: c.name, total: c.count, counts: summary.origins.byCategory[c.name] })),
    ...summary.origins.byEra.map(e => ({ label: e.label, total: e.total, counts: e.counts }))
  ];
  const rowH = 38;
  const barH = 22;
  const topPad = 104;
  const sectionGap = 8;
  const dividerRows = new Set([1, 4]);
  const H = 424;
  const leftX = 206;
  const rightCol = 158;
  const barW = W - leftX - rightCol - 24;

  const rowY = idx => {
    let extra = 0;
    for (const d of dividerRows) if (idx >= d) extra += sectionGap;
    return topPad + idx * rowH + extra;
  };

  const parts = [];
  parts.push(`  <text x="24" y="34" class="title">Dataset Origins by Modality and Release Era</text>`);
  parts.push(`  <text x="24" y="53" class="subtitle">Share of entries by creation origin across modalities and release eras (100% stacked)</text>`);

  ORIGIN_BUCKETS.forEach((bucket, idx) => {
    const col = idx % 3;
    const row = Math.floor(idx / 3);
    const x = 24 + col * 245;
    const y = 73 + row * 18;
    parts.push(`  <rect x="${x}" y="${y - 9}" width="10" height="10" rx="2" fill="${t.origins[bucket.key]}" />`);
    parts.push(`  <text x="${x + 15}" y="${y}" class="legend">${esc(bucket.label)}</text>`);
  });

  const defs = rows.map((_, idx) => {
    const barY = rowY(idx) + (rowH - barH) / 2;
    return `    <clipPath id="do-r${idx}"><rect x="${leftX}" y="${barY.toFixed(1)}" width="${barW}" height="${barH}" rx="4" /></clipPath>`;
  }).join('\n');
  parts.push(`  <defs>\n${defs}\n  </defs>`);

  rows.forEach((row, idx) => {
    const y = rowY(idx);
    const barY = y + (rowH - barH) / 2;
    const midY = barY + barH / 2 + 4;
    if (dividerRows.has(idx)) {
      parts.push(`  <line x1="24" y1="${y - sectionGap / 2}" x2="${W - 24}" y2="${y - sectionGap / 2}" stroke="${t.border}" />`);
    }
    parts.push(`  <text x="${leftX - 12}" y="${midY}" text-anchor="end" class="row-label">${esc(row.label)} (${row.total})</text>`);

    parts.push(`  <g clip-path="url(#do-r${idx})">`);
    let curX = leftX;
    if (row.total > 0) {
      for (const bucket of ORIGIN_BUCKETS) {
        const count = row.counts[bucket.key] || 0;
        if (count <= 0) continue;
        const w = (count / row.total) * barW;
        parts.push(`    <rect x="${curX.toFixed(1)}" y="${barY.toFixed(1)}" width="${w.toFixed(1)}" height="${barH}" fill="${t.origins[bucket.key]}" />`);
        if (w >= 32) {
          const p = roundPct(count, row.total);
          parts.push(`    <text x="${(curX + w / 2).toFixed(1)}" y="${midY}" text-anchor="middle" class="bar-pct" fill="${t.originText[bucket.key]}">${p}%</text>`);
        }
        curX += w;
      }
    }
    parts.push(`  </g>`);
    parts.push(`  <rect x="${leftX}" y="${barY.toFixed(1)}" width="${barW}" height="${barH}" fill="none" stroke="${t.border}" rx="4" />`);

    const origP = row.total > 0 ? roundPct(row.counts.Original || 0, row.total) : 0;
    const statedN = row.total > 0 ? row.total - (row.counts.unstated || 0) : 0;
    const statedP = row.total > 0 ? roundPct(statedN, row.total) : 0;
    parts.push(`  <text x="${leftX + barW + 12}" y="${midY}" class="val-muted"><tspan class="val-label">${origP}% orig.</tspan> · ${statedP}% stated</text>`);
  });

  const foot = `Source: datasets.json (${summary.totals.entries} entries; ${summary.origins.undatedTotal} undated entries included in All catalog and modalities only).`;
  parts.push(`  <text x="24" y="${H - 16}" class="footer">${esc(foot)}</text>`);

  return svgShell({
    width: W,
    height: H,
    title: 'Awesome Turkish Datasets — Dataset Origins by Modality and Release Era',
    desc: `Breakdown of ${summary.totals.entries} datasets across original, translated, synthetic, template, derived, and unstated or mixed creation origins by modality and release era.`,
    theme,
    body: parts.join('\n')
  });
}

// ---------------------------------------------------------------- Markdown report

function pictureBlock(baseName, alt) {
  return [
    '<picture>',
    `  <source media="(prefers-color-scheme: dark)" srcset="../assets/${baseName}-dark.svg">`,
    `  <source media="(prefers-color-scheme: light)" srcset="../assets/${baseName}.svg">`,
    `  <img alt="${alt}" src="../assets/${baseName}.svg">`,
    '</picture>'
  ].join('\n');
}

export function renderAnalysisMarkdown(summary) {
  const t = summary.totals;
  const recentEra = summary.hosting.byEra[summary.hosting.byEra.length - 1];
  const earlyEra = summary.hosting.byEra[0];
  const recentHfPct = pct(recentEra.counts.huggingface, recentEra.total);
  const earlyHfPct = pct(earlyEra.counts.huggingface, earlyEra.total);
  const doiTotal = summary.hosting.overall.doiArchive;
  const doiPct = pct(doiTotal, t.entries);
  const recentSharePct = pct(recentEra.total, t.entries);

  const zeroPerm = summary.primaryTasks.filter(x => x.tiers.openPermissive === 0);
  const scarceTasks = summary.primaryTasks.filter(x => x.total <= 3);

  const readinessRows = [
    { label: '**All catalog**', total: t.entries, tiers: summary.readinessTiers.overall },
    ...summary.categories.map(c => ({ label: c.name, total: c.count, tiers: c.tiers }))
  ].map(r => {
    const x = r.tiers;
    return `| ${r.label} | ${r.total} | ${x.openPermissive} (${pct(x.openPermissive, r.total)}%) | ${x.openShareAlike} | ${x.openNcOrCustom} | ${x.openUnstated} (${pct(x.openUnstated, r.total)}%) | ${x.gatedOrRegistration} | ${x.paid} |`;
  }).join('\n');

  const eraRows = [
    { label: '**All catalog**', total: t.entries, counts: summary.hosting.overall },
    ...summary.hosting.byEra.map(e => ({ label: e.label, total: e.total, counts: e.counts }))
  ].map(r => {
    const c = r.counts;
    return `| ${r.label} | ${r.total} | ${c.huggingface} (${pct(c.huggingface, r.total)}%) | ${c.github} (${pct(c.github, r.total)}%) | ${c.elraLdc} | ${c.doiArchive} (${pct(c.doiArchive, r.total)}%) | ${c.other} |`;
  }).join('\n');

  const zeroPermRows = zeroPerm.map(p => {
    const x = p.tiers;
    return `| ${p.task} | ${p.total} | ${x.openShareAlike} | ${x.openNcOrCustom} | ${x.openUnstated} | ${x.gatedOrRegistration + x.paid} |`;
  }).join('\n');

  const completenessRows = summary.completeness.map(c => {
    const note = c.field === 'license'
      ? 'Left blank when source does not state a data license or upstream terms conflict'
      : c.field === 'released'
        ? 'Undated entries are excluded from time-series axes'
        : c.field === 'downloadUrl'
          ? 'Blank when files require manual request, registration, or purchase'
          : c.field === 'size'
            ? 'Blank when stored download size could not be measured from the source'
            : c.field === 'origin'
              ? 'Blank when the source does not document creation origin or mixes mechanisms'
              : c.field === 'derivativeOf'
                ? 'Conditional field (not missing metadata): populated only for direct derivatives of listed catalog entries'
                : c.field === 'paperUrl'
                  ? 'Conditional field (not missing metadata): populated when a distinct canonical paper exists beyond `sourceUrl`'
                  : c.field === 'lastVerified'
                    ? 'UTC date of the most recent live source inspection; blank when the source could not be inspected directly'
                    : 'Verified from canonical source';
    return `| \`${c.field}\` | ${c.populated} / ${t.entries} | ${c.coveragePct}% | ${c.missing} | ${note} |`;
  }).join('\n');

  const originRows = [
    { label: '**All catalog**', total: t.entries, counts: summary.origins.overall },
    ...summary.categories.map(c => ({ label: c.name, total: c.count, counts: summary.origins.byCategory[c.name] })),
    ...summary.origins.byEra.map(e => ({ label: e.label, total: e.total, counts: e.counts }))
  ].map(r => {
    const o = r.counts;
    return `| ${r.label} | ${r.total} | ${o.Original} (${pct(o.Original, r.total)}%) | ${o.Translated} (${pct(o.Translated, r.total)}%) | ${o.Synthetic} | ${o.Template} | ${o.Derived} | ${o.unstated} (${pct(o.unstated, r.total)}%) |`;
  }).join('\n');

  const topParentRows = summary.lineage.topParents
    .map(p => `| ${p.dataset} | ${p.children} |`)
    .join('\n');

  const o = summary.origins;
  const l = summary.lineage;

  return [
    '<!-- Generated from datasets.json by scripts/build.mjs. Do not edit by hand; run: node scripts/build.mjs -->',
    '# Catalog Analysis',
    '',
    `Deterministic profile of **${t.entries} verified datasets** in [\`datasets.json\`](../datasets.json) (SHA-256: \`${summary.source.sha256.slice(0, 12)}\`, machine-readable snapshot: [\`summary.json\`](summary.json)).`,
    '',
    '## Key Findings',
    '',
    `- **Open access vs. permissive licensing:** ${t.open} of ${t.entries} entries (${t.openSharePct}%) are openly downloadable, but only **${t.openPermissive} (${t.openPermissiveSharePct}%)** carry an open permissive license (\`CC0 1.0\`, \`CC BY\`, \`Apache-2.0\`, \`MIT\`, \`BSD-3-Clause\`, \`CDLA-Permissive-2.0\`, \`ODC Attribution\`). Another **${t.openUnstated} open entries (${t.openUnstatedShareOfOpenPct}% of open)** have their license intentionally left blank because the source does not specify a data license or upstream terms conflict.`,
    `- **Task-level bottlenecks:** **${zeroPerm.length} of ${t.primaryTaskCount} primary tasks** currently have zero open-permissive datasets, and **${scarceTasks.length} tasks** have 3 or fewer entries in total.`,
    `- **Recent release acceleration:** ${recentEra.total} of ${t.entries} entries (${recentSharePct}%) were released in ${recentEra.label}.`,
    `- **Platform concentration:** Canonical sources hosted on Hugging Face rose from **${earlyHfPct}%** (${earlyEra.label}) to **${recentHfPct}%** (${recentEra.label}), while persistent DOI repositories (Zenodo / OSF) account for **${doiTotal} entries (${doiPct}%)** across the entire catalog.`,
    `- **Origins, lineage, and papers:** **${o.classified} of ${t.entries} entries (${t.originClassifiedSharePct}%)** have a verified creation origin (**${o.overall.Original}** Original, **${o.overall.Translated}** Translated, **${o.overall.Derived}** Derived, **${o.overall.Synthetic}** Synthetic, **${o.overall.Template}** Template; **${o.unstated}** unstated or mixed). **${l.derivedEntries} entries** record direct in-catalog lineage (${l.edges} edges across ${l.distinctParents} upstream parents; ${l.rootParents} root parents), and **${t.paperBacked} entries (${t.paperBackedSharePct}%)** link to a distinct canonical paper.`,
    '',
    '## Catalog Growth',
    '',
    pictureBlock('catalog-growth', 'Catalog growth by release year and modality'),
    '',
    '## Access and License Readiness',
    '',
    pictureBlock('access-license-readiness', 'Access and license readiness across modalities'),
    '',
    '| Scope | Entries | Open · Permissive | Open · ShareAlike | Open · NC / Custom | Open · Unstated | Gated / Reg. | Paid |',
    '| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |',
    readinessRows,
    '',
    '## Primary Tasks and License Gaps',
    '',
    pictureBlock('task-license-gaps', 'Primary tasks by license readiness'),
    '',
    `### Primary Tasks Without Open-Permissive Datasets (${zeroPerm.length})`,
    '',
    '| Primary task | Entries | Open · ShareAlike | Open · NC / Custom | Open · Unstated | Gated / Reg. / Paid |',
    '| :--- | ---: | ---: | ---: | ---: | ---: |',
    zeroPermRows,
    '',
    '## Hosting Concentration and Archival Risk',
    '',
    pictureBlock('hosting-concentration', 'Hosting platform concentration by release era'),
    '',
    '| Era | Entries | Hugging Face | GitHub | ELRA / LDC | Zenodo / OSF (DOI) | Academic & Other |',
    '| :--- | ---: | ---: | ---: | ---: | ---: | ---: |',
    eraRows,
    '',
    '## Dataset Origins and Lineage',
    '',
    pictureBlock('dataset-origins', 'Dataset origins by modality and release era'),
    '',
    '| Scope | Entries | Original | Translated | Synthetic | Template | Derived | Unstated / Mixed |',
    '| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |',
    originRows,
    '',
    `### Most-Referenced Upstream Datasets (${l.derivedEntries} derived entries · ${l.edges} lineage edges)`,
    '',
    `${l.derivedEntries} catalog entries reference ${l.distinctParents} listed upstream datasets (${l.rootParents} root parents; ${l.multiParentEntries} multi-parent entries). External upstreams not listed in \`datasets.json\` remain documented in entry descriptions rather than \`derivativeOf\`.`,
    '',
    '| Upstream dataset | Direct derivatives |',
    '| :--- | ---: |',
    topParentRows,
    '',
    '## Metadata Completeness',
    '',
    'Note: `derivativeOf` and `paperUrl` are conditional provenance fields rather than missing metadata — an entry only populates them when it derives directly from another listed catalog dataset or has a canonical paper distinct from `sourceUrl`.',
    '',
    '| Field | Populated | Coverage | Blank | Notes |',
    '| :--- | ---: | ---: | ---: | :--- |',
    completenessRows,
    '',
    '## Methodology Notes',
    '',
    '- Every number and chart above is generated directly from `datasets.json` with zero external dependencies and no wall-clock timestamps.',
    '- Aggregate storage size (total GB/TB) and aggregate sample counts are deliberately omitted: entries report heterogeneous units, multilingual totals alongside Turkish subsets, and derived releases that overlap with upstream corpora (see [METHODOLOGY.md](../METHODOLOGY.md)).',
    '- Multi-task entries are counted once by their primary task in the task-gap chart so category and catalog totals reconcile exactly.',
    ''
  ].join('\n');
}

export function renderAnalysisArtifacts(data, rawJson) {
  const summary = computeSummary(data, rawJson);
  return {
    summary,
    files: {
      'analysis/summary.json': JSON.stringify(summary, null, 2) + '\n',
      'analysis/README.md': renderAnalysisMarkdown(summary),
      'assets/catalog-growth.svg': renderCatalogGrowthSvg(summary, 'light'),
      'assets/catalog-growth-dark.svg': renderCatalogGrowthSvg(summary, 'dark'),
      'assets/access-license-readiness.svg': renderAccessLicenseSvg(summary, 'light'),
      'assets/access-license-readiness-dark.svg': renderAccessLicenseSvg(summary, 'dark'),
      'assets/task-license-gaps.svg': renderTaskLicenseGapsSvg(summary, 'light'),
      'assets/task-license-gaps-dark.svg': renderTaskLicenseGapsSvg(summary, 'dark'),
      'assets/hosting-concentration.svg': renderHostingConcentrationSvg(summary, 'light'),
      'assets/hosting-concentration-dark.svg': renderHostingConcentrationSvg(summary, 'dark'),
      'assets/dataset-origins.svg': renderDatasetOriginsSvg(summary, 'light'),
      'assets/dataset-origins-dark.svg': renderDatasetOriginsSvg(summary, 'dark')
    }
  };
}
