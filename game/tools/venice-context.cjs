// Venice Apartments is built INTO its neighbours: the long team building's tiled roof, roof glass and party walls belong to the page's
// context block it stands in. This keeps, from the page capture's context ('context...' meshes), every piece that physically touches
// the project's buildings, plus what rests on those pieces (roof glass, cornices, the walls that close the block), each piece WHOLE
// (a piece = a connected part of a mesh, never sliced). Street-level ground is never kept (the city has its own); a roof whose walls
// the capture never had (it would hang) is left out with the building under it; everything else in the context meshes is removed
// from the file, so the game no longer trims Venice at load.
// It reads the file it writes: run it on the untouched page capture (copy that back first). With --write it also updates the manifest.
// Run: node venice-context.cjs [--write] [--file=other.glb] [--report=out.json] [--roofs] [--near] [--under=x0,z0,x1,z1]
//   --roofs: how much of each roof's edge rests on something; --near: pieces touching the kept ones but left out;
//   --under: every piece whose plan box meets this box (model coordinates)
const fs = require('fs'), L = require('../../_source-models/tools/world/lib.cjs');
const arg = k => { const a = process.argv.find(s => s.startsWith('--' + k + '=')); return a ? a.split('=')[1] : null; };
const FILE = arg('file') || (L.ROOT + 'game/models/venice-apartments.glb'), WRITE = process.argv.includes('--write');
const VS = .4;                                   // touch distance: same 0.4 m voxel or a neighbour (about 0.4 to 0.8 m)
(async () => {
  const io = await L.io(), doc = await io.read(FILE); await doc.transform(L.fn.dequantize());
  const root = doc.getRoot(), scene = root.listScenes()[0], prims = [];
  scene.traverse(n => { const m = n.getMesh(); if (m) m.listPrimitives().forEach(p => prims.push({n, name: n.getName(), p, M: n.getWorldMatrix()})); });
  const world = it => { const a = it.p.getAttribute('POSITION').getArray(), m = it.M, w = new Float64Array(a.length);
    for (let i = 0; i < a.length; i += 3) { w[i] = m[0]*a[i] + m[4]*a[i+1] + m[8]*a[i+2] + m[12]; w[i+1] = m[1]*a[i] + m[5]*a[i+1] + m[9]*a[i+2] + m[13]; w[i+2] = m[2]*a[i] + m[6]*a[i+1] + m[10]*a[i+2] + m[14]; } return w; };
  const idx = it => { const I = it.p.getIndices(); return I ? I.getArray() : Uint32Array.from({length: it.p.getAttribute('POSITION').getCount()}, (_, i) => i); };
  const key = (x, y, z) => (Math.floor(x / VS) + 4000) * 1e8 + (Math.floor(y / VS) + 1000) * 1e4 + (Math.floor(z / VS) + 4000);
  const sample = (w, I, t, cb) => { const a = I[t]*3, b = I[t+1]*3, c = I[t+2]*3;
    const L3 = Math.max(Math.hypot(w[a]-w[b], w[a+1]-w[b+1], w[a+2]-w[b+2]), Math.hypot(w[a]-w[c], w[a+1]-w[c+1], w[a+2]-w[c+2]), Math.hypot(w[b]-w[c], w[b+1]-w[c+1], w[b+2]-w[c+2]));
    const k = Math.min(400, Math.max(1, Math.ceil(L3 / .3)));
    for (let i = 0; i <= k; i++) for (let j = 0; j <= k - i; j++) { const u = i / k, v = j / k, s = 1 - u - v; if (cb(w[a]*s + w[b]*u + w[c]*v, w[a+1]*s + w[b+1]*u + w[c+1]*v, w[a+2]*s + w[b+2]*u + w[c+2]*v)) return true; } return false; };

  // 1. the project's buildings, as a voxel shell
  const proj = new Map(); let gy = 1e9;
  const steep = (w, I, t) => { const a = I[t]*3, b = I[t+1]*3, c = I[t+2]*3, ux = w[b]-w[a], uy = w[b+1]-w[a+1], uz = w[b+2]-w[a+2], vx = w[c]-w[a], vy = w[c+1]-w[a+1], vz = w[c+2]-w[a+2];
    const nx = uy*vz - uz*vy, ny = uz*vx - ux*vz, nz = ux*vy - uy*vx, l = Math.hypot(nx, ny, nz) || 1; return {wall: Math.abs(ny / l) < .3, area: l / 2}; };
  for (const it of prims) { if (!/^project/.test(it.name) || /_lod$|trees/i.test(it.name)) continue; const w = world(it), I = idx(it);
    for (let i = 1; i < w.length; i += 3) gy = Math.min(gy, w[i]);
    if (/Default_Floor|BASE_OUTSIDE|Finish|Planter|Floor|paving|cobble/i.test(it.name)) continue;   // the project's ground surfaces: a building on the same plaza is not built against it
    for (let t = 0; t + 2 < I.length; t += 3) sample(w, I, t, (x, y, z) => { const k = key(x, y, z); if (!proj.has(k)) proj.set(k, it.name); }); }

  // 2. the context pieces: connected parts of each context mesh (corners welded to 1 cm)
  const pieces = [];
  for (const it of prims) { if (!/^context/.test(it.name)) continue; const w = world(it), I = idx(it), n = w.length / 3;
    const wk = new Map(), rep = new Int32Array(n); for (let i = 0; i < n; i++) { const k = Math.round(w[i*3]*100) + ',' + Math.round(w[i*3+1]*100) + ',' + Math.round(w[i*3+2]*100); let r = wk.get(k); if (r === undefined) { r = i; wk.set(k, i); } rep[i] = r; }
    const par = Int32Array.from({length: n}, (_, i) => i), f = x => { while (par[x] !== x) { par[x] = par[par[x]]; x = par[x]; } return x; };
    for (let t = 0; t + 2 < I.length; t += 3) { const a = f(rep[I[t]]), b = f(rep[I[t+1]]); if (a !== b) par[b] = a; const c = f(rep[I[t+2]]), a2 = f(a); if (c !== a2) par[c] = a2; }
    const by = new Map(); for (let t = 0; t + 2 < I.length; t += 3) { const r = f(rep[I[t]]); let q = by.get(r); if (!q) { q = []; by.set(r, q); } q.push(t); }
    for (const tris of by.values()) { const bb = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9];
      for (const t of tris) for (let j = 0; j < 3; j++) { const a = I[t+j]*3; for (let d = 0; d < 3; d++) { bb[d] = Math.min(bb[d], w[a+d]); bb[d+3] = Math.max(bb[d+3], w[a+d]); } }
      const ground = bb[4] - bb[1] < 1.5 && bb[4] < gy + 3;   // street-level ground, quays and plaza plates: the city has its own (and they would join every block)
      pieces.push({it, w, I, tris, bb, ground, keep: false, why: ''}); } }

  // 3. keep what is built against the project above street level (a shared wall or roof, not just the same plaza), then what rests
  //    on a kept piece and lies within its footprint (roof glass, copings, arcade columns), whole pieces, until nothing more is attached
  const kept = new Map(); let round = 0, added; const ABOVE = gy + 2.5;   // a shared wall rises above a plaza kerb or a low garden edge
  const keepPiece = (pc, why) => { pc.keep = true; pc.why = why; const id = pieces.indexOf(pc); for (const t of pc.tris) sample(pc.w, pc.I, t, (x, y, z) => { const k = key(x, y, z); if (!kept.has(k)) kept.set(k, id); }); };
  const hosts = (x, y, z) => { const gx = Math.floor(x / VS), gy2 = Math.floor(y / VS), gz = Math.floor(z / VS), out = [];
    for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) for (let dz = -1; dz <= 1; dz++) { const h = kept.get((gx+dx+4000)*1e8 + (gy2+dy+1000)*1e4 + (gz+dz+4000)); if (h !== undefined) out.push(pieces[h]); } return out; };
  const within = (a, b) => { const x0 = a.bb[0] - .05, x1 = a.bb[3] + .05, z0 = a.bb[2] - .05, z1 = a.bb[5] + .05;   // mostly over its host (60% of its plan box): a roof may overhang
    const ox = Math.min(x1, b.bb[3] + 1) - Math.max(x0, b.bb[0] - 1), oz = Math.min(z1, b.bb[5] + 1) - Math.max(z0, b.bb[2] - 1);   // its walls; a cornice of the next row may not
    return ox > 0 && oz > 0 && ox * oz >= .6 * (x1 - x0) * (z1 - z0); };
  const projAt = (x, y, z) => { const gx = Math.floor(x / VS), gy2 = Math.floor(y / VS), gz = Math.floor(z / VS);
    for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) for (let dz = -1; dz <= 1; dz++) { const h = proj.get((gx+dx+4000)*1e8 + (gy2+dy+1000)*1e4 + (gz+dz+4000)); if (h) return h; } return null; };
  for (const pc of pieces) { if (pc.ground) continue; let by = null, at = null; pc.tris.some(t => sample(pc.w, pc.I, t, (x, y, z) => { if (y <= ABOVE) return false; const h = projAt(x, y, z); if (h) { by = h; at = [x, y, z].map(v => Math.round(v * 10) / 10); } return !!h; }));
    if (by) { keepPiece(pc, 'built against the project (' + by + ' at ' + at + ')'); pc.seed = true; } }
  do { added = 0; round++;
    for (const pc of pieces) if (!pc.keep && !pc.ground && pc.tris.some(t => sample(pc.w, pc.I, t, (x, y, z) => hosts(x, y, z).some(h => within(pc, h))))) { keepPiece(pc, 'rests on a kept piece (round ' + round + ')'); added++; }
  } while (added && round < 12);

  // 4. nothing may hang: every kept roof (a raised piece made mostly of roof faces) must rest on something along its edges: at least half
  //    of its open edges (eaves, rakes) need a wall, roof or project part within 1.2 m beside and 4 m below. A roof that hangs (the
  //    capture never had the walls under it) is left out with every piece that lies mostly under it (its walls, piers, porch ceiling,
  //    columns), and the test runs again until every kept roof rests on something
  for (const pc of pieces) if (pc.keep) { let ra = 0, ta = 0; for (const t of pc.tris) { const s2 = steep(pc.w, pc.I, t); ta += s2.area; if (!s2.wall) ra += s2.area; }
    pc.isRoof = !pc.seed && pc.bb[1] > ABOVE && ra >= .6 * ta;
    if (pc.isRoof) { const wk = new Map(), id = i => { const k = Math.round(pc.w[i*3]*100) + ',' + Math.round(pc.w[i*3+1]*100) + ',' + Math.round(pc.w[i*3+2]*100); let r = wk.get(k); if (r === undefined) { r = i; wk.set(k, i); } return r; }, E = new Map();
      for (const t of pc.tris) { const v = [id(pc.I[t]), id(pc.I[t+1]), id(pc.I[t+2])]; for (let e = 0; e < 3; e++) { const a = v[e], b = v[(e + 1) % 3], k = a < b ? a + ':' + b : b + ':' + a; E.set(k, (E.get(k) || 0) + 1); } }
      pc.edges = [...E].filter(([, n]) => n === 1).map(([k]) => k.split(':').map(Number)); } }
  for (let pass = 0, dropped = 1; dropped && pass < 8; pass++) { dropped = 0;
    const own = new Map(), own2 = new Map();   // voxel -> up to two kept pieces in it
    pieces.forEach((pc, i) => { if (pc.keep) for (const t of pc.tris) sample(pc.w, pc.I, t, (x, y, z) => { const k = key(x, y, z), h = own.get(k); if (h === undefined) own.set(k, i); else if (h !== i && !own2.has(k)) own2.set(k, i); }); });
    const rests = (self, x, y, z) => { const gx = Math.floor(x / VS), gy2 = Math.floor(y / VS), gz = Math.floor(z / VS);
      for (let dy = -10; dy <= 0; dy++) for (let dx = -3; dx <= 3; dx++) for (let dz = -3; dz <= 3; dz++) { const k = (gx+dx+4000)*1e8 + (gy2+dy+1000)*1e4 + (gz+dz+4000);
        if (proj.has(k)) return true; const a = own.get(k); if (a !== undefined && a !== self) return true; const b = own2.get(k); if (b !== undefined && b !== self) return true; } return false; };
    const drop = (pc, why) => { if (!pc.keep || pc.seed) return; pc.keep = false; pc.why = why; dropped++; for (const q of pieces) if (q.keep && !q.seed && q !== pc && within(q, pc)) drop(q, 'under a roof that hangs'); };
    for (const pc of pieces) { if (!pc.keep || !pc.isRoof) continue; const self = pieces.indexOf(pc); let n = 0, ok = 0;
      for (const [a, b] of pc.edges) { const L3 = Math.hypot(pc.w[a*3]-pc.w[b*3], pc.w[a*3+1]-pc.w[b*3+1], pc.w[a*3+2]-pc.w[b*3+2]), m = Math.max(1, Math.ceil(L3 / .4));
        for (let i = 0; i <= m; i++) { const f = i / m; n++; if (rests(self, pc.w[a*3] + (pc.w[b*3]-pc.w[a*3])*f, pc.w[a*3+1] + (pc.w[b*3+1]-pc.w[a*3+1])*f, pc.w[a*3+2] + (pc.w[b*3+2]-pc.w[a*3+2])*f)) ok++; } }
      if (process.argv.includes('--roofs') && !/Glazing/.test(pc.it.name)) console.log('roof', pc.it.name.slice(20), pc.tris.length, Math.round(100 * ok / Math.max(1, n)) + '% of its edges rest', pc.bb.map(v => Math.round(v)).join(','));
      if (n && ok < .5 * n) { console.log('hangs (' + Math.round(100 * ok / n) + '% of its edges rest on something):', pc.it.name.slice(20), pc.tris.length, pc.bb.map(v => Math.round(v * 10) / 10).join(',')); drop(pc, 'roof hangs'); } } }
  // the building under a roof that hangs goes with it, walls included: the capture welded some of its walls into the next block (a
  // kept piece), so those whole triangles of a kept piece that stand entirely under the left-out roof, away from the project, go too
  const PS = .5, pcell = (x, z) => Math.floor(x / PS) * 100000 + Math.floor(z / PS), under = new Set();
  for (const pc of pieces) if (pc.why === 'roof hangs') for (const t of pc.tris) sample(pc.w, pc.I, t, (x, y, z) => { for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) under.add(pcell(x + a * PS, z + b * PS)); });
  if (under.size) for (const pc of pieces) { if (!pc.keep) continue; const cut = new Set();
    for (const t of pc.tris) { const v = [0, 1, 2].map(j => pc.I[t + j] * 3); const cx = v.reduce((s, a) => s + pc.w[a], 0) / 3, cz = v.reduce((s, a) => s + pc.w[a + 2], 0) / 3;
      if (!v.every(a => under.has(pcell(pc.w[a], pc.w[a + 2]))) || !under.has(pcell(cx, cz))) continue;
      if (v.some(a => projAt(pc.w[a], pc.w[a + 1], pc.w[a + 2]))) continue; cut.add(t); }
    if (cut.size) { pc.tris = pc.tris.filter(t => !cut.has(t)); console.log('under the left-out roof:', pc.it.name.slice(20), cut.size, 'triangles of a kept piece go with it'); } }

  if (arg('under')) { const [x0, z0, x1, z1] = arg('under').split(',').map(Number);   // pieces (kept or not) whose plan box meets this box: what holds a roof up
    for (const pc of pieces) if (!pc.ground && pc.bb[3] > x0 && pc.bb[0] < x1 && pc.bb[5] > z0 && pc.bb[2] < z1 && pc.tris.length > 8) console.log('under:', pc.keep ? 'KEPT' : 'out ', pc.it.name.slice(20), pc.tris.length, pc.bb.map(v => Math.round(v * 10) / 10).join(',')); }
  if (process.argv.includes('--near')) for (const pc of pieces) if (!pc.keep && !pc.ground && pc.tris.some(t => sample(pc.w, pc.I, t, (x, y, z) => hosts(x, y, z).length > 0))) console.log('touches but left out:', pc.it.name, pc.tris.length, pc.bb.map(v => Math.round(v * 10) / 10).join(','));
  const rep = pieces.filter(p => p.keep).map(p => ({mesh: p.it.name, tris: p.tris.length, why: p.why, box: p.bb.map(v => Math.round(v * 10) / 10)}));
  const byMesh = {}; for (const p of pieces) { const k = p.it.name; byMesh[k] = byMesh[k] || {pieces: 0, kept: 0, trisKept: 0, trisAll: 0}; byMesh[k].pieces++; byMesh[k].trisAll += p.tris.length; if (p.keep) { byMesh[k].kept++; byMesh[k].trisKept += p.tris.length; } }
  console.log('project ground y', gy.toFixed(2), 'rounds', round); console.table(byMesh);
  if (arg('report')) fs.writeFileSync(arg('report'), JSON.stringify(rep, null, 1));

  if (WRITE) {
    const groups = new Map(); for (const p of pieces) { if (!groups.has(p.it)) groups.set(p.it, []); if (p.keep) groups.get(p.it).push(...p.tris); }
    for (const [it, tris] of groups) {
      if (!tris.length) { it.n.setMesh(null); continue; }
      const I = idx(it), out = new Uint32Array(tris.length * 3); tris.sort((a, b) => a - b).forEach((t, k) => { out[k*3] = I[t]; out[k*3+1] = I[t+1]; out[k*3+2] = I[t+2]; });
      it.p.setIndices(doc.createAccessor().setType('SCALAR').setArray(out).setBuffer(root.listBuffers()[0])); }
    await doc.transform(L.fn.prune(), L.fn.meshopt({encoder: L.mo.MeshoptEncoder, level: 'medium'}));
    const bin = await io.writeBinary(doc); fs.writeFileSync(FILE, bin); console.log('wrote', FILE, Math.round(bin.length / 1024), 'KB');
    if (!arg('file')) {   // the game's manifest: kb is also the cache key the game loads the file with
      const mf = L.ROOT + 'game/models/manifest.json', man = JSON.parse(fs.readFileSync(mf, 'utf8').replace(/^﻿/, '')); let tris = 0;
      doc.getRoot().listMeshes().forEach(m => m.listPrimitives().forEach(p => { const I = p.getIndices(); tris += (I ? I.getCount() : p.getAttribute('POSITION').getCount()) / 3; }));
      man['venice-apartments'].kb = Math.round(bin.length / 1024); man['venice-apartments'].tris = Math.round(tris); fs.writeFileSync(mf, JSON.stringify(man, null, 1)); console.log('manifest', man['venice-apartments'].kb, 'KB', Math.round(tris), 'triangles'); }
  }
})().catch(e => { console.error(e); process.exit(1); });
