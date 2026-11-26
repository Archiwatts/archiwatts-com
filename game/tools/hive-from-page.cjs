// Hive in the game = the model on Hive's own 3D page (Hive/light/hive-detail.glb: clean baked texture sheets, the pastel pavilions),
// not the older export whose sheets had black roofs and noise. The page model sits in its own frame; a plan fit of the two
// (point matching on the building outlines, residual < 0.5 m) puts it on the game's plot with a plain shift, no turn.
// Left out: the page's Miami context, its canal surface and its site roads (the city draws its own ground, water and streets;
// the canal is carved into citydata/ground.png instead). Writes game/models/hive.glb and its manifest entry.
// Also merged: what the page adds at runtime and the model file lacks: its site paving, shore and curb, deck paving, planting beds and
// the courtyard pools (game/markup/hive-extras-capture.glb, captured from the page with page-capture.js).
// Run: node hive-from-page.cjs   (then: node make-phone-models.cjs hive)
const fs = require('fs'), L = require('../../_source-models/tools/world/lib.cjs');
const SRC = L.ROOT + 'Hive/light/hive-detail.glb', OUT = L.ROOT + 'game/models/hive.glb', SHIFT = [-33.71, 0, -83.84];
const DROP = /^HIVE_(miami-context|site-road|West_approach)/;
(async () => {
  const io = await L.io(), doc = await io.read(SRC), root = doc.getRoot(), scene = root.listScenes()[0];
  let dropped = 0; root.listNodes().forEach(n => { if (DROP.test(n.getName())) { n.dispose(); dropped++; } });
  const wrap = doc.createNode('hive-game-plot').setTranslation(SHIFT);
  scene.listChildren().forEach(c => { scene.removeChild(c); wrap.addChild(c); }); scene.addChild(wrap);
  const EX = L.ROOT + 'game/markup/hive-extras-capture.glb';
  if (fs.existsSync(EX)) { const ex = await io.read(EX), gr = ex.getRoot().listNodes().find(n => n.getName() === 'game-root'); gr.setTranslation(SHIFT);   // capture vertices are in page coordinates
    const map = L.fn.mergeDocuments(doc, ex), exScene = map.get(ex.getRoot().listScenes()[0]);
    exScene.listChildren().forEach(c => { exScene.removeChild(c); scene.addChild(c); }); exScene.dispose(); console.log('merged the page extras'); }
  // the page's site paving runs out to its own (Miami) streets: trim this flat ground plate to Hive's plot (the old site ground's
  // extent, model coordinates); buildings are never touched
  const PLOT = [-145, -116, 146, 111];
  root.listNodes().filter(n => n.getName() === 'projectHive site paving' && n.getMesh()).forEach(n => { const M = n.getWorldMatrix();
    n.getMesh().listPrimitives().forEach(p => { const a = p.getAttribute('POSITION').getArray(), I = p.getIndices(), ix = I.getArray(), keep = [];
      const wx = i => M[0]*a[i*3] + M[4]*a[i*3+1] + M[8]*a[i*3+2] + M[12], wz = i => M[2]*a[i*3] + M[6]*a[i*3+1] + M[10]*a[i*3+2] + M[14];
      for (let t = 0; t < ix.length; t += 3) { const cx = (wx(ix[t]) + wx(ix[t+1]) + wx(ix[t+2])) / 3, cz = (wz(ix[t]) + wz(ix[t+1]) + wz(ix[t+2])) / 3;
        if (cx > PLOT[0] && cx < PLOT[2] && cz > PLOT[1] && cz < PLOT[3]) keep.push(ix[t], ix[t+1], ix[t+2]); }
      I.setArray(new Uint32Array(keep)); console.log('site paving', ix.length / 3, '->', keep.length / 3, 'triangles'); }); });
  // loose flat scraps of the page's export lying wholly outside the plot (one sat on the river, baked black): dropped whole
  root.listNodes().filter(n => /^HIVE_/.test(n.getName()) && n.getMesh()).forEach(n => { const M = n.getWorldMatrix();
    n.getMesh().listPrimitives().forEach(p => { const a = p.getAttribute('POSITION').getArray(), I = p.getIndices(); if (!I) return; const ix = I.getArray(), nv = a.length / 3;
      const w = i => [M[0]*a[i*3] + M[4]*a[i*3+1] + M[8]*a[i*3+2] + M[12], M[1]*a[i*3] + M[5]*a[i*3+1] + M[9]*a[i*3+2] + M[13], M[2]*a[i*3] + M[6]*a[i*3+1] + M[10]*a[i*3+2] + M[14]];
      const par = Int32Array.from({length: nv}, (_, i) => i), f = x => { while (par[x] !== x) { par[x] = par[par[x]]; x = par[x]; } return x; }, key = new Map();
      for (let i = 0; i < nv; i++) { const q = w(i), k = q.map(v => Math.round(v * 100)).join(','); const r = key.get(k); if (r === undefined) key.set(k, i); else par[f(i)] = f(r); }
      for (let t = 0; t < ix.length; t += 3) { par[f(ix[t+1])] = f(ix[t]); par[f(ix[t+2])] = f(ix[t]); }
      const bb = new Map(); for (let i = 0; i < nv; i++) { const r = f(i), q = w(i), b = bb.get(r) || [1e9, 1e9, 1e9, -1e9, -1e9, -1e9]; for (let k = 0; k < 3; k++) { b[k] = Math.min(b[k], q[k]); b[k+3] = Math.max(b[k+3], q[k]); } bb.set(r, b); }
      const out = (b) => b[4] - b[1] < 2 && (b[3] < PLOT[0] || b[0] > PLOT[2] || b[5] < PLOT[1] || b[2] > PLOT[3]);
      const keep = []; let gone = 0; for (let t = 0; t < ix.length; t += 3) { if (out(bb.get(f(ix[t])))) gone++; else keep.push(ix[t], ix[t+1], ix[t+2]); }
      if (gone) { I.setArray(new Uint32Array(keep)); console.log(n.getName(), 'loose flat pieces outside the plot:', gone, 'triangles'); } }); });
  await doc.transform(L.fn.unpartition(), L.fn.prune(), L.fn.meshopt({encoder: L.mo.MeshoptEncoder, level: 'medium'}));
  const bin = await io.writeBinary(doc); fs.writeFileSync(OUT, bin);
  const bb = L.fn.getBounds(scene), tris = root.listMeshes().reduce((s, m) => s + m.listPrimitives().reduce((q, p) => q + (p.getIndices() ? p.getIndices().getCount() / 3 : 0), 0), 0);
  const mf = L.ROOT + 'game/models/manifest.json', man = JSON.parse(fs.readFileSync(mf, 'utf8').replace(/^﻿/, ''));
  man.hive = Object.assign({}, man.hive, { w: +(bb.max[0] - bb.min[0]).toFixed(1), d: +(bb.max[2] - bb.min[2]).toFixed(1), tris: Math.round(tris), kb: Math.round(bin.length / 1024),
    textures: root.listTextures().length, source: 'Hive page model (Hive/light/hive-detail.glb)' });
  fs.writeFileSync(mf, JSON.stringify(man, null, 1));
  console.log('dropped', dropped, 'nodes; wrote', OUT, man.hive.kb, 'KB', man.hive.tris, 'tris; bounds', bb.min.map(v => v.toFixed(1)).join(','), '|', bb.max.map(v => v.toFixed(1)).join(','));
})().catch(e => { console.error(e); process.exit(1); });
