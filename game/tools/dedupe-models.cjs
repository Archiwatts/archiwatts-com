// Remove geometry that is in a game model twice ("the site copy-pasted on top of itself"): a triangle whose three corners
// match another triangle's to 1 cm, in any mesh of the same model, is dropped (the first copy stays, opaque before glass).
// Run: node dedupe-models.cjs [--write] [slug ...]   (without --write it only reports)
const fs = require('fs'), L = require('../../_source-models/tools/world/lib.cjs');
const DIR = process.env.DIR || (L.ROOT + 'game/models/'), WRITE = process.argv.includes('--write');
(async () => {
  const io = await L.io();
  const man = JSON.parse(fs.readFileSync(DIR + 'manifest.json', 'utf8').replace(/^﻿/, ''));
  const slugs = process.argv.slice(2).filter(a => !a.startsWith('--')); const list = slugs.length ? slugs : Object.keys(man).filter(k => !k.startsWith('__'));
  for (const slug of list) {
    const f = DIR + slug + '.glb'; if (!fs.existsSync(f)) continue;
    try {
    const doc = await io.read(f); await doc.transform(L.fn.dequantize());
    const root = doc.getRoot(), scene = root.listScenes()[0], items = [];
    scene.traverse(n => { const m = n.getMesh(); if (m) m.listPrimitives().forEach(p => { const mn = (p.getMaterial() && p.getMaterial().getName()) || ''; items.push({n, p, m: n.getWorldMatrix(), glass: /glass|glaz/i.test(mn) ? 2 : /solarworld iron|frame/i.test(mn) ? 1 : 0}); }); });   // a panel face that coincides with its frame stays the panel
    items.sort((a, b) => a.glass - b.glass);   // opaque copies win, then panels over their frames
    const seen = new Set(); let tot = 0, dup = 0;
    for (const it of items) {
      const a = it.p.getAttribute('POSITION').getArray(), I = it.p.getIndices(), ia = I ? I.getArray() : null, cnt = ia ? ia.length : a.length / 3, m = it.m, keep = [];
      const W = i => [m[0]*a[i] + m[4]*a[i+1] + m[8]*a[i+2] + m[12], m[1]*a[i] + m[5]*a[i+1] + m[9]*a[i+2] + m[13], m[2]*a[i] + m[6]*a[i+1] + m[10]*a[i+2] + m[14]];
      for (let t = 0; t + 2 < cnt; t += 3) {
        const v = [0, 1, 2].map(k => W((ia ? ia[t + k] : t + k) * 3).map(c => Math.round(c * 100)).join(',')).sort().join('|');
        tot++; if (seen.has(v)) { dup++; continue; } seen.add(v); keep.push(ia ? ia[t] : t, ia ? ia[t+1] : t+1, ia ? ia[t+2] : t+2);
      }
      if (WRITE && keep.length !== cnt) { const big = a.length / 3 > 65535; it.p.setIndices(doc.createAccessor().setType('SCALAR').setArray(big ? new Uint32Array(keep) : new Uint16Array(keep)).setBuffer(root.listBuffers()[0])); }
    }
    console.log(slug.padEnd(26), 'triangles', tot, 'duplicates', dup, (100 * dup / Math.max(1, tot)).toFixed(1) + '%');
    if (WRITE && dup) {
      await doc.transform(L.fn.prune(), L.fn.meshopt({encoder: L.mo.MeshoptEncoder, level: 'medium'}));
      const bin = await io.writeBinary(doc); fs.writeFileSync(f, bin); man[slug].kb = Math.round(bin.length / 1024); man[slug].tris = tot - dup;
      fs.writeFileSync(DIR + 'manifest.json', JSON.stringify(man, null, 1));
    }
    } catch (e) { console.log(slug, 'skipped:', e.message); }
  }
})().catch(e => { console.error(e); process.exit(1); });
