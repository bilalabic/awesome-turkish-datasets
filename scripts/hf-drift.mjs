// SPDX-License-Identifier: Apache-2.0
// Compares catalog entries hosted on Hugging Face with the live Hugging Face API.
// Usage: node scripts/hf-drift.mjs [--json]
// Set HF_TOKEN to authenticate requests against the Hugging Face API.
// Exit code: 0 when every finding is in scripts/hf-drift.baseline.json, 2 otherwise.
import { readFileSync, appendFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const CONCURRENCY = 4;
const RETRIES = 2;
const TIMEOUT_MS = 20000;
const MIGRATION_STAMP = '2022-03-02';
const HF_TOKEN = (process.env.HF_TOKEN || '').trim();
const HF_SUBPATHS = new Set(['tree', 'resolve', 'blob', 'raw', 'viewer']);

const LICENCES = {
  'cc-by-4.0': 'CC BY 4.0', 'cc-by-sa-4.0': 'CC BY-SA 4.0', 'cc-by-nc-4.0': 'CC BY-NC 4.0',
  'cc-by-nc-sa-4.0': 'CC BY-NC-SA 4.0', 'cc-by-nd-4.0': 'CC BY-ND 4.0', 'cc-by-nc-nd-4.0': 'CC BY-NC-ND 4.0',
  'cc-by-3.0': 'CC BY 3.0', 'cc-by-sa-3.0': 'CC BY-SA 3.0', 'cc-by-nc-3.0': 'CC BY-NC 3.0',
  'cc-by-nc-sa-3.0': 'CC BY-NC-SA 3.0', 'cc-by-nc-nd-3.0': 'CC BY-NC-ND 3.0', 'cc-by-2.5': 'CC BY 2.5', 'cc-by-2.0': 'CC BY 2.0', 'cc-by-2.0-fr': 'CC BY 2.0 FR',
  'cc0-1.0': 'CC0 1.0', 'apache-2.0': 'Apache-2.0', 'mit': 'MIT',
  'mpl-2.0': 'MPL-2.0', 'gpl-3.0': 'GPL-3.0', 'lgpl-3.0': 'LGPL-3.0', 'bsd-3-clause': 'BSD-3-Clause',
  'odc-by': 'ODC Attribution', 'cdla-permissive-2.0': 'CDLA-Permissive-2.0', 'gemma': 'Gemma Terms of Use',
};
// Catalog access values that mean "behind a gate of some kind".
const GATED_ACCESS = new Set(['Gated', 'Application Required', 'Registration Required']);

const sleep = ms => new Promise(r => setTimeout(r, ms));

function hfId(url) {
  let u;
  try { u = new URL(url || ''); } catch { return null; }
  if (u.protocol !== 'https:' || u.hostname !== 'huggingface.co') return null;
  const parts = u.pathname.replace(/\/+$/, '').slice(1).split('/');
  if (parts[0] !== 'datasets' || parts.length < 3 || !parts[1] || !parts[2]) return null;
  if (HF_SUBPATHS.has(parts[2])) return null;
  if (parts.length > 3 && !HF_SUBPATHS.has(parts[3])) return null;
  return `${parts[1]}/${parts[2]}`;
}

async function fetchApi(id) {
  const url = `https://huggingface.co/api/datasets/${id}`;
  const headers = { 'user-agent': 'hf-drift-check' };
  if (HF_TOKEN) headers.authorization = `Bearer ${HF_TOKEN}`;
  let last = { status: 0, error: 'no attempt' };
  for (let attempt = 0; attempt <= RETRIES; attempt++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS), headers });
      if (res.status === 200) return { status: 200, data: await res.json() };
      await res.body?.cancel().catch(() => {});
      last = { status: res.status };
      if (res.status === 404 || res.status === 401 || res.status === 403) return last;
      if (attempt < RETRIES) {
        const retryAfter = Number(res.headers.get('retry-after'));
        const wait = res.status === 429 ? (retryAfter > 0 ? Math.min(retryAfter, 60) * 1000 : 5000 * 2 ** attempt) : 1000 * (attempt + 1);
        await sleep(wait);
      }
    } catch (e) {
      last = { status: 0, error: String(e?.cause?.code || e?.name || e).slice(0, 60) };
      if (attempt < RETRIES) await sleep(1000 * (attempt + 1));
    }
  }
  return last;
}

async function pool(items, n, fn) {
  let i = 0;
  await Promise.all(Array.from({ length: n }, async () => {
    while (i < items.length) await fn(items[i++]);
  }));
}

function cardLicence(d) {
  let v = d.cardData?.license;
  if (v == null || (Array.isArray(v) && v.length === 0)) {
    v = (d.tags || []).filter(t => t.startsWith('license:')).map(t => t.slice(8));
  }
  if (Array.isArray(v)) v = v.length === 1 ? v[0] : v.join(', ');
  return v ? String(v).trim() : '';
}

function check(entry, id, api, { downloadOnly = false } = {}) {
  const out = [];
  let blankLicenceCandidate = null;
  const add = (kind, catalog, hf) => out.push({ dataset: entry.dataset, kind, catalog: String(catalog ?? ''), hf: String(hf ?? '') });
  if (api.status !== 200) {
    if ([404, 401, 403].includes(api.status)) add('missing', id, `HTTP ${api.status}`);
    else add('error', id, `HTTP ${api.status || api.error}`);
    return { findings: out, blankLicenceCandidate };
  }
  const d = api.data;
  if (d.private || d.disabled) { add('missing', id, d.private ? 'private' : 'disabled'); return { findings: out, blankLicenceCandidate }; }
  if (d.id && d.id.toLowerCase() !== id.toLowerCase()) add('renamed', id, d.id);

  if (!downloadOnly) {
    const released = String(entry.released || '');
    const created = String(d.createdAt || '');
    if (released && created && !created.startsWith(MIGRATION_STAMP) && created.slice(0, released.length) < released) {
      add('date', released, created.slice(0, 10));
    }

    const catLic = String(entry.license || '').trim();
    const raw = cardLicence(d);
    const mapped = LICENCES[raw.toLowerCase()];
    if (catLic) {
      if (!mapped) add('licence-unmapped', catLic, raw || '(none)');
      else if (mapped !== catLic) add('licence', catLic, mapped);
    } else if (mapped) {
      blankLicenceCandidate = { dataset: entry.dataset, id, hf: mapped, raw };
    }
  }

  const hfGated = d.gated != null && d.gated !== false;
  const catGated = GATED_ACCESS.has(entry.access);
  if (hfGated !== catGated) add('gated', entry.access, hfGated ? `gated (${d.gated})` : 'open');
  return { findings: out, blankLicenceCandidate };
}

const esc = s => String(s).replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
function table(rows) {
  const head = '| Dataset | Kind | Catalog | Hugging Face |\n| --- | --- | --- | --- |\n';
  return head + rows.map(r => `| ${esc(r.dataset)} | ${r.kind} | ${esc(r.catalog)} | ${esc(r.hf)} |`).join('\n') + '\n';
}
function staleTable(rows) {
  const head = '| Dataset | Kind | Reason |\n| --- | --- | --- |\n';
  return head + rows.map(r => `| ${esc(r.dataset)} | ${esc(r.kind)} | ${esc(r.reason || '')} |`).join('\n') + '\n';
}
function candidateTable(rows) {
  const head = '| Dataset | Hugging Face | Card licence |\n| --- | --- | --- |\n';
  return head + rows.map(r => `| ${esc(r.dataset)} | ${esc(r.id)} | ${esc(r.hf)} |`).join('\n') + '\n';
}

const json = process.argv.includes('--json');
const catalog = JSON.parse(readFileSync(path.join(ROOT, 'datasets.json'), 'utf8'));
const baseline = JSON.parse(readFileSync(path.join(ROOT, 'scripts', 'hf-drift.baseline.json'), 'utf8'));
const accepted = new Set(baseline.map(b => `${b.dataset}\u0000${b.kind}`));

const targets = [];
for (const entry of catalog) {
  const sourceId = hfId(entry.sourceUrl);
  const downloadId = hfId(entry.downloadUrl);
  if (sourceId) targets.push({ entry, id: sourceId, downloadOnly: false });
  if (downloadId && (!sourceId || downloadId.toLowerCase() !== sourceId.toLowerCase())) {
    targets.push({ entry, id: downloadId, downloadOnly: true });
  }
}

const cache = new Map();
const apiFor = id => {
  const key = id.toLowerCase();
  if (!cache.has(key)) cache.set(key, fetchApi(id));
  return cache.get(key);
};
const findings = [];
const blankLicenceCandidates = [];
await pool(targets, CONCURRENCY, async ({ entry, id, downloadOnly }) => {
  const res = check(entry, id, await apiFor(id), { downloadOnly });
  findings.push(...res.findings);
  if (res.blankLicenceCandidate) blankLicenceCandidates.push(res.blankLicenceCandidate);
});
const order = new Map(catalog.map((e, i) => [e.dataset, i]));
findings.sort((a, b) => order.get(a.dataset) - order.get(b.dataset) || a.kind.localeCompare(b.kind) || a.catalog.localeCompare(b.catalog));
blankLicenceCandidates.sort((a, b) => order.get(a.dataset) - order.get(b.dataset));

const fresh = findings.filter(f => !accepted.has(`${f.dataset}\u0000${f.kind}`));
const foundKeys = new Set(findings.map(f => `${f.dataset}\u0000${f.kind}`));
const erroredDatasets = new Set(findings.filter(f => f.kind === 'error').map(f => f.dataset));
const staleBaseline = baseline.filter(b =>
  !foundKeys.has(`${b.dataset}\u0000${b.kind}`) && (b.kind === 'error' || !erroredDatasets.has(b.dataset)));
const counts = {};
for (const f of findings) counts[f.kind] = (counts[f.kind] || 0) + 1;
const downloadUrlTargets = targets.filter(t => t.downloadOnly).map(t => ({ dataset: t.entry.dataset, id: t.id }));

if (json) {
  console.log(JSON.stringify({
    checked: targets.length,
    downloadUrlTargets,
    counts,
    findings,
    new: fresh,
    staleBaseline,
    blankLicenceCandidates,
  }, null, 1));
} else {
  const scopeNote = downloadUrlTargets.length ? ` (${downloadUrlTargets.length} via downloadUrl)` : '';
  let md = `Checked ${targets.length} Hugging Face entries${scopeNote}: ${findings.length} findings, ${findings.length - fresh.length} in the baseline, ${fresh.length} new.\n\n`;
  md += `Findings by kind: ${Object.entries(counts).map(([k, v]) => `${k} ${v}`).join(', ') || 'none'}\n\n`;
  md += fresh.length ? `### New findings\n\n${table(fresh)}` : 'No new findings.\n';
  if (staleBaseline.length) {
    md += `\n### Stale baseline entries\n\n${staleTable(staleBaseline)}`;
  }
  if (blankLicenceCandidates.length) {
    md += `\n### Informational: blank-licence entries with HF card licence\n\n${candidateTable(blankLicenceCandidates)}`;
  }
  console.log(md);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, md);
}
process.exit(fresh.length ? 2 : 0);
