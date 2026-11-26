// Feet on the ground: a page capture's buildings stand on the page's own ground (block plinths, streets), which the game leaves out
// (the city has its own ground), so their walls can end a little above the city's pavement and float. This finds every "foot" of a
// model (the lowest point of its mesh at that spot, within MAX of the city ground) that stood on the page's ground (--page: the
// untouched page capture, whose flat street-level 'context' pieces are that ground) and now rests on nothing, and lowers that one
// point onto what is under it: the model's own floor (2 cm into it) or the city ground (SINK into it). Walls are LENGTHENED down,
// never cut; nothing that rests on something else moves (gates, rails, stairs and window frames keep their shape), nor anything over
// water (quay walls). Safe to run again: grounded feet rest. With --write it saves the model and updates the manifest (kb, the cache key).
// Run: node ground-feet.cjs --slug=venice-apartments --page=<capture.glb> --ground=2.68 --place=79.16,787.11,180 --only="^(context|projectTeam)" [--write] [--list]
//   --only: the meshes that stood on the page's ground (Venice's main building is its own Revit model on its own floor: left out)
//   --ground: the city ground (pavement top, TOP = 1.28) in the model's own coordinates (game y = model y + PLACE y + GROUND_FIX)
//   --place: game x, z and turn (degrees) of the model, as PLACE in index.html (to look up land in citydata/ground.png)
const fs = require('fs'), L = require('../../_source-models/tools/world/lib.cjs');
const { createRequire } = require('module');
const sharp = createRequire('C:/Users/herna/Documents/Codex/2026-10-17/files-mentioned-by-the-user-update/work/model-tools/x.js')('sharp');
const arg = k => { const a = process.argv.find(s => s.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : null; };
const ONLY = new RegExp(arg('only') || '.'), SLUG = arg('slug'), FILE = L.ROOT + 'game/models/' + SLUG + '.glb', PAGE = arg('page'), G = +arg('ground'), PL = (arg('place') || '0,0,0').split(',').map(Number);
const MAX = .8, SINK = .03, REST = .02, ON = [-.15, .10], NEAR = .10, CELL = 1;   // NEAR: a foot this close above the city ground was meant to stand on it   // ON: a foot stood on the page's ground when that ground was 15 cm below it to 10 cm above it
async function load(io, file){
  const doc = await io.read(file); await doc.transform(L.fn.dequantize());
  const prims = []; doc.getRoot().listScenes()[0].traverse(n => { const m = n.getMesh(); if (m) m.listPrimitives().forEach(p => prims.push({name: n.getName(), p, M: n.getWorldMatrix()})); });
  for (const it of prims) { const a = it.p.getAttribute('POSITION').getArray(), m = it.M; it.w = new Float64Array(a.length);
    if (Math.abs(m[1]) + Math.abs(m[4]) + Math.abs(m[6]) + Math.abs(m[9]) > 1e-6) throw new Error('turned node ' + it.name);   // y must be a plain scale + offset
    for (let i = 0; i < a.length; i += 3) { it.w[i] = m[0]*a[i] + m[12]; it.w[i+1] = m[5]*a[i+1] + m[13]; it.w[i+2] = m[10]*a[i+2] + m[14]; }
    const I = it.p.getIndices(); it.I = I ? I.getArray() : Uint32Array.from({length: a.length / 3}, (_, i) => i); }
  return {doc, prims}; }
// triangles with a plan (walls have none), filed by plan cell; heights(x, z): every such surface whose plan STRICTLY contains the point
// (a triangle with the point at its corner or on its edge is the point's own)
function surfaces(prims, keep){
  const grid = new Map(), key = (i, j) => i * 100000 + j;
  prims.forEach((it, pi) => { const w = it.w, I = it.I;
    for (let t = 0; t < I.length; t += 3) { const a = I[t]*3, b = I[t+1]*3, c = I[t+2]*3; if (!keep(it, t)) continue;
      const area = (w[b] - w[a]) * (w[c+2] - w[a+2]) - (w[c] - w[a]) * (w[b+2] - w[a+2]); if (Math.abs(area) < 1e-4) continue;
      for (let i = Math.floor(Math.min(w[a], w[b], w[c]) / CELL); i <= Math.floor(Math.max(w[a], w[b], w[c]) / CELL); i++)
        for (let j = Math.floor(Math.min(w[a+2], w[b+2], w[c+2]) / CELL); j <= Math.floor(Math.max(w[a+2], w[b+2], w[c+2]) / CELL); j++) {
          const k = key(i, j); let l = grid.get(k); if (!l) grid.set(k, l = []); l.push(pi, t); } } });
  return (x, z) => { const out = [], l = grid.get(key(Math.floor(x / CELL), Math.floor(z / CELL))) || [];
    for (let q = 0; q < l.length; q += 2) { const it = prims[l[q]], w = it.w, I = it.I, t = l[q+1], a = I[t]*3, b = I[t+1]*3, c = I[t+2]*3;
      const d = (w[b] - w[a]) * (w[c+2] - w[a+2]) - (w[c] - w[a]) * (w[b+2] - w[a+2]);
      const u = ((w[b] - x) * (w[c+2] - z) - (w[c] - x) * (w[b+2] - z)) / d, v = ((w[c] - x) * (w[a+2] - z) - (w[a] - x) * (w[c+2] - z)) / d, s = 1 - u - v;
      if (u > 1e-4 && v > 1e-4 && s > 1e-4) out.push(u * w[a+1] + v * w[b+1] + s * w[c+1]); }
    return out; }; }
(async () => {
  if (!SLUG || !PAGE || !isFinite(G)) throw new Error('need --slug, --page and --ground');
  const city = JSON.parse(fs.readFileSync(L.ROOT + 'game/citydata/city.json', 'utf8')).ground;
  const gimg = await sharp(L.ROOT + 'game/citydata/ground.png').ensureAlpha().raw().toBuffer({resolveWithObject: true});
  const th = PL[2] * Math.PI / 180, cs = Math.cos(th), sn = Math.sin(th), toGame = (x, z) => [PL[0] + x * cs + z * sn, PL[1] - x * sn + z * cs];   // rotation.y = th, then PLACE
  const land = (x, z) => { const [gx, gz] = toGame(x, z), i = Math.floor((gx - city.x0) / city.px), j = Math.floor((gz - city.z0) / city.px);
    if (i < 0 || j < 0 || i >= gimg.info.width || j >= gimg.info.height) return false; return gimg.data[(j * gimg.info.width + i) * 4 + 1] > 128; };
  const io = await L.io(), {doc, prims} = await load(io, FILE);
  // the page's ground: in the capture, the flat 'context' pieces at street level (connected parts welded at 1 cm, under 1.5 m tall,
  // topping out within 3 m of the project's lowest point), the same rule as tools/venice-context.cjs
  const page = (await load(io, PAGE)).prims; let gy = 1e9;
  for (const it of page) if (/^project/.test(it.name)) for (let i = 1; i < it.w.length; i += 3) gy = Math.min(gy, it.w[i]);
  const flat = new Map();
  for (const it of page) { if (!/^context/.test(it.name)) continue; const w = it.w, n = w.length / 3, rep = new Int32Array(n), seen = new Map();
    for (let i = 0; i < n; i++) { const k = Math.round(w[i*3]*100) + ',' + Math.round(w[i*3+1]*100) + ',' + Math.round(w[i*3+2]*100); const r = seen.get(k); if (r === undefined) { seen.set(k, i); rep[i] = i; } else rep[i] = r; }
    const par = Int32Array.from({length: n}, (_, i) => i), f = x => { while (par[x] !== x) { par[x] = par[par[x]]; x = par[x]; } return x; };
    for (let t = 0; t < it.I.length; t += 3) { const a = f(rep[it.I[t]]), b = f(rep[it.I[t+1]]), c = f(rep[it.I[t+2]]); par[a] = c; par[b] = c; }
    const lo = new Map(), hi = new Map(); for (const i of it.I) { const r = f(rep[i]), y = w[i*3+1]; lo.set(r, Math.min(lo.get(r) ?? 1e9, y)); hi.set(r, Math.max(hi.get(r) ?? -1e9, y)); }
    const ok = new Set(); for (const [r, y0] of lo) if (hi.get(r) - y0 < 1.5 && hi.get(r) < gy + 3) ok.add(r);
    flat.set(it, t => ok.has(f(rep[it.I[t]]))); }
  const pageGround = surfaces(page, (it, t) => flat.has(it) && flat.get(it)(t));
  // decided on the meshes that are NOT being grounded (Venice's own floor), so a second run decides the same: a foot lands on one of
  // their surfaces or on the city ground, and one inside their slabs or plinths stays
  const near = (it, t) => { const w = it.w, I = it.I; return Math.min(w[I[t]*3+1], w[I[t+1]*3+1], w[I[t+2]*3+1]) <= G + MAX + .4; };
  const fixed = surfaces(prims, (it, t) => !ONLY.test(it.name) && near(it, t));
  let moved = 0; const report = new Map();
  for (const it of prims) { if (!ONLY.test(it.name)) continue; const w = it.w, n = w.length / 3, low = new Map(), k2 = i => Math.round(w[i*3] * 50) + ',' + Math.round(w[i*3+2] * 50);
    for (let i = 0; i < n; i++) { const k = k2(i), y = w[i*3+1]; if (!(low.get(k) <= y)) low.set(k, y); }
    const used = new Uint8Array(n); for (const i of it.I) used[i] = 1;
    const dy = new Float64Array(n), memo = new Map();
    for (let i = 0; i < n; i++) { const x = w[i*3], y = w[i*3+1], z = w[i*3+2];
      if (!used[i] || y <= G + REST || y > G + MAX || y > low.get(k2(i)) + .005) continue;   // only the lowest point of this mesh at this spot
      const k = k2(i) + ',' + Math.round(y * 100); let to = memo.get(k);
      if (to === undefined) {
        to = null; const hs = fixed(x, z);
        if (land(x, z) && (y - G <= NEAR || pageGround(x, z).some(h => h - y >= ON[0] && h - y <= ON[1]))   // it stood on the page's ground (or all but touches the city's), over land
            && !hs.some(h => h > y + .005 && h <= y + .35)) {                             // and is not inside a slab or plinth of the model
          const below = hs.filter(h => h <= y + .005 && h >= y - MAX - .1), top = below.length ? Math.max(...below) : -1e9;
          if (y - top > REST) { const t2 = top > G + REST ? top - REST : G - SINK; if (y - t2 > REST) to = t2; } }
        memo.set(k, to); }
      if (to !== null) { dy[i] = to - y; moved++; const r = report.get(it.name) || {n: 0, max: 0, from: new Set(), at: []}; r.n++; r.max = Math.max(r.max, y - to); r.from.add(Math.round((y - G) * 100)); report.set(it.name, r);
        if (r.at.length < 20000) r.at.push([...toGame(x, z), y - G, to - G]); } }
    if (dy.some(d => d)) { const acc = it.p.getAttribute('POSITION'), a = acc.getArray().slice(), s = it.M[5];
      for (let i = 0; i < n; i++) if (dy[i]) a[i*3+1] += dy[i] / s; acc.setArray(a); } }
  for (const [name, r] of report) console.log(name.slice(0, 60).padEnd(60), String(r.n).padStart(6), 'points lowered, up to', Math.round(r.max * 100), 'cm; feet were', [...r.from].sort((a, b) => a - b).slice(0, 12).join(','), 'cm above the city ground');
  if (process.argv.includes('--list')) for (const [name, r] of report) { const by = new Map();   // game x, z (2 m groups): from -> to, cm above the city ground
    for (const [x, z, f, t] of r.at) { const k = Math.round(x / 2) * 2 + ',' + Math.round(z / 2) * 2 + ' ' + Math.round(f * 100) + '>' + Math.round(t * 100); by.set(k, (by.get(k) || 0) + 1); }
    console.log(name.slice(0, 50), [...by.keys()].filter(k => process.argv.includes("--all") || !/ 37>/.test(k)).slice(0, 60).join('  ')); }
  console.log('feet lowered:', moved);
  if (!process.argv.includes('--write') || !moved) return;
  await doc.transform(L.fn.prune(), L.fn.meshopt({encoder: L.mo.MeshoptEncoder, level: 'medium'}));
  const bin = await io.writeBinary(doc); fs.writeFileSync(FILE, bin); console.log('wrote', FILE, Math.round(bin.length / 1024), 'KB');
  const mf = L.ROOT + 'game/models/manifest.json', man = JSON.parse(fs.readFileSync(mf, 'utf8').replace(/^\uFEFF/, ''));
  man[SLUG].kb = Math.round(bin.length / 1024); fs.writeFileSync(mf, JSON.stringify(man, null, 1)); console.log('manifest', SLUG, man[SLUG].kb, 'KB');
})().catch(e => { console.error(e); process.exit(1); });
