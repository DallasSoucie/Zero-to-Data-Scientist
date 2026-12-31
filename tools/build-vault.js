// Builds or updates Obsidian notes for this roadmap:  node tools/build-vault.js "<vault>/Learning"
// Empty folder: writes every note. Existing folder: rebuilds the notes as they were at the last build
// (the commit in .roadmap-build) and as they are now, then merges the difference into your notes
// with git merge-file, so ticks, statuses and your writing survive. Conflicts keep <<<<<<< markers.
const fs = require('fs'), path = require('path'), vm = require('vm'), os = require('os'), cp = require('child_process');
const die = m => { console.error(m); process.exit(1); };
if (process.argv[2] !== '--gen') return update(process.argv[2]);

function update(out) {
  if (!out) die('usage: node tools/build-vault.js <notes folder>');
  const repo = path.join(__dirname, '..');
  const git = (...a) => cp.execFileSync('git', ['-C', repo, ...a], { encoding: 'utf8' }).trim();
  // The merge base is a commit, so uncommitted content would be lost from the next update's base.
  if (git('status', '--porcelain', '--', 'data', 'index.html', 'tools/build-vault.js')) die('commit your roadmap changes first');
  const gen = (src, dir) => cp.execFileSync(process.execPath, [path.join(src, 'tools/build-vault.js'), '--gen', src, dir], { stdio: 'inherit' });
  const mark = path.join(out, '.roadmap-build'), head = git('rev-parse', 'HEAD');
  if (!fs.existsSync(out) || !fs.readdirSync(out).length) { gen(repo, out); fs.writeFileSync(mark, head + '\n'); return; }
  if (!fs.existsSync(mark)) die(`${out} has notes but no .roadmap-build, so there is nothing to merge from`);
  const was = fs.readFileSync(mark, 'utf8').trim();
  if (was === head) return console.log('notes are already at ' + head.slice(0, 7));

  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'vault-')), src = path.join(tmp, 'src'), base = path.join(tmp, 'base'), next = path.join(tmp, 'next');
  fs.mkdirSync(src);
  cp.execFileSync('tar', ['-x', '-C', src], { input: cp.execFileSync('git', ['-C', repo, 'archive', was], { maxBuffer: 1 << 28 }) });
  gen(src, base); gen(repo, next); // each commit's own generator, so generator changes count as updates too
  const files = d => fs.readdirSync(d, { recursive: true }).filter(f => f.endsWith('.md'));
  const read = f => fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : null;
  const r = { updated: [], added: [], merged: [], conflicts: [], skipped: [] };
  for (const rel of files(next)) {
    const b = read(path.join(base, rel)), n = read(path.join(next, rel)), v = path.join(out, rel), mine = read(v);
    if (b === n) continue;
    if (mine === null) { if (b === null) { fs.mkdirSync(path.dirname(v), { recursive: true }); fs.writeFileSync(v, n); r.added.push(rel); } else r.skipped.push(rel + ' (you deleted it)'); continue; }
    if (b === null) { if (mine !== n) r.skipped.push(rel + ' (you have your own note with this name)'); continue; }
    if (mine === b) { fs.writeFileSync(v, n); r.updated.push(rel); continue; }
    const st = cp.spawnSync('git', ['merge-file', '--diff3', '-L', 'yours', '-L', 'last build', '-L', 'roadmap', v, path.join(base, rel), path.join(next, rel)]).status;
    if (st < 0 || st === null) die('git merge-file failed on ' + rel);
    const left = st ? resolveTicks(v) : 0;
    (left ? r.conflicts : r.merged).push(rel);
  }
  const gone = files(base).filter(rel => !fs.existsSync(path.join(next, rel)) && fs.existsSync(path.join(out, rel)));
  fs.writeFileSync(mark, head + '\n');
  fs.rmSync(tmp, { recursive: true });
  console.log(`${was.slice(0, 7)} → ${head.slice(0, 7)}: ${r.updated.length} updated, ${r.added.length} added, ${r.merged.length} merged with your edits`);
  [['Merged with your edits', r.merged], ['CONFLICTS — fix the <<<<<<< blocks in Obsidian', r.conflicts], ['Skipped', r.skipped], ['No longer in the roadmap (left in place)', gone]]
    .forEach(([t, l]) => l.length && console.log(`\n${t}:\n  ${l.join('\n  ')}`));
}

// A conflict where your only change was ticking boxes: take the roadmap's lines and re-tick the ones whose
// text is unchanged (a reworded item comes back unticked). Returns how many conflicts are left for you.
function resolveTicks(file) {
  let left = 0;
  const untick = s => s.replace(/^(\s*- )\[x\]/gim, '$1[ ]');
  const txt = fs.readFileSync(file, 'utf8').replace(/^<<<<<<< yours\n([\s\S]*?)^\|\|\|\|\|\|\| last build\n([\s\S]*?)^=======\n([\s\S]*?)^>>>>>>> roadmap\n/gm, (all, mine, was, now) => {
    if (untick(mine) !== was) return left++, all;
    const ticked = new Set(mine.split('\n').filter(l => /^\s*- \[x\]/i.test(l)).map(untick));
    return now.split('\n').map(l => ticked.has(l) ? l.replace('[ ]', '[x]') : l).join('\n');
  });
  fs.writeFileSync(file, txt);
  return left;
}

const [root, out] = process.argv.slice(3);
if (fs.existsSync(out) && fs.readdirSync(out).length) die('output dir not empty: ' + out);

const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const ctx = vm.createContext({ console, encodeURIComponent });
for (const f of [...html.matchAll(/src="(data\/[^"]+)"/g)].map(m => m[1])) vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx);
vm.runInContext('this.SPECS=SPECS;this.RM=RM;this.RES=RES;this.SRC=SRC;this.LANES=LANES;this.REQ=REQ;this.INFO=INFO;', ctx);
const { RM, SPECS, RES, SRC, LANES, REQ, INFO } = ctx;

const clean = s => s.replace(/:/g, ' -').replace(/[\\/|]/g, '-').replace(/[#^\[\]?*<>"]/g, '').replace(/\s+/g, ' ').trim();
const q = s => JSON.stringify(s);
const write = (rel, txt) => { const f = path.join(out, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, txt.trimStart()); };
const res = r => typeof r === 'string' ? RES[r] : r;
const src = d => typeof d === 'string' ? SRC[d] : d;
const LEVEL = ['', 'Easy', 'Medium', 'Hard', 'Portfolio', 'Capstone'];
const laneOf = {}; LANES.forEach(l => l.ids.forEach(id => laneOf[id] = l));
const phaseName = p => `Phase ${p.id.slice(1)} - ${clean(p.t)}`;
const msName = m => clean(m.t.replace(/^Checkpoint (\d+):/, 'Checkpoint $1 -'));
const geo = SPECS.find(s => s.id === 'geo');
// Tests before projects, as the website shows them.
const checks = ch => [...ch].sort((a, b) => a[0] === b[0] ? 0 : a[0] === 'T' ? -1 : 1);

// Pass 1: give every node a unique note name and folder.
const N = {}; // id -> {n, name, dir, phase, group, spec, prev}
RM.phases.forEach(p => { let i = 0; p.g.forEach(g => g.n.forEach(n => {
  N[n.id] = { n, phase: p, group: g.t, dir: phaseName(p), name: `P${p.id.slice(1)}.${String(++i).padStart(2, '0')} ${clean(n.t)}` };
})); });
SPECS.forEach(s => { let i = 0; (s.g || []).forEach(g => { let prev = g.after || null; g.n.forEach(n => {
  N[n.id] = { n, phase: RM.phases.find(p => p.id === g.ph), group: g.t, spec: s, prev,
    dir: phaseName(RM.phases.find(p => p.id === g.ph)), name: `${clean(s.t).replace(/ \(.*\)| Data Science$/g, '')} ${String(++i).padStart(2, '0')} ${clean(n.t)}` };
  prev = n.id;
}); }); });
const reqs = id => (REQ[id] || (N[id].prev ? [N[id].prev] : [])).filter(r => N[r]);
const leads = {}; Object.keys(N).forEach(id => reqs(id).forEach(r => (leads[r] ||= []).push(id)));
const link = id => `[[${N[id].name}]]`;
const specLink = s => `[[Specialties#${clean(s.t)}|${clean(s.t)}]]`;

// Topic notes.
Object.entries(N).forEach(([id, x]) => {
  const { n } = x, lane = laneOf[id];
  const tags = x.spec ? [`roadmap/specialty`, `specialty/${x.spec.id}`] : [`roadmap/core`, `lane/${lane.id}`];
  write(`${x.dir}/${x.name}.md`, `
---
id: ${id}
phase: ${q(phaseName(x.phase))}
group: ${q(x.group)}
${x.spec ? `specialty: ${q(x.spec.t)}` : `lane: ${q(lane.t)}`}
time: ${q(n.w)}
status: todo
started:
finished:
tags: [${tags.join(', ')}]
---
# ${n.t}

> ${n.s}

**Time:** ${n.w} · **Phase:** [[${phaseName(x.phase)}]]${x.spec ? ` · **Specialty:** ${specLink(x.spec)}` : ''}
**Builds on:** ${reqs(id).map(link).join(', ') || '—'}
**Leads to:** ${(leads[id] || []).map(link).join(', ') || '—'}

## Steps
${n.st.map(s => `- [ ] ${s}`).join('\n')}

## Check yourself
${checks(n.ch).map(c => `- [ ] **${c[0] === 'T' ? 'Test' : 'Project'}:** ${c.slice(2)}`).join('\n')}

## Resources
${n.r.map(res).map(([t, u, k]) => `- [${t}](${u}) · ${k}`).join('\n')}

## Notes


## What I'd tell someone starting this
`);
});

// Project bank lines.
const projLine = p => `- [ ] **${p[1]}** · ${LEVEL[p[0]]} · ${p[4]} · ${p[5]}\n  ${p[2]}\n  Data: ${p[3].map(src).map(([t, u]) => `[${t}](${u})`).join(', ')}`;

// Checkpoints: core projects plus the geospatial track's (the user's path); other tracks' projects live in Specialties.md.
RM.ms.forEach(m => {
  const ph = RM.phases.find(p => p.id === m.after);
  const g = (geo.p || {})[m.id] || [];
  write(`Checkpoints/${msName(m)}.md`, `
---
checkpoint: ${m.id}
after: ${q(phaseName(ph))}
status: todo
tags: [roadmap/checkpoint]
---
# ${m.t}
*${m.sub}* · comes after [[${phaseName(ph)}]]

${m.d}

Pick a few projects, build them, and write each one up in \`Projects/\` (use the Project template). Levels: Easy, Medium, Hard, Portfolio, Capstone.

## Core projects
${m.p.map(projLine).join('\n')}
${g.length ? `\n## Geospatial projects\n${g.map(projLine).join('\n')}\n` : ''}
## Other specialties
Specialty project banks are in each specialty's section of [[Specialties]].
`);
});

// Phase overviews.
RM.phases.forEach(p => {
  const ms = RM.ms.find(m => m.after === p.id);
  const specGroups = SPECS.flatMap(s => (s.g || []).filter(g => g.ph === p.id).map(g => ({ s, g })));
  write(`${phaseName(p)}/${phaseName(p)}.md`, `
---
phase: ${p.id}
estimate: ${q(p.est)}
tags: [roadmap/phase]
---
# ${phaseName(p)}
**Estimate:** ${p.est}

${p.d}

${p.g.map(g => `## ${g.t}\n${g.n.map(n => `- ${link(n.id)} · ${n.w}`).join('\n')}`).join('\n\n')}
${specGroups.length ? `\n## Specialty topics in this phase\n${specGroups.map(({ s, g }) => `- **${g.t}** (${specLink(s)}): ${g.n.map(n => link(n.id)).join(', ')}`).join('\n')}\n` : ''}
${ms ? `## Then stop and build\n[[${msName(ms)}]]` : ''}
`);
});

// Specialty overviews: one note, a section per specialty (topics themselves live in the phase folders).
write('Specialties.md', `
---
tags: [roadmap/specialties]
---
# Specialties
Optional tracks that add topics and projects to the core path. Their topic notes sit in the phase folders next to the core topics. You're on ${specLink(geo)}.

${SPECS.map(s => `- ${specLink(s)} · ${s.d}`).join('\n')}

${SPECS.map(s => {
  const info = INFO[s.id] || {}, projs = Object.entries(s.p || {});
  return `---
## ${clean(s.t)}
${s.d}

${info.what ? `**What it is:** ${info.what}\n\n` : ''}${info.jobs ? `**Jobs:** ${info.jobs}\n\n` : ''}${info.where ? `**Where (BC/AB):** ${info.where}\n\n` : ''}${info.fit ? `**Good fit if:** ${info.fit}\n\n` : ''}${(s.rec || []).length ? `**Pairs well with:** ${s.rec.map(r => specLink(SPECS.find(x => x.id === r))).join(', ')}\n\n` : ''}${(s.g || []).map(g => `### ${g.t}\nDuring [[${phaseName(RM.phases.find(p => p.id === g.ph))}]]\n${g.n.map(n => `- ${link(n.id)} · ${n.w}`).join('\n')}`).join('\n\n') || '_A focus area: it uses the core path topics rather than adding its own._'}
${projs.length ? `\n### ${clean(s.t)} project bank\n${projs.map(([m, ps]) => `**[[${msName(RM.ms.find(x => x.id === m))}]]**\n${ps.map(projLine).join('\n')}`).join('\n\n')}\n` : ''}`;
}).join('\n')}
`);

// Progress board for the Kanban plugin: core path + geospatial, in roadmap order.
const boardIds = RM.phases.flatMap(p => [...p.g.flatMap(g => g.n.map(n => n.id)), ...(geo.g || []).filter(g => g.ph === p.id).flatMap(g => g.n.map(n => n.id))]);
write('Progress Board.md', `
---
kanban-plugin: board
---

## Up next

${boardIds.map(id => `- [ ] ${link(id)}`).join('\n')}

## In progress



## Review again



## Done

**Complete**


%% kanban:settings
\`\`\`
{"kanban-plugin":"board","list-collapse":[false,false,false,false]}
\`\`\`
%%
`);

// Templates and Projects.
write('Templates/Project write-up.md', `
---
checkpoint:
level:
status: building
repo:
data:
tags: [project]
---
# {{title}}

## Question
What am I trying to find out, and for whom?

## Data
Source, licence, size, how I got it.

## Approach
Steps, tools and topics used (link them: [[...]]).

## Results
Charts, numbers, the answer.

## What went wrong / what I learned


## Next time
`);
write('Templates/Topic note.md', `
---
status: todo
started:
finished:
tags: [roadmap/extra]
---
# {{title}}

> One-line summary.

**Builds on:**

## Steps
- [ ]

## Check yourself
- [ ]

## Resources
-

## Notes
`);
write('Projects/Projects.md', `
# Projects
One note per project you build (use \`Templates/Project write-up\`). Project ideas are in the [[Checkpoints]] notes.
`);
write('Checkpoints/Checkpoints.md', `
# Checkpoints
${RM.ms.map(m => `- [[${msName(m)}]] · ${m.sub}`).join('\n')}
`);

// Home.
write('Zero to Data Scientist.md', `
---
tags: [roadmap/home]
---
# Zero to Data Scientist
From pre-algebra to job-ready data scientist, on the geospatial path with BC/Alberta data.
Website version: https://dallassoucie.github.io/Zero-to-Data-Scientist/

## How to use this
1. Work through the phases in order. Topics in the same phase can be done side by side; **Builds on** links show what to finish first.
2. In each topic note, tick the steps, do the **Check yourself** items, and write your own notes at the bottom.
3. Set \`status\` in a note's properties to \`todo\`, \`doing\` or \`done\`, and drag its card on the [[Progress Board]].
4. After each phase, stop at its checkpoint and build projects. Write each one up in \`Projects/\`.

## Phases
${RM.phases.map(p => { const ms = RM.ms.find(m => m.after === p.id); return `- [[${phaseName(p)}]] · ${p.est}${ms ? `\n  - then [[${msName(ms)}]]` : ''}`; }).join('\n')}

## My specialty
- ${specLink(geo)} (its topics sit in phase folders 1–7, named \`Geospatial NN …\`)
- All tracks: [[Specialties]]

## Elsewhere
- [[Progress Board]]
- [[Projects]]
- [[Checkpoints]]
`);

const count = d => fs.readdirSync(d, { withFileTypes: true }).reduce((a, e) => a + (e.isDirectory() ? count(path.join(d, e.name)) : 1), 0);
console.log(`wrote ${count(out)} notes to ${out}`);
