/* Renders the roadmap from the data/*.js globals: RES, SRC, RM, SPECS. */
(() => {
'use strict';
const KEY = 'ds-roadmap-v1';
const S = Object.assign({ done: {}, steps: {}, proj: {}, spec: null }, JSON.parse(localStorage.getItem(KEY) || '{}'));
if (!S.spec) S.spec = SPECS.filter(s => s.on).map(s => s.id);
const save = () => localStorage.setItem(KEY, JSON.stringify(S));

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const LV = ['', 'Easy', 'Medium', 'Hard', 'Portfolio', 'Capstone'];
const IND = { gov: 'Government', health: 'Health care', crime: 'Crime & policing', forest: 'Forestry', mining: 'Mining', eng: 'Engineering', env: 'Environmental', fin: 'Finance', energy: 'Energy', transport: 'Transportation', ag: 'Agriculture & food', retail: 'Retail & business', tech: 'Tech', edu: 'Education', housing: 'Housing & real estate', util: 'Utilities', social: 'Social services', sport: 'Sport & recreation' };
const REG = { BC: 'British Columbia', AB: 'Alberta', CA: 'Canada', PG: 'Prince George', VAN: 'Vancouver', VIC: 'Victoria', EDM: 'Edmonton', CGY: 'Calgary', GL: 'Global' };
const TYPES = [
  ['core', 'Standard (always included)', 'Standard across every data science job, so these are already in the core path and cannot be turned off.'],
  ['spec', 'Specialties', 'Each one adds topics to the phases where they belong and projects to the checkpoints.'],
  ['ind', 'Industry focus', 'Domain knowledge and industry projects. Pick the industries you want to work in.'],
  ['tool', 'Tool tracks', 'Software that job postings ask for. ETL/ELT and Power BI are on by default because so many BC and Alberta postings ask for them.']
];

const specOn = s => s.type === 'core' || S.spec.includes(s.id);
const active = () => SPECS.filter(specOn);
const res = r => typeof r === 'string' ? (RES[r] || console.warn('missing resource', r) || [r, '#', 'free']) : r;
const src = d => typeof d === 'string' ? (SRC[d] || console.warn('missing source', d) || [d, '#']) : d;

// Build the node index once; specialty nodes remember their specialty.
const NODES = {};
RM.phases.forEach(p => p.g.forEach(g => g.n.forEach(n => NODES[n.id] = { n, ph: p })));
SPECS.forEach(s => (s.g || []).forEach(g => g.n.forEach(n => NODES[n.id] = { n, ph: RM.phases.find(p => p.id === g.ph), spec: s })));

function groupsFor(ph) {
  const gs = ph.g.map(g => ({ ...g }));
  active().forEach(s => (s.g || []).filter(g => g.ph === ph.id).forEach(g => {
    const at = g.after ? gs.findIndex(x => x.n.some(n => n.id === g.after)) : -1;
    const item = { ...g, spec: s };
    if (at >= 0) gs.splice(at + 1, 0, item); else gs.push(item);
  }));
  return gs;
}
function projectsFor(m) {
  const out = m.p.map(p => ({ p, pid: m.id + ':' + p[1] }));
  active().forEach(s => ((s.p || {})[m.id] || []).forEach(p => out.push({ p, spec: s, pid: m.id + ':' + s.id + ':' + p[1] })));
  return out;
}
const pct = (a, b) => b ? Math.round(100 * a / b) : 0;

function render() {
  let all = 0, doneAll = 0, html = '';
  RM.phases.forEach((ph, i) => {
    const gs = groupsFor(ph);
    const ids = gs.flatMap(g => g.n.map(n => n.id));
    const d = ids.filter(id => S.done[id]).length;
    all += ids.length; doneAll += d;
    html += `<section class="phase" id="${ph.id}"><div class="phase-head"><div class="ph-box"><span class="ph-num">Phase ${i}</span><h2>${esc(ph.t)}</h2><p>${esc(ph.d)}</p><div class="ph-meta"><span>⏱ ${esc(ph.est)}</span><div class="bar"><span style="width:${pct(d, ids.length)}%"></span></div><span>${d}/${ids.length}</span></div></div></div>`;
    gs.forEach((g, j) => {
      const c = g.spec ? ` style="--c:${g.spec.c}"` : '';
      html += `<div class="grp ${j % 2 ? 'r' : 'l'}${g.spec ? ' spec' : ''}"${c}><div class="g-side">` +
        g.n.map(n => `<button class="node${S.done[n.id] ? ' done' : ''}${g.spec ? ' spec' : ''}" data-node="${n.id}"><span class="tick"></span><span class="nt">${esc(n.t)}</span>${n.w ? `<span class="np">${esc(n.w)}</span>` : ''}</button>`).join('') +
        `</div><div class="g-spine"><div class="g-box">${esc(g.t)}${g.spec ? `<small>${esc(g.spec.t)}</small>` : ''}</div></div></div>`;
    });
    html += '</section>';
    RM.ms.filter(m => m.after === ph.id).forEach(m => {
      const ps = projectsFor(m), pd = ps.filter(x => S.proj[x.pid]).length;
      html += `<section class="ms" id="${m.id}"><button class="ms-box" data-ms="${m.id}"><b>🏁 ${esc(m.t)}</b><span>${esc(m.sub)} · ${ps.length} projects · ${pd} done</span></button></section>`;
    });
  });
  $('#roadmap').innerHTML = html;
  $('#ov-text').textContent = pct(doneAll, all) + '% · ' + doneAll + '/' + all;
  $('#ov-bar').style.width = pct(doneAll, all) + '%';
}

function renderPicker() {
  $('#pick-body').innerHTML = TYPES.map(([type, title, blurb]) => `<div class="pick-sec"><h3>${title}</h3><p class="muted">${blurb}</p><div class="chips">` +
    SPECS.filter(s => s.type === type).map(s => `<label class="chip" style="--c:${s.c}" title="${esc(s.d)}"><input type="checkbox" value="${s.id}" ${specOn(s) ? 'checked' : ''} ${type === 'core' ? 'disabled' : ''}><span class="dot"></span>${esc(s.t)}</label>`).join('') +
    '</div></div>').join('') + '<div class="rec" id="rec"></div>';
  updateRec();
}
function updateRec() {
  const recs = new Set();
  active().forEach(s => (s.rec || []).forEach(r => !S.spec.includes(r) && recs.add(r)));
  const names = [...recs].map(id => SPECS.find(s => s.id === id)).filter(Boolean);
  $('#rec').innerHTML = names.length ? '💡 Your picks pair well with: ' + names.map(s => `<b>${esc(s.t)}</b>`).join(', ') : '';
  const n = active().filter(s => s.type !== 'core').length;
  $('#pick-count').textContent = n + ' selected';
}
$('#pick-body').addEventListener('change', e => {
  const v = e.target.value;
  S.spec = e.target.checked ? [...new Set([...S.spec, v])] : S.spec.filter(x => x !== v);
  save(); updateRec(); render();
});

// ---------- dialog ----------
const dlg = $('#dlg');
function open(title, body) {
  $('#dlg-title').textContent = title;
  $('#dlg-body').innerHTML = body;
  if (!dlg.open) dlg.showModal();
  dlg.scrollTop = 0;
}
function resList(rs) {
  return '<ul class="res">' + rs.map(res).map(([t, u, c]) => `<li><span class="cost ${c}">${c}</span><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join('') + '</ul>';
}
function showNode(id) {
  const x = NODES[id]; if (!x) return;
  const n = x.n;
  const tags = [`<span class="tag">${esc(x.ph.t)}</span>`, n.w ? `<span class="tag">⏱ ${esc(n.w)}</span>` : '', x.spec ? `<span class="tag c" style="--c:${x.spec.c}">${esc(x.spec.t)}</span>` : ''].join('');
  open(n.t, `<div class="tags">${tags}</div><p>${esc(n.s)}</p>
    <h3>Steps to learn it</h3><ol class="steps">${n.st.map((s, i) => `<li><label><input type="checkbox" data-step="${id}|${i}" ${S.steps[id + '|' + i] ? 'checked' : ''}><span>${esc(s)}</span></label></li>`).join('')}</ol>
    <h3>Prove it: tests &amp; projects</h3><ul class="checks">${n.ch.map(c => `<li><span class="kind ${c[0]}">${c[0] === 'T' ? 'TEST' : 'PROJECT'}</span><span>${esc(c.slice(2))}</span></li>`).join('')}</ul>
    <h3>Resources</h3>${resList(n.r)}
    <button class="done-btn${S.done[id] ? ' is-done' : ''}" data-done="${id}">${S.done[id] ? '✓ Completed (click to undo)' : 'Mark node complete'}</button>`);
  history.replaceState(null, '', '#n/' + id);
}
function showMs(id, f = {}) {
  const m = RM.ms.find(x => x.id === id); if (!m) return;
  const ps = projectsFor(m);
  const opt = (name, map, keys) => `<select data-f="${name}"><option value="">All ${name}</option>${[...new Set(keys)].sort().map(k => `<option value="${k}" ${f[name] == k ? 'selected' : ''}>${esc(map[k] || k)}</option>`).join('')}</select>`;
  const vis = ps.filter(({ p, spec }) => (!f.level || p[0] == f.level) && (!f.industry || p[4] === f.industry) && (!f.region || p[5] === f.region) && (!f.from || (f.from === 'core' ? !spec : spec && spec.id === f.from)));
  const specMap = Object.fromEntries(active().map(s => [s.id, s.t])); specMap.core = 'Core';
  open('🏁 ' + m.t, `<p>${esc(m.d)}</p><p class="muted">Do at least 3: one Easy, one Medium, and one Hard or Portfolio. Projects from your specialties have a coloured edge.</p>
    <div class="filters">${opt('level', LV, ps.map(x => x.p[0]))}${opt('industry', IND, ps.map(x => x.p[4]))}${opt('region', REG, ps.map(x => x.p[5]))}${opt('from', specMap, ps.map(x => x.spec ? x.spec.id : 'core'))}<span class="muted">${vis.length} shown</span></div>
    ${vis.sort((a, b) => a.p[0] - b.p[0]).map(({ p, spec, pid }) => `<div class="proj${spec ? ' spec' : ''}${S.proj[pid] ? ' is-done' : ''}"${spec ? ` style="--c:${spec.c}"` : ''}>
      <div class="proj-h"><label><input type="checkbox" data-proj="${esc(pid)}" ${S.proj[pid] ? 'checked' : ''}>${esc(p[1])}</label><span class="lv lv${p[0]}">${LV[p[0]]}</span></div>
      <div class="tags"><span class="tag">${esc(IND[p[4]] || p[4])}</span><span class="tag">📍 ${esc(REG[p[5]] || p[5])}</span>${spec ? `<span class="tag c" style="--c:${spec.c}">${esc(spec.t)}</span>` : ''}</div>
      <p>${esc(p[2])}</p><div class="data">📂 Data: ${p[3].map(src).map(([t, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`).join(' · ')}</div></div>`).join('')}`);
  dlg.dataset.ms = id;
  history.replaceState(null, '', '#m/' + id);
}
$('#roadmap').addEventListener('click', e => {
  const n = e.target.closest('[data-node]'), m = e.target.closest('[data-ms]');
  if (n) showNode(n.dataset.node); else if (m) showMs(m.dataset.ms);
});
$('#dlg-body').addEventListener('change', e => {
  const t = e.target;
  if (t.dataset.step) { S.steps[t.dataset.step] = t.checked || undefined; save(); }
  if (t.dataset.proj) { S.proj[t.dataset.proj] = t.checked || undefined; t.closest('.proj').classList.toggle('is-done', t.checked); save(); render(); }
  if (t.dataset.f) {
    const f = Object.fromEntries([...dlg.querySelectorAll('[data-f]')].map(s => [s.dataset.f, s.value]));
    showMs(dlg.dataset.ms, f);
  }
});
$('#dlg-body').addEventListener('click', e => {
  const b = e.target.closest('[data-done]'); if (!b) return;
  const id = b.dataset.done; S.done[id] = !S.done[id] || undefined; save(); render(); showNode(id);
});
$('#dlg-x').onclick = () => dlg.close();
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
dlg.addEventListener('close', () => { delete dlg.dataset.ms; if (/^#[nm]\//.test(location.hash)) history.replaceState(null, '', location.pathname); });

// ---------- sources page ----------
function renderSources() {
  const by = {};
  Object.values(SRC).forEach(([t, u, r]) => (by[r || 'GL'] ||= []).push([t, u]));
  $('#src-body').innerHTML = Object.keys(REG).filter(r => by[r]).map(r => `<div class="src-grp"><h3>${REG[r]}</h3><ul>${by[r].sort().map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join('')}</ul></div>`).join('');
}

// ---------- progress backup ----------
$('#exp').onclick = () => {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' }));
  a.download = 'ds-roadmap-progress.json'; a.click();
};
$('#imp').onchange = async e => {
  try {
    const d = JSON.parse(await e.target.files[0].text());
    if (typeof d !== 'object' || !d.done) throw new Error('not a progress file');
    Object.assign(S, d); save(); renderPicker(); render();
    alert('Progress imported.');
  } catch (err) { alert('Could not import: ' + err.message); }
};
$('#rst').onclick = () => { if (confirm('Erase all progress and specialty choices in this browser? Export first if you want a backup.')) { localStorage.removeItem(KEY); location.reload(); } };

// ---------- self-check: content minimums from the brief ----------
Object.entries(NODES).forEach(([id, { n }]) => {
  console.assert(n.st.length >= 4, id, 'needs ≥4 steps');
  console.assert(n.ch.length >= 3 && n.ch.length <= 5, id, 'needs 3–5 checks');
  console.assert(n.r.length >= 5, id, 'needs ≥5 resources');
  n.ch.forEach(c => console.assert(/^[TP]:/.test(c), id, 'bad check', c));
});
RM.ms.forEach(m => console.assert(m.p.length >= 20 && m.p.length <= 40, m.id, 'core projects should be 20–40, has', m.p.length));
SPECS.forEach(s => (s.g || []).forEach(g => console.assert(RM.phases.some(p => p.id === g.ph), s.id, 'bad phase', g.ph)));

renderPicker(); render(); renderSources();
const h = location.hash.match(/^#([nm])\/(.+)$/);
if (h) (h[1] === 'n' ? showNode : showMs)(decodeURIComponent(h[2]));
})();
