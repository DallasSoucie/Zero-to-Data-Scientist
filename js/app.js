/* Renders the roadmap from the data/*.js globals: RES, SRC, RM, SPECS, LANES, REQ. */
(() => {
'use strict';
const KEY = 'ds-roadmap-v1';
const S = Object.assign({ done: {}, steps: {}, proj: {}, spec: null, view: 'list' }, JSON.parse(localStorage.getItem(KEY) || '{}'));
if (!S.spec) S.spec = SPECS.filter(s => s.on).map(s => s.id);
const save = () => localStorage.setItem(KEY, JSON.stringify(S));

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const LV = ['', 'Easy', 'Medium', 'Hard', 'Portfolio', 'Capstone'];
const IND = { gov: 'Government', health: 'Health care', crime: 'Crime & policing', forest: 'Forestry', mining: 'Mining', eng: 'Engineering', env: 'Environmental', fin: 'Finance', energy: 'Energy', transport: 'Transportation', ag: 'Agriculture & food', retail: 'Retail & business', tech: 'Tech', edu: 'Education', housing: 'Housing & real estate', util: 'Utilities', social: 'Social services', sport: 'Sport & recreation' };
const REG = { BC: 'British Columbia', AB: 'Alberta', CA: 'Canada', PG: 'Prince George', VAN: 'Vancouver', VIC: 'Victoria', EDM: 'Edmonton', CGY: 'Calgary', GL: 'Global' };
const TYPES = [
  ['core', 'Standard (always included)', 'Standard across every data science job, so these are already in the core path and cannot be turned off.'],
  ['spec', 'Specialties', 'Each one adds a column of topics, linked to the core topics they build on, and projects to the checkpoints.'],
  ['ind', 'Industry focus', 'Domain knowledge and industry projects. Pick the industries you want to work in.'],
  ['tool', 'Tool tracks', 'Software that job postings ask for. ETL/ELT and Power BI are on by default because so many BC and Alberta postings ask for them.']
];

const specOn = s => s.type === 'core' || S.spec.includes(s.id);
const active = () => SPECS.filter(specOn);
const res = r => typeof r === 'string' ? (RES[r] || console.warn('missing resource', r) || [r, '#', 'free']) : r;
const src = d => typeof d === 'string' ? (SRC[d] || console.warn('missing source', d) || [d, '#']) : d;
const pct = (a, b) => b ? Math.round(100 * a / b) : 0;

// Node index; specialty nodes remember their specialty. Without a REQ entry a specialty node builds on the previous node in its group.
const NODES = {}, PREV = {};
RM.phases.forEach(p => p.g.forEach(g => g.n.forEach(n => NODES[n.id] = { n, ph: p })));
SPECS.forEach(s => (s.g || []).forEach(g => g.n.forEach((n, i) => {
  NODES[n.id] = { n, ph: RM.phases.find(p => p.id === g.ph), spec: s };
  if (i) PREV[n.id] = g.n[i - 1].id;
})));
const LANE_OF = {};
LANES.forEach(l => l.ids.forEach(id => LANE_OF[id] = l.id));

function groupsFor(ph) {
  const gs = ph.g.map(g => ({ ...g }));
  active().forEach(s => (s.g || []).filter(g => g.ph === ph.id).forEach(g => {
    const at = g.after ? gs.findIndex(x => x.n.some(n => n.id === g.after)) : -1;
    const item = { ...g, spec: s };
    if (at >= 0) gs.splice(at + 1, 0, item); else gs.push(item);
  }));
  return gs;
}
const phaseNodes = ph => groupsFor(ph).flatMap(g => g.n);
const onIds = () => new Set(RM.phases.flatMap(p => phaseNodes(p).map(n => n.id)));
const reqsOf = (id, on) => (REQ[id] ?? (PREV[id] ? [PREV[id]] : [])).filter(r => on.has(r));
function projectsFor(m) {
  const out = m.p.map(p => ({ p, pid: m.id + ':' + p[1] }));
  active().forEach(s => ((s.p || {})[m.id] || []).forEach(p => out.push({ p, spec: s, pid: m.id + ':' + s.id + ':' + p[1] })));
  return out;
}
const nodeBtn = (n, spec, extra = '', style = '') => `<button class="node${S.done[n.id] ? ' done' : ''}${spec ? ' spec' : ''}${extra}" data-node="${n.id}"${style || (spec ? ` style="--c:${spec.c}"` : '')}><span class="tick"></span><span class="nt">${esc(n.t)}</span>${n.w ? `<span class="np">${esc(n.w)}</span>` : ''}</button>`;
const msBox = m => { const ps = projectsFor(m), pd = ps.filter(x => S.proj[x.pid]).length; return `<button class="ms-box" data-ms="${m.id}"><b>🏁 ${esc(m.t)}</b><span>${esc(m.sub)} · ${ps.length} projects · ${pd} done</span></button>`; };
const phaseStats = ph => { const ids = phaseNodes(ph).map(n => n.id); return [ids.filter(id => S.done[id]).length, ids.length]; };

function render() {
  const ids = [...onIds()], d = ids.filter(id => S.done[id]).length;
  $('#ov-text').textContent = pct(d, ids.length) + '% · ' + d + '/' + ids.length;
  $('#ov-bar').style.width = pct(d, ids.length) + '%';
  document.querySelectorAll('[data-view]').forEach(b => b.setAttribute('aria-pressed', b.dataset.view === S.view));
  (S.view === 'list' ? renderList : renderFlow)();
  applyZoom();
}

// ---------- list view: one spine, groups branching left and right ----------
function renderList() {
  let html = '<div class="roadmap">';
  RM.phases.forEach((ph, i) => {
    const [d, t] = phaseStats(ph);
    html += `<section class="phase" id="${ph.id}"><div class="phase-head"><div class="ph-box"><span class="ph-num">Phase ${i}</span><h2>${esc(ph.t)}</h2><p>${esc(ph.d)}</p><div class="ph-meta"><span>⏱ ${esc(ph.est)}</span><div class="bar"><span style="width:${pct(d, t)}%"></span></div><span>${d}/${t}</span></div></div></div>`;
    groupsFor(ph).forEach((g, j) => {
      html += `<div class="grp ${j % 2 ? 'r' : 'l'}${g.spec ? ' spec' : ''}"${g.spec ? ` style="--c:${g.spec.c}"` : ''}><div class="g-side">${g.n.map(n => nodeBtn(n, g.spec)).join('')}</div><div class="g-spine"><div class="g-box">${esc(g.t)}${g.spec ? `<small>${esc(g.spec.t)}</small>` : ''}</div></div></div>`;
    });
    html += '</section>';
    RM.ms.filter(m => m.after === ph.id).forEach(m => html += `<section class="ms" id="${m.id}">${msBox(m)}</section>`);
  });
  $('#roadmap').innerHTML = html + '</div>';
}

// ---------- flow view: lanes as columns, rows from prerequisites ----------
const MAX_W = 2; // widest a lane may get; extra parallel topics drop to the next free row
function flowModel() {
  const on = onIds();
  const lanes = LANES.map(l => ({ id: l.id, t: l.t }));
  active().filter(s => (s.g || []).length).forEach(s => lanes.push({ id: s.id, t: s.t, c: s.c }));
  const laneOf = id => LANE_OF[id] || NODES[id].spec.id;
  const row = {}, occ = {}, bands = [];
  let r = 0;
  RM.phases.forEach((ph, pi) => {
    bands.push({ ph, pi, row: r++ });
    const start = r, nodes = phaseNodes(ph);
    const place = id => {
      if (row[id] !== undefined) return row[id];
      let at = Math.max(start, ...reqsOf(id, on).map(q => place(q) + 1));
      const lane = laneOf(id);
      while (((occ[lane] ||= {})[at] ||= []).length >= MAX_W) at++;
      occ[lane][at].push(id);
      return row[id] = at;
    };
    nodes.forEach(n => place(n.id));
    r = Math.max(start, ...nodes.map(n => row[n.id] + 1));
    RM.ms.filter(m => m.after === ph.id).forEach(m => bands.push({ m, row: r++ }));
  });
  let col = 1;
  lanes.forEach(l => {
    l.w = Math.max(1, ...Object.values(occ[l.id] || {}).map(a => a.length));
    l.col = col; col += l.w;
  });
  const cell = {};
  lanes.forEach(l => Object.entries(occ[l.id] || {}).forEach(([rw, ids]) => ids.forEach((id, k) => cell[id] = [+rw, l.col + k])));
  const edges = [...on].flatMap(id => reqsOf(id, on).map(q => [q, id]));
  return { lanes, bands, cell, edges, rows: r, cols: col - 1, on };
}

function renderFlow() {
  const M = flowModel();
  const R = x => x + 2; // row 1 holds the lane headers
  let h = `<div class="flow-wrap"><div class="flow" style="grid-template-columns:repeat(${M.cols},var(--colw))">`;
  M.lanes.forEach(l => {
    const c = l.c ? ` style="--c:${l.c};grid-column:${l.col}/span ${l.w}"` : ` style="grid-column:${l.col}/span ${l.w}"`;
    h += `<div class="lane-h"${c}>${esc(l.t)}</div><div class="lane-bg"${c.replace('"', `"grid-row:2/${R(M.rows)};`)}></div>`;
  });
  M.bands.forEach(b => {
    if (b.ph) {
      const [d, t] = phaseStats(b.ph);
      h += `<section class="f-band f-phase" id="${b.ph.id}" style="grid-row:${R(b.row)}"><div class="stick"><span class="ph-num">Phase ${b.pi}</span><b>${esc(b.ph.t)}</b><span class="muted-i">⏱ ${esc(b.ph.est)} · ${d}/${t} done</span></div></section>`;
    } else h += `<section class="f-band f-ms" id="${b.m.id}" style="grid-row:${R(b.row)}"><div class="stick">${msBox(b.m)}</div></section>`;
  });
  Object.entries(M.cell).forEach(([id, [rw, c]]) => {
    const x = NODES[id], ready = !S.done[id] && reqsOf(id, M.on).every(q => S.done[q]);
    h += nodeBtn(x.n, x.spec, ' f-node' + (ready ? ' ready' : ''), ` style="grid-row:${R(rw)};grid-column:${c}${x.spec ? ';--c:' + x.spec.c : ''}"`);
  });
  $('#roadmap').innerHTML = h + '<svg class="edges" aria-hidden="true"></svg></div></div>';
  applyZoom();
  drawEdges(M.edges);
}

let lastEdges = [];
function drawEdges(edges) {
  lastEdges = edges;
  const flow = $('.flow'); if (!flow) return;
  const svg = flow.querySelector('.edges');
  svg.setAttribute('width', flow.scrollWidth); svg.setAttribute('height', flow.scrollHeight);
  const box = id => flow.querySelector(`[data-node="${id}"]`);
  svg.innerHTML = edges.map(([a, b]) => {
    const A = box(a), B = box(b); if (!A || !B) return '';
    const x1 = A.offsetLeft + A.offsetWidth / 2, y1 = A.offsetTop + A.offsetHeight, x2 = B.offsetLeft + B.offsetWidth / 2, y2 = B.offsetTop;
    const dy = Math.max(18, Math.min(80, (y2 - y1) / 2));
    return `<path data-a="${a}" data-b="${b}" class="${S.done[a] ? 'done' : ''}" d="M${x1},${y1} C${x1},${y1 + dy} ${x2},${y2 - dy} ${x2},${y2}"/>`;
  }).join('');
}
new ResizeObserver(() => S.view === 'flow' && drawEdges(lastEdges)).observe($('#roadmap'));

// Hover or focus a node to trace what it builds on and what it leads to.
function trace(id) {
  const flow = $('.flow'); if (!flow) return;
  flow.classList.toggle('focus', !!id);
  flow.querySelectorAll('.rel,.hl').forEach(e => e.classList.remove('rel', 'hl'));
  if (!id) return;
  flow.querySelectorAll(`path[data-a="${id}"],path[data-b="${id}"]`).forEach(p => {
    p.classList.add('hl');
    [p.dataset.a, p.dataset.b].forEach(n => flow.querySelector(`[data-node="${n}"]`)?.classList.add('rel'));
  });
  flow.querySelector(`[data-node="${id}"]`)?.classList.add('rel');
}
['mouseover', 'focusin'].forEach(ev => $('#roadmap').addEventListener(ev, e => { const n = e.target.closest('.f-node'); if (n) trace(n.dataset.node); }));
['mouseout', 'focusout'].forEach(ev => $('#roadmap').addEventListener(ev, e => { if (e.target.closest('.f-node') && !e.relatedTarget?.closest?.('.f-node')) trace(null); }));

// Drag to pan the flow. A press that moves more than a few pixels is a drag, and the click it ends with is swallowed.
let pan = null, dragged = false;
$('#roadmap').addEventListener('pointerdown', e => {
  const w = e.target.closest('.flow-wrap');
  if (!w || e.button !== 0 || e.pointerType === 'touch') return; // touch already scrolls natively
  pan = { w, x: e.clientX, y: e.clientY, l: w.scrollLeft, t: w.scrollTop, id: e.pointerId };
  dragged = false;
});
window.addEventListener('pointermove', e => {
  if (!pan) return;
  const dx = e.clientX - pan.x, dy = e.clientY - pan.y;
  if (!dragged && Math.hypot(dx, dy) < 5) return;
  if (!dragged) { dragged = true; pan.w.classList.add('panning'); pan.w.setPointerCapture?.(pan.id); }
  pan.w.scrollLeft = pan.l - dx; pan.w.scrollTop = pan.t - dy;
});
window.addEventListener('pointerup', () => { if (pan) pan.w.classList.remove('panning'); pan = null; });
$('#roadmap').addEventListener('click', e => { if (dragged) { e.stopPropagation(); e.preventDefault(); dragged = false; } }, true);

document.querySelectorAll('[data-view]').forEach(b => b.onclick = () => { S.view = b.dataset.view; save(); render(); });

// Zoom the flow (CSS zoom keeps offsetLeft/Top in the flow's own coordinates, so edges need no redraw).
S.zoom ||= 1;
function applyZoom() {
  const f = $('.flow'); if (f) f.style.zoom = S.zoom;
  $('#zoom-val').textContent = Math.round(S.zoom * 100) + '%';
  $('.zoom').hidden = S.view !== 'flow';
}
document.querySelectorAll('[data-zoom]').forEach(b => b.onclick = () => {
  const z = b.dataset.zoom, f = $('.flow');
  S.zoom = z === 'fit' ? Math.min(1, ($('.flow-wrap').clientWidth - 4) / (f.scrollWidth)) : Math.min(1.5, Math.max(0.25, S.zoom + +z));
  save(); applyZoom();
});

function renderPicker() {
  $('#pick-body').innerHTML = TYPES.map(([type, title, blurb]) => `<div class="pick-sec"><h3>${title}</h3><p class="muted">${blurb}</p><div class="chips">` +
    SPECS.filter(s => s.type === type).map(s => `<span class="chip-g"><label class="chip" style="--c:${s.c}" title="${esc(s.d)}"><input type="checkbox" value="${s.id}" ${specOn(s) ? 'checked' : ''} ${type === 'core' ? 'disabled' : ''}><span class="dot"></span>${esc(s.t)}</label><button class="info" data-info="${s.id}" aria-label="About ${esc(s.t)}" title="What is this?">ⓘ</button></span>`).join('') +
    '</div></div>').join('') + '<div class="rec" id="rec"></div>';
  updateRec();
}
function updateRec() {
  const recs = new Set();
  active().forEach(s => (s.rec || []).forEach(r => !S.spec.includes(r) && recs.add(r)));
  const names = [...recs].map(id => SPECS.find(s => s.id === id)).filter(Boolean);
  $('#rec').innerHTML = names.length ? '💡 Your picks pair well with: ' + names.map(s => `<b>${esc(s.t)}</b>`).join(', ') : '';
  $('#pick-count').textContent = active().filter(s => s.type !== 'core').length + ' selected';
}
$('#pick-body').addEventListener('change', e => {
  const v = e.target.value;
  S.spec = e.target.checked ? [...new Set([...S.spec, v])] : S.spec.filter(x => x !== v);
  save(); updateRec(); render();
});

// ---------- specialty explanations ----------
const TYPE_NAME = Object.fromEntries(TYPES.map(([k, t]) => [k, t.replace(/ \(.*/, '')]));
function showSpec(id) {
  const s = SPECS.find(x => x.id === id), i = INFO[id]; if (!s || !i) return;
  const nodes = (s.g || []).flatMap(g => g.n.map(n => ({ n, ph: RM.phases.find(p => p.id === g.ph) })));
  const projs = Object.entries(s.p || {}).map(([m, ps]) => `${esc(RM.ms.find(x => x.id === m).t.replace(/:.*/, ''))}: ${ps.length}`);
  const recs = (s.rec || []).map(r => SPECS.find(x => x.id === r)).filter(Boolean);
  open(s.t, `<div class="tags"><span class="tag c" style="--c:${s.c}">${TYPE_NAME[s.type]}</span>${s.type === 'core' ? '<span class="tag">Always included</span>' : specOn(s) ? '<span class="tag">✓ In your roadmap</span>' : ''}</div>
    <p>${esc(i.what)}</p>
    <dl class="info-dl"><dt>Typical jobs</dt><dd>${esc(i.jobs)}</dd><dt>Who hires (BC/AB)</dt><dd>${esc(i.where)}</dd><dt>Good fit if</dt><dd>${esc(i.fit)}</dd></dl>
    ${nodes.length ? `<h3>What it adds to your roadmap</h3><p class="muted">${nodes.length} topics and ${Object.values(s.p || {}).flat().length} projects (${projs.join(' · ')}).</p><div class="deps"><div>${nodes.map(({ n, ph }) => `<button class="link-chip" data-goto="${n.id}" title="${esc(ph.t)}">${esc(n.t)}</button>`).join('')}</div></div>` : ''}
    ${recs.length ? `<h3>Pairs well with</h3><div class="deps"><div>${recs.map(r => `<button class="link-chip" data-info="${r.id}">${esc(r.t)}</button>`).join('')}</div></div>` : ''}
    ${s.type === 'core' ? '' : `<button class="done-btn${specOn(s) ? ' is-done' : ''}" data-toggle-spec="${s.id}">${specOn(s) ? 'Remove from my roadmap' : 'Add to my roadmap'}</button>`}`);
}
function renderGuide() {
  $('#guide-body').innerHTML = TYPES.map(([type, title]) => `<h3>${title}</h3><div class="guide-grid">` + SPECS.filter(s => s.type === type).map(s => {
    const i = INFO[s.id] || {};
    return `<article class="guide-card" style="--c:${s.c}"><h4><span class="dot"></span>${esc(s.t)}</h4><p>${esc(i.what || s.d)}</p><p class="muted"><b>Jobs:</b> ${esc(i.jobs || '')}</p><button class="info-more" data-info="${s.id}">Details${s.g ? ', topics & projects' : ''} →</button></article>`;
  }).join('') + '</div>').join('');
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-info]'); if (b) { e.preventDefault(); return showSpec(b.dataset.info); }
  const t = e.target.closest('[data-toggle-spec]'); if (!t) return;
  const id = t.dataset.toggleSpec;
  S.spec = S.spec.includes(id) ? S.spec.filter(x => x !== id) : [...S.spec, id];
  save(); renderPicker(); render(); showSpec(id);
});

// ---------- dialog ----------
const dlg = $('#dlg');
function open(title, body) {
  $('#dlg-title').textContent = title;
  $('#dlg-body').innerHTML = body;
  if (!dlg.open) dlg.showModal();
  dlg.scrollTop = 0;
}
const COST = [['free', 'Free'], ['freemium', 'Free to start, paid extras'], ['paid', 'Paid (check your library first)']];
function resList(rs) {
  const all = rs.map(res);
  return COST.map(([c, label]) => {
    const g = all.filter(r => r[2] === c);
    return g.length ? `<h4 class="res-h"><span class="cost ${c}">${c}</span> ${label} · ${g.length}</h4><ul class="res">` + g.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join('') + '</ul>' : '';
  }).join('');
}
const nodeLinks = ids => ids.length ? ids.map(id => `<button class="link-chip${S.done[id] ? ' done' : ''}" data-goto="${id}">${S.done[id] ? '✓ ' : ''}${esc(NODES[id].n.t)}</button>`).join('') : '<span class="muted">Nothing. You can start this right away.</span>';
function showNode(id) {
  const x = NODES[id]; if (!x) return;
  const n = x.n, on = onIds();
  const after = [...on].filter(o => reqsOf(o, on).includes(id));
  const tags = [`<span class="tag">${esc(x.ph.t)}</span>`, n.w ? `<span class="tag">⏱ ${esc(n.w)}</span>` : '', x.spec ? `<span class="tag c" style="--c:${x.spec.c}">${esc(x.spec.t)}</span>` : ''].join('');
  open(n.t, `<div class="tags">${tags}</div><p>${esc(n.s)}</p>
    <div class="deps"><div><b>Builds on</b> ${nodeLinks(reqsOf(id, on))}</div>${after.length ? `<div><b>Leads to</b> ${nodeLinks(after)}</div>` : ''}</div>
    <h3>Steps to learn it</h3><ol class="steps">${n.st.map((s, i) => `<li><label><input type="checkbox" data-step="${id}|${i}" ${S.steps[id + '|' + i] ? 'checked' : ''}><span>${esc(s)}</span></label></li>`).join('')}</ol>
    <h3>Prove it: tests &amp; projects</h3><ul class="checks">${[...n.ch].sort((a, b) => (a[0] === b[0] ? 0 : a[0] === 'T' ? -1 : 1)).map(c => `<li><span class="kind ${c[0]}">${c[0] === 'T' ? 'TEST' : 'PROJECT'}</span><span>${esc(c.slice(2))}</span></li>`).join('')}</ul>
    <h3>Resources (${n.r.length})</h3>${resList(n.r)}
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
  const g = e.target.closest('[data-goto]'); if (g) return showNode(g.dataset.goto);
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

// ---------- self-check: content minimums from the brief (full check: node tools/check.js) ----------
Object.entries(NODES).forEach(([id, { n }]) => {
  console.assert(n.st.length >= 4, id, 'needs ≥4 steps');
  console.assert(n.ch.filter(c => c[0] === 'T').length >= 3 && n.ch.filter(c => c[0] === 'P').length >= 3, id, 'needs ≥3 tests and ≥3 projects');
  console.assert(n.r.length >= 5, id, 'needs ≥5 resources');
});
RM.ms.forEach(m => console.assert(m.p.length >= 20 && m.p.length <= 40, m.id, 'core projects should be 20–40, has', m.p.length));

renderPicker(); render(); renderSources(); renderGuide();
const h = location.hash.match(/^#([nm])\/(.+)$/);
if (h) (h[1] === 'n' ? showNode : showMs)(decodeURIComponent(h[2]));
})();
