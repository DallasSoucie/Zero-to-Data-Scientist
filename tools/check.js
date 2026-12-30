// Content check: node tools/check.js  — loads data/*.js in the order index.html does and validates the brief's minimums.
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const files = [...html.matchAll(/src="(data\/[^"]+)"/g)].map(m => m[1]);
const ctx = vm.createContext({ console, encodeURIComponent });
for (const f of files) vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
vm.runInContext('this.SPECS=SPECS;this.RM=RM;this.RES=RES;this.SRC=SRC;this.LANES=LANES;this.REQ=REQ;this.INFO=INFO;', ctx);
const { RM, SPECS, RES, SRC, LANES, REQ, INFO } = ctx;
const errs = [], ids = new Set();
const res = r => typeof r === 'string' ? RES[r] : r;
const checkNode = (n, where) => {
  if (ids.has(n.id)) errs.push(`duplicate id ${n.id}`); ids.add(n.id);
  if (n.st.length < 4) errs.push(`${where}/${n.id}: ${n.st.length} steps`);
  const nt = n.ch.filter(c => c[0] === 'T').length, np = n.ch.length - nt;
  if (n.ch.length < 6 || nt < 3 || np < 3) errs.push(`${where}/${n.id}: ${nt} tests + ${np} projects (want ≥3 each)`);
  n.ch.forEach(c => /^[TP]:/.test(c) || errs.push(`${n.id}: bad check ${c}`));
  if (n.r.length < 10) errs.push(`${where}/${n.id}: ${n.r.length} resources (want ≥10)`);
  const us = n.r.map(r => res(r)?.[1]); if (new Set(us).size !== us.length) errs.push(`${n.id}: duplicate resource URL`);
  n.r.forEach(r => { const x = res(r); if (!x || !/^https?:/.test(x[1]) || !['free', 'paid', 'freemium'].includes(x[2])) errs.push(`${n.id}: bad resource ${JSON.stringify(r)}`); });
};
const checkProj = (p, where) => {
  if (!(p[0] >= 1 && p[0] <= 5) || p.length !== 6) errs.push(`${where}: bad project ${p[1]}`);
  p[3].forEach(d => { const x = typeof d === 'string' ? SRC[d] : d; if (!x || !/^https?:/.test(x[1])) errs.push(`${where}/${p[1]}: bad source ${JSON.stringify(d)}`); });
};
let nodes = 0, projs = 0;
RM.phases.forEach(p => p.g.forEach(g => g.n.forEach(n => { checkNode(n, p.id); nodes++; })));
RM.ms.forEach(m => { if (m.p.length < 20 || m.p.length > 40) errs.push(`${m.id}: ${m.p.length} core projects`); m.p.forEach(p => { checkProj(p, m.id); projs++; }); });
const phaseIds = RM.phases.map(p => p.id), msIds = RM.ms.map(m => m.id);
SPECS.forEach(s => {
  (s.g || []).forEach(g => { if (!phaseIds.includes(g.ph)) errs.push(`${s.id}: bad phase ${g.ph}`); g.n.forEach(n => { checkNode(n, s.id); nodes++; }); });
  Object.entries(s.p || {}).forEach(([m, ps]) => { if (!msIds.includes(m)) errs.push(`${s.id}: bad milestone ${m}`); ps.forEach(p => { checkProj(p, s.id + '/' + m); projs++; }); });
  (s.rec || []).forEach(r => SPECS.some(x => x.id === r) || errs.push(`${s.id}: unknown rec ${r}`));
});
SPECS.forEach(s => (s.g || []).forEach(g => g.after && !ids.has(g.after) && errs.push(`${s.id}: unknown after ${g.after}`)));
// Flow layout: lanes cover every core node once; REQ names real nodes in the same or an earlier phase; no cycles.
const phaseOf = {}, coreIds = [];
RM.phases.forEach((p, i) => p.g.forEach(g => g.n.forEach(n => { phaseOf[n.id] = i; coreIds.push(n.id); })));
SPECS.forEach(s => (s.g || []).forEach(g => g.n.forEach(n => phaseOf[n.id] = phaseOrder(g.ph))));
function phaseOrder(ph) { return RM.phases.findIndex(p => p.id === ph); }
const laned = LANES.flatMap(l => l.ids);
coreIds.forEach(id => { if (!laned.includes(id)) errs.push(`no lane for ${id}`); if (!(id in REQ)) errs.push(`no REQ for core node ${id}`); });
laned.forEach(id => { if (!(id in phaseOf) || !coreIds.includes(id)) errs.push(`lane lists unknown/non-core ${id}`); });
if (new Set(laned).size !== laned.length) errs.push('a node is in two lanes');
Object.entries(REQ).forEach(([id, rs]) => {
  if (!(id in phaseOf)) errs.push(`REQ for unknown ${id}`);
  rs.forEach(r => { if (!(r in phaseOf)) errs.push(`${id} requires unknown ${r}`); else if (phaseOf[r] > phaseOf[id]) errs.push(`${id} requires later-phase ${r}`); });
});
const seen = {}, cyc = id => { if (seen[id] === 1) return errs.push(`cycle at ${id}`); if (seen[id]) return; seen[id] = 1; (REQ[id] || []).forEach(cyc); seen[id] = 2; };
Object.keys(REQ).forEach(cyc);
SPECS.forEach(s => ['what', 'jobs', 'where', 'fit'].forEach(k => INFO[s.id]?.[k] || errs.push(`INFO.${s.id}.${k} missing`)));
Object.keys(INFO).forEach(id => SPECS.some(s => s.id === id) || errs.push(`INFO for unknown track ${id}`));
console.log(`${files.length} files · ${RM.phases.length} phases · ${SPECS.length} tracks · ${nodes} nodes · ${projs} projects`);
RM.ms.forEach(m => console.log(`  ${m.id}: ${m.p.length} core + ${SPECS.reduce((a, s) => a + ((s.p || {})[m.id] || []).length, 0)} from tracks`));
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log('OK');
