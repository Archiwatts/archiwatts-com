// Light copies of the game's project models for phones: same parts, same names and materials (nothing cut away), fewer triangles
// (meshoptimizer, within a small error) and 512 px WebP textures. Writes game/models/phone/<slug>.glb and records phoneKb / phoneTris
// in models/manifest.json; the game loads these when the screen is small or touch-only.
// Run: node make-phone-models.cjs [slug ...]   (PHONE_ERR=0.03 allows 3 cm of simplification error, e.g. for the dense Hive page model)
const fs = require('fs'), path = require('path'), L = require('../../_source-models/tools/world/lib.cjs');
const { createRequire } = require('module');
const req = createRequire('C:/Users/herna/Documents/Codex/2026-10-17/files-mentioned-by-the-user-update/work/model-tools/x.js');
const sharp = req('sharp');
const DIR = L.ROOT + 'game/models/', OUT = DIR + 'phone/';
const BUDGET = +(process.env.PHONE_BUDGET || 200000), FLOOR = +(process.env.PHONE_FLOOR || .15), ERROR_M = +(process.env.PHONE_ERR || .01);   // triangles a model aims for; never below 15% of the original; no surface moves more than 1 cm (thin plates such as solar panels keep both faces)
// meshoptimizer with an ABSOLUTE error (metres in the world): a relative error lets thin parts spread over a big mesh (a roof of solar
// panels, louvres) collapse into shards. Open edges stay locked so neighbouring meshes keep meeting.
function simplifyAbs(doc, ratio){
  const S = L.mo.MeshoptSimplifier, scale = new Map();
  doc.getRoot().listScenes()[0].traverse(n => { const me = n.getMesh(); if (!me) return; const m = n.getWorldMatrix();
    const s = Math.max(Math.hypot(m[0], m[1], m[2]), Math.hypot(m[4], m[5], m[6]), Math.hypot(m[8], m[9], m[10])) || 1; scale.set(me, Math.max(scale.get(me) || 0, s)); });
  doc.getRoot().listMeshes().forEach(me => me.listPrimitives().forEach(p => {
    const I = p.getIndices(), P = p.getAttribute('POSITION'); if (!I || !P || p.getMode() !== 4) return;
    const idx = Uint32Array.from(I.getArray()), pos = Float32Array.from(P.getArray()), target = Math.floor(idx.length * ratio / 3) * 3;
    if (idx.length < 600) return;
    const [out] = S.simplify(idx, pos, 3, target, ERROR_M / (scale.get(me) || 1), (process.env.PHONE_UNLOCK ? ['ErrorAbsolute'] : ['LockBorder', 'ErrorAbsolute']));
    if (out.length >= idx.length) return;
    p.setIndices(doc.createAccessor().setType('SCALAR').setArray(P.getCount() > 65535 ? out : Uint16Array.from(out)).setBuffer(I.getBuffer()));
    L.fn.compactPrimitive(p);
  }));
}
(async () => {
  fs.mkdirSync(OUT, {recursive: true});
  const io = await L.io();
  const man = JSON.parse(fs.readFileSync(DIR + 'manifest.json', 'utf8').replace(/^\uFEFF/, ''));
  const args = process.argv.slice(2), list = args.length ? args : Object.keys(man).filter(k => !k.startsWith('__'));
  for (const slug of list) {
    const f = DIR + slug + '.glb'; if (!fs.existsSync(f)) continue;
    const doc = await io.read(f), extra = !man[slug], m = man[slug] || {tris: doc.getRoot().listMeshes().reduce((n, me) => n + me.listPrimitives().reduce((k, p) => k + (p.getIndices() ? p.getIndices().getCount() : p.getAttribute('POSITION').getCount()) / 3, 0), 0)}, ratio = Math.max(FLOOR, Math.min(1, BUDGET / Math.max(1, m.tris)));
    // no vertex normals: hard edges split every corner and stop the simplifier. The game draws these flat-shaded (normals from the
    // screen derivatives, exact for architecture); texture coordinates stay only where a material has a texture
    await doc.transform(L.fn.dequantize());
    doc.getRoot().listMeshes().forEach(me => me.listPrimitives().forEach(p => { const mat = p.getMaterial();
      const tex = mat && (mat.getBaseColorTexture() || mat.getNormalTexture() || mat.getEmissiveTexture() || mat.getMetallicRoughnessTexture() || mat.getOcclusionTexture());
      ['NORMAL', 'TANGENT', ...(tex ? [] : ['TEXCOORD_0', 'TEXCOORD_1'])].forEach(k => { if (p.getAttribute(k)) p.setAttribute(k, null); }); }));
    await doc.transform(L.fn.weld());
    if (ratio < 1) simplifyAbs(doc, ratio);
    if (doc.getRoot().listTextures().length) await doc.transform(L.fn.textureCompress({encoder: sharp, targetFormat: 'webp', resize: [512, 512], quality: 80}));
    await doc.transform(L.fn.prune(), L.fn.meshopt({encoder: L.mo.MeshoptEncoder, level: 'medium'}));
    let tris = 0; doc.getRoot().listMeshes().forEach(me => me.listPrimitives().forEach(p => { const i = p.getIndices(); tris += (i ? i.getCount() : p.getAttribute('POSITION').getCount()) / 3; }));
    const bin = await io.writeBinary(doc); fs.writeFileSync(OUT + slug + '.glb', bin);
    m.phoneKb = Math.round(bin.length / 1024); m.phoneTris = Math.round(tris);
    console.log(slug.padEnd(26), 'tris', m.tris, '->', m.phoneTris, ' kb', m.kb, '->', m.phoneKb);
    if (!extra) fs.writeFileSync(DIR + 'manifest.json', JSON.stringify(man, null, 1));   // extra files (moe-site) are not projects: no manifest entry
  }
})().catch(e => { console.error(e); process.exit(1); });
