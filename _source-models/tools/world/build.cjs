// Builds light stand-ins of the real site models for the combined world mock:
// crop each model to a piece of its site, bake to world coordinates (metres), grey the context, one water colour, simplify, meshopt-compress.
const fs = require('fs');
const L = require('./lib.cjs');
const OUT = L.ROOT + '_world-mock/models/';
const lin = h => [(h >> 16) & 255, (h >> 8) & 255, h & 255].map(c => { c /= 255; return c <= .04045 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4); }).concat(1);
const WATER = /water/i, CONTEXT = /context|team buildings/i, GROUND = /landscape|field|road|paving|terrain|ground|paths|site_line|bank|spring_bed|planting/i;

// rect: [x0, z0, x1, z1] in model metres; around: node-name pattern whose bounds (+ margin) define the piece; sea: sit the piece's water at sea level
const CFG = {
  // square: half-size (m) of a square piece centred on the project, wide enough for the city sites to overlap and blend in the world
  'hive': { rect: [-205, -85, 268, 232], square: 340, sea: true, budget: 230000 },
  'phalanstery': { rect: [-520, -520, 520, 520], margin: 0, budget: 170000 },
  'tranquil-river': { sea: true, budget: 0 },
  'net-zero-school': { rect: [8, -420, 400, 75], square: 340, budget: 230000 },
  'venice-apartments': { around: /^Main apartment$/, margin: 420, island: { seed: /^Main apartment$/, erode: 2 }, sea: true, dropWater: true, budget: 260000 },
  'allure-waterways': { y0: 9, budget: 110000, ship: true },
  'wheels-on-water': { y0: 1, budget: 60000, ship: true },
  'north-beach-youth-center': { around: /^Youth center/, square: 290, budget: 0 },
  'museum-of-emotions': { rect: [-125, -125, 125, 125], margin: 0, budget: 90000 },
  'museum-study-2': { around: /^(Plaster|Dark timber)$/, margin: 90, budget: 70000 },
  'museum-study-3': { around: /^(Warm plaster|Stone|Metal)$/, margin: 60, budget: 70000 },
  // full-quality page models for the isolated 3D pages (no triangle budget)
  // V1's IFC export left out the linked London site model; V2's IFC has it in the same coordinates (Layer_water matches exactly), so V1 borrows
  // V2's city as context (extra), minus anything standing inside V1's own tower footprint (clear: metres round the 'around' bounds)
  'london-page-1': { src: 'london-1', out: 'interactive/london-vertical-farm-v1/model.glb', around: /^(CLT Wood|white trim -- wood|white stuc -- wood)$/, square: 300, sea: true, skip: /^(Default Form|Analytical Floor Surface|Default Mass Floor)$/, context: /^(DefaultMaterial|IfcSite)$/, contextColor: 0xcfd2d6, budget: 1200000, normals: true,
    extra: { src: 'london-2', take: /^(DefaultMaterial|IfcSite)$/, clear: 4, noClamp: true, clearOver: true }, waterLift: .25 },
  'london-page-2': { src: 'london-2', out: 'interactive/london-vertical-farm-v2/model.glb', around: /^(Glass walls|Aluminum|Default Floor)$/, square: 300, sea: true, skip: /^(Default Form|Default Mass Floor|Glass, Clear Glazing|Base|Analytical Floor Surface)$/, context: /^(Analytical Floor Surface|DefaultMaterial|IfcSite)$/, contextColor: 0xcfd2d6, budget: 0, normals: true },
  'london-1': { around: /^(CLT Wood|white trim -- wood|white stuc -- wood)$/, square: 220, sea: true, skip: /^(Default Form|Analytical Floor Surface|Default Mass Floor)$/, context: /^(DefaultMaterial|IfcSite)$/, contextColor: 0xcfd2d6, budget: 220000 },
  'london-2': { around: /^(Glass walls|Aluminum|Default Floor)$/, square: 240, sea: true, skip: /^(Default Form|Default Mass Floor|Glass, Clear Glazing|Base|Analytical Floor Surface)$/, context: /^(Analytical Floor Surface|DefaultMaterial|IfcSite)$/, contextColor: 0xcfd2d6, budget: 220000 }
};

(async () => {
  const io = await L.io(); fs.mkdirSync(OUT, { recursive: true });
  const manifest = fs.existsSync(OUT + 'manifest.json') ? JSON.parse(fs.readFileSync(OUT + 'manifest.json', 'utf8')) : {};
  const todo = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(CFG);
  for (const slug of todo) {
    const cfg = CFG[slug], t0 = Date.now();
    const doc = await io.readBinary(L.bytes(cfg.src || slug)); await doc.transform(L.fn.dequantize());
    const root = doc.getRoot(), scene = root.listScenes()[0];
    const nodes = []; scene.traverse(n => nodes.push(n));
    const full = (n) => { const a = []; for (let p = n; p && p.getName; p = p.getParentNode ? p.getParentNode() : null) a.push(p.getName()); return a.join(' / '); };

    // piece rectangle
    let rect = cfg.rect ? cfg.rect.slice() : null;
    let aroundB = null;
    if (cfg.around) { let b = null; nodes.filter(n => cfg.around.test(n.getName())).forEach(n => { const nb = L.fn.getBounds(n); if (!isFinite(nb.min[0])) return; b = b ? [Math.min(b[0], nb.min[0]), Math.min(b[1], nb.min[2]), Math.max(b[2], nb.max[0]), Math.max(b[3], nb.max[2])] : [nb.min[0], nb.min[2], nb.max[0], nb.max[2]]; }); rect = b; }
    aroundB = rect ? rect.slice() : null;
    if (!rect) { const b = L.fn.getBounds(scene); rect = [b.min[0], b.min[2], b.max[0], b.max[2]]; }
    if (cfg.square) { const c = [(rect[0] + rect[2]) / 2, (rect[1] + rect[3]) / 2]; rect = [c[0] - cfg.square, c[1] - cfg.square, c[0] + cfg.square, c[1] + cfg.square]; }
    const mg = cfg.margin || 0; rect = [rect[0] - mg, rect[1] - mg, rect[2] + mg, rect[3] + mg];
    // island: keep only the land that the seed node stands on. Rasterise everything that is not water, break the bridges
    // (erode), flood from the seed, grow back, and keep the triangles over that mask.
    let mask = null;
    if (cfg.island) {
      const C = 2, gw = Math.ceil((rect[2] - rect[0]) / C), gd = Math.ceil((rect[3] - rect[1]) / C), occ = new Uint8Array(gw * gd);
      const mark = (x, z) => { const i = Math.floor((x - rect[0]) / C), j = Math.floor((z - rect[1]) / C); if (i >= 0 && j >= 0 && i < gw && j < gd) occ[j * gw + i] = 1; };
      for (const node of nodes) { const mesh = node.getMesh(); if (!mesh) continue; const m = node.getWorldMatrix(), nm = full(node);
        for (const prim of mesh.listPrimitives()) { if (prim.getMode() !== 4) continue; const mat = prim.getMaterial(); if (WATER.test(nm + ' / ' + (mat ? mat.getName() : ''))) continue;
          const pa = prim.getAttribute('POSITION').getArray(), I = prim.getIndices(), ia = I ? I.getArray() : null, count = ia ? ia.length : pa.length / 3;
          const X = v => m[0] * pa[v * 3] + m[4] * pa[v * 3 + 1] + m[8] * pa[v * 3 + 2] + m[12], Z = v => m[2] * pa[v * 3] + m[6] * pa[v * 3 + 1] + m[10] * pa[v * 3 + 2] + m[14];
          for (let i = 0; i + 2 < count; i += 3) { const a = ia ? ia[i] : i, b = ia ? ia[i + 1] : i + 1, c = ia ? ia[i + 2] : i + 2, ax = X(a), az = Z(a), bx = X(b), bz = Z(b), qx = X(c), qz = Z(c);
            if (Math.max(ax, bx, qx) < rect[0] || Math.min(ax, bx, qx) > rect[2] || Math.max(az, bz, qz) < rect[1] || Math.min(az, bz, qz) > rect[3]) continue;
            const n = Math.min(160, Math.ceil(Math.max(Math.hypot(bx - ax, bz - az), Math.hypot(qx - ax, qz - az), Math.hypot(qx - bx, qz - bz)) / (C * .7)));
            for (let u = 0; u <= n; u++) for (let v = 0; v <= n - u; v++) { const s = u / (n || 1), t = v / (n || 1); mark(ax + (bx - ax) * s + (qx - ax) * t, az + (bz - az) * s + (qz - az) * t); } } } }
      const morph = (src, r, grow) => { const out = new Uint8Array(gw * gd); for (let j = 0; j < gd; j++) for (let i = 0; i < gw; i++) { let v = grow ? 0 : 1;
        for (let dj = -r; dj <= r && v !== (grow ? 1 : 0); dj++) for (let di = -r; di <= r; di++) { const ii = i + di, jj = j + dj, o = ii >= 0 && jj >= 0 && ii < gw && jj < gd ? src[jj * gw + ii] : 0; if (grow ? o : !o) { v = grow ? 1 : 0; break; } } out[j * gw + i] = v; } return out; };
      const er = morph(occ, cfg.island.erode || 2, false);
      let sb = null; nodes.filter(n => cfg.island.seed.test(n.getName())).forEach(n => { const nb = L.fn.getBounds(n); if (isFinite(nb.min[0])) sb = nb; });
      let si = Math.floor(((sb.min[0] + sb.max[0]) / 2 - rect[0]) / C), sj = Math.floor(((sb.min[2] + sb.max[2]) / 2 - rect[1]) / C);
      if (!er[sj * gw + si]) { let bd = 1e9, bi = si, bj = sj; for (let j = 0; j < gd; j++) for (let i = 0; i < gw; i++) if (er[j * gw + i]) { const d = (i - si) ** 2 + (j - sj) ** 2; if (d < bd) { bd = d; bi = i; bj = j; } } si = bi; sj = bj; }
      const fl = new Uint8Array(gw * gd), st = [sj * gw + si]; fl[st[0]] = 1;
      while (st.length) { const k = st.pop(), i = k % gw, j = (k - i) / gw; for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const ii = i + di, jj = j + dj; if (ii < 0 || jj < 0 || ii >= gw || jj >= gd) continue; const kk = jj * gw + ii; if (er[kk] && !fl[kk]) { fl[kk] = 1; st.push(kk); } } }
      const land = morph(fl, (cfg.island.erode || 2) + 1, true); let i0 = gw, i1 = 0, j0 = gd, j1 = 0, cells = 0;
      for (let j = 0; j < gd; j++) for (let i = 0; i < gw; i++) if (land[j * gw + i]) { cells++; if (i < i0) i0 = i; if (i > i1) i1 = i; if (j < j0) j0 = j; if (j > j1) j1 = j; }
      const r0 = rect.slice(); mask = (x, z) => { const i = Math.floor((x - r0[0]) / C), j = Math.floor((z - r0[1]) / C); return i >= 0 && j >= 0 && i < gw && j < gd && land[j * gw + i] === 1; };
      rect = [r0[0] + i0 * C, r0[1] + j0 * C, r0[0] + (i1 + 1) * C, r0[1] + (j1 + 1) * C];
      console.log('  island:', Math.round(rect[2] - rect[0]) + ' x ' + Math.round(rect[3] - rect[1]) + ' m,', Math.round(cells * C * C / 1e4 * 10) / 10 + ' ha, touches search edge:', i0 === 0 || j0 === 0 || i1 === gw - 1 || j1 === gd - 1);
    }
    const cx = (rect[0] + rect[2]) / 2, cz = (rect[1] + rect[3]) / 2;

    // context borrowed from another source model in the same coordinates (cfg.extra)
    const extraNodes = new Set(); let extraTris = 0, extraCleared = 0;
    if (cfg.extra) { const xd = await io.readBinary(L.bytes(cfg.extra.src)); await xd.transform(L.fn.dequantize()); xd.getRoot().listScenes()[0].traverse(n => extraNodes.add(n)); }
    // waterCut: the borrowed site's flat ground may be drawn over this model's river; rasterise this model's water surface (2 m cells)
    // and drop borrowed ground triangles (flat, low) that lie mostly over it, so the river shows again
    let overWater = null;
    if (cfg.extra && cfg.extra.waterCut) {
      const C = 2, r0 = rect.slice(), gw = Math.ceil((r0[2] - r0[0]) / C), gd = Math.ceil((r0[3] - r0[1]) / C), wm = new Uint8Array(gw * gd);
      for (const node of nodes) { const mesh = node.getMesh(); if (!mesh) continue; const m = node.getWorldMatrix(), nm = full(node);
        for (const prim of mesh.listPrimitives()) { const mat = prim.getMaterial(); if (prim.getMode() !== 4 || !WATER.test(nm + ' / ' + (mat ? mat.getName() : ''))) continue;
          const pa = prim.getAttribute('POSITION').getArray(), I = prim.getIndices(), ia = I ? I.getArray() : null, count = ia ? ia.length : pa.length / 3;
          const W = v => [m[0] * pa[v * 3] + m[4] * pa[v * 3 + 1] + m[8] * pa[v * 3 + 2] + m[12], m[1] * pa[v * 3] + m[5] * pa[v * 3 + 1] + m[9] * pa[v * 3 + 2] + m[13], m[2] * pa[v * 3] + m[6] * pa[v * 3 + 1] + m[10] * pa[v * 3 + 2] + m[14]];
          for (let i = 0; i + 2 < count; i += 3) { const A = W(ia ? ia[i] : i), B = W(ia ? ia[i + 1] : i + 1), Q = W(ia ? ia[i + 2] : i + 2);
            const ux = B[0] - A[0], uy = B[1] - A[1], uz = B[2] - A[2], vx = Q[0] - A[0], vy = Q[1] - A[1], vz = Q[2] - A[2], ny = uz * vx - ux * vz, len = Math.hypot(uy * vz - uz * vy, ny, ux * vy - uy * vx);
            if (!len || Math.abs(ny) / len < .95 || Math.max(A[1], B[1], Q[1]) < -3) continue;   // the top of the water only
            const n = Math.min(400, Math.ceil(Math.max(Math.hypot(ux, uz), Math.hypot(vx, vz), Math.hypot(Q[0] - B[0], Q[2] - B[2])) / (C * .7)));
            for (let u = 0; u <= n; u++) for (let v = 0; v <= n - u; v++) { const s2 = u / (n || 1), t = v / (n || 1), x = A[0] + ux * s2 + vx * t, z = A[2] + uz * s2 + vz * t, gi = Math.floor((x - r0[0]) / C), gj = Math.floor((z - r0[1]) / C); if (gi >= 0 && gj >= 0 && gi < gw && gj < gd) wm[gj * gw + gi] = 1; } } } }
      const at = (x, z) => { const gi = Math.floor((x - r0[0]) / C), gj = Math.floor((z - r0[1]) / C); return gi >= 0 && gj >= 0 && gi < gw && gj < gd && wm[gj * gw + gi] === 1; };
      overWater = (a, b, c) => { let w = 0, k = 0; for (let u = 0; u <= 4; u++) for (let v = 0; v <= 4 - u; v++) { const s2 = u / 4, t = v / 4; k++; if (at(a[0] + (b[0] - a[0]) * s2 + (c[0] - a[0]) * t, a[2] + (b[2] - a[2]) * s2 + (c[2] - a[2]) * t)) w++; } return w / k > .5; };
      let cells = 0; wm.forEach(v => cells += v); console.log('  water mask:', Math.round(cells * C * C / 1e4 * 10) / 10, 'ha');
    }
    let extraWater = 0;
    // clearOver: a borrowed building (a connected piece taller than 1.5 m) that stands anywhere on this model's own footprint is left
    // out whole, never sliced; flat ground stays. Footprint: this model's non-water triangles above 0.5 m, 2 m cells
    let onOwn = null, extraDropped = 0;
    if (cfg.extra && cfg.extra.clearOver) {
      const C = 2, r0 = rect.slice(), gw = Math.ceil((r0[2] - r0[0]) / C), gd = Math.ceil((r0[3] - r0[1]) / C), fm = new Uint8Array(gw * gd);
      for (const node of nodes) { const mesh = node.getMesh(); if (!mesh) continue; const m = node.getWorldMatrix(), nm = full(node);
        for (const prim of mesh.listPrimitives()) { const mat = prim.getMaterial(), mn = mat ? mat.getName() : ''; if (prim.getMode() !== 4 || WATER.test(nm + ' / ' + mn) || (cfg.skip && cfg.skip.test(mn))) continue;
          const pa = prim.getAttribute('POSITION').getArray(), I = prim.getIndices(), ia = I ? I.getArray() : null, count = ia ? ia.length : pa.length / 3;
          for (let i = 0; i < count; i++) { const v = ia ? ia[i] : i, x = m[0] * pa[v * 3] + m[4] * pa[v * 3 + 1] + m[8] * pa[v * 3 + 2] + m[12], y = m[1] * pa[v * 3] + m[5] * pa[v * 3 + 1] + m[9] * pa[v * 3 + 2] + m[13], z = m[2] * pa[v * 3] + m[6] * pa[v * 3 + 1] + m[10] * pa[v * 3 + 2] + m[14];
            if (y < .5) continue; const gi = Math.floor((x - r0[0]) / C), gj = Math.floor((z - r0[1]) / C); if (gi >= 0 && gj >= 0 && gi < gw && gj < gd) fm[gj * gw + gi] = 1; } } }
      onOwn = (x, z) => { const gi = Math.floor((x - r0[0]) / C), gj = Math.floor((z - r0[1]) / C); return gi >= 0 && gj >= 0 && gi < gw && gj < gd && fm[gj * gw + gi] === 1; };
    }
    const clearR = cfg.extra && cfg.extra.clear != null && aroundB ? [aroundB[0] - cfg.extra.clear, aroundB[1] - cfg.extra.clear, aroundB[2] + cfg.extra.clear, aroundB[3] + cfg.extra.clear] : null;
    // gather triangles per output material, in world metres
    const groups = new Map(); const hist = new Map(), whist = new Map(); let waterArea = 0, waterY = 0;
    const group = (key, kind, color) => { if (!groups.has(key)) groups.set(key, { kind, color, pos: [], nrm: [], idx: [], n: 0, noNormals: false }); return groups.get(key); };
    for (const node of nodes.concat([...extraNodes])) {
      const mesh = node.getMesh(); if (!mesh) continue; const m = node.getWorldMatrix(), nm = full(node), isExtra = extraNodes.has(node);
      for (const prim of mesh.listPrimitives()) {
        if (prim.getMode() !== 4) continue;
        if (isExtra && !cfg.extra.take.test(prim.getMaterial() ? prim.getMaterial().getName() : '')) continue;
        const P = prim.getAttribute('POSITION'); if (!P) continue; const pa = P.getArray(), N = prim.getAttribute('NORMAL'), na = N ? N.getArray() : null;
        const I = prim.getIndices(), ia = I ? I.getArray() : null, count = ia ? ia.length : P.getCount();
        const mat = prim.getMaterial(), mname = mat ? mat.getName() : '', label = nm + ' / ' + mname;
        let dropTri = null;
        if (isExtra && onOwn) {   // connected pieces (vertices welded by position), dropped whole if they stand on this model's footprint
          const key = new Map(), par = new Int32Array(P.getCount()); for (let v = 0; v < par.length; v++) { const k = Math.round(pa[v * 3] * 100) + ',' + Math.round(pa[v * 3 + 1] * 100) + ',' + Math.round(pa[v * 3 + 2] * 100); const f = key.get(k); par[v] = f === undefined ? (key.set(k, v), v) : f; }
          const find = v => { while (par[v] !== v) { par[v] = par[par[v]]; v = par[v]; } return v; };
          for (let i = 0; i + 2 < count; i += 3) { const a = find(ia ? ia[i] : i), b = find(ia ? ia[i + 1] : i + 1), c = find(ia ? ia[i + 2] : i + 2); par[b] = a; par[find(c)] = a; }
          const lo = new Map(), hi = new Map(), hit = new Set(); const WX = v => m[0] * pa[v * 3] + m[4] * pa[v * 3 + 1] + m[8] * pa[v * 3 + 2] + m[12], WY = v => m[1] * pa[v * 3] + m[5] * pa[v * 3 + 1] + m[9] * pa[v * 3 + 2] + m[13], WZ = v => m[2] * pa[v * 3] + m[6] * pa[v * 3 + 1] + m[10] * pa[v * 3 + 2] + m[14];
          const tc = new Int32Array(count / 3);
          for (let i = 0; i + 2 < count; i += 3) { const a = ia ? ia[i] : i, b = ia ? ia[i + 1] : i + 1, c = ia ? ia[i + 2] : i + 2, r = find(a); tc[i / 3] = r;
            const y0 = Math.min(WY(a), WY(b), WY(c)), y1 = Math.max(WY(a), WY(b), WY(c)); lo.set(r, Math.min(lo.has(r) ? lo.get(r) : 1e9, y0)); hi.set(r, Math.max(hi.has(r) ? hi.get(r) : -1e9, y1));
            if (onOwn((WX(a) + WX(b) + WX(c)) / 3, (WZ(a) + WZ(b) + WZ(c)) / 3)) hit.add(r); }
          const drop = new Set(); hit.forEach(r => { if (hi.get(r) - lo.get(r) > 1.5) drop.add(r); });
          if (drop.size) { dropTri = t => drop.has(tc[t]); extraDropped += drop.size; }
        }
        if (!isExtra && cfg.skip && cfg.skip.test(mname)) continue;
        const own = /main apartment|youth center/i.test(nm);   // the project's own parts can share a material named after the context
        const kind = isExtra ? 'context' : WATER.test(label) ? 'water' : (own ? false : (CONTEXT.test(label) || (cfg.context && cfg.context.test(mname)))) ? 'context' : cfg.ship ? 'project' : GROUND.test(label) ? 'ground' : 'project';
        if (kind === 'water' && cfg.dropWater) {
          for (let i = 0; i + 2 < count; i += 30) { const a = (ia ? ia[i] : i) * 3; const x = m[0] * pa[a] + m[4] * pa[a + 1] + m[8] * pa[a + 2] + m[12], y = m[1] * pa[a] + m[5] * pa[a + 1] + m[9] * pa[a + 2] + m[13]; waterArea += 1; waterY += y; }
          continue;
        }
        const g = kind === 'water' ? group('water', 'water', lin(0x6f9bb3)) : kind === 'context' ? group('context:' + (mname || 'none'), 'context', cfg.contextColor ? lin(cfg.contextColor) : mat ? mat.getBaseColorFactor().slice() : lin(0xb9bcc2)) /* keeps its own colour; the page can grey it */ : group((kind === 'ground' ? 'ground:' : 'project:') + mname, kind, mat ? mat.getBaseColorFactor().slice() : [1, 1, 1, 1]);
        if (!na) g.noNormals = true;
        const nv = P.getCount(), wp = new Float32Array(nv * 3);
        for (let v = 0; v < nv; v++) { const x = pa[v * 3], y = pa[v * 3 + 1], z = pa[v * 3 + 2]; wp[v * 3] = m[0] * x + m[4] * y + m[8] * z + m[12]; wp[v * 3 + 1] = m[1] * x + m[5] * y + m[9] * z + m[13]; wp[v * 3 + 2] = m[2] * x + m[6] * y + m[10] * z + m[14]; }
        const remap = new Int32Array(nv).fill(-1); const base = g.n;
        for (let i = 0; i + 2 < count; i += 3) {
          const a = ia ? ia[i] : i, b = ia ? ia[i + 1] : i + 1, c = ia ? ia[i + 2] : i + 2;
          if (dropTri && dropTri(i / 3)) continue;
          const ax = wp[a * 3], ay = wp[a * 3 + 1], az = wp[a * 3 + 2], bx = wp[b * 3], by = wp[b * 3 + 1], bz = wp[b * 3 + 2], qx = wp[c * 3], qy = wp[c * 3 + 1], qz = wp[c * 3 + 2];
          const mx = (ax + bx + qx) / 3, mz = (az + bz + qz) / 3;
          if (mx < rect[0] || mx > rect[2] || mz < rect[1] || mz > rect[3]) {
            // a big triangle (ground, water) that reaches into the piece is kept too and clamped to the edge below, or it leaves a hole
            const x0 = Math.min(ax, bx, qx), x1 = Math.max(ax, bx, qx), z0 = Math.min(az, bz, qz), z1 = Math.max(az, bz, qz);
            if (isExtra && cfg.extra.noClamp) continue;   // borrowed ground: a clamped big triangle would be squashed over the river
            if (mask || Math.max(x1 - x0, z1 - z0) < 20 || x1 < rect[0] || x0 > rect[2] || z1 < rect[1] || z0 > rect[3]) continue;
          }
          if (mask && !mask(mx, mz)) continue;
          if (isExtra && clearR && mx > clearR[0] && mx < clearR[2] && mz > clearR[1] && mz < clearR[3]) { extraCleared++; continue; }
          const ux = bx - ax, uy = by - ay, uz = bz - az, vx = qx - ax, vy = qy - ay, vz = qz - az, nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, area = Math.hypot(nx, ny, nz) / 2;
          if (isExtra && overWater && Math.max(ay, by, qy) < 2 && area > 0 && Math.abs(ny) / (area * 2) > .9 && overWater([ax, ay, az], [bx, by, bz], [qx, qy, qz])) { extraWater++; continue; }
          if (isExtra) extraTris++;
          if (kind === 'water') { if (area > 0 && Math.abs(ny) / (area * 2) > .95) { const k = Math.round((ay + by + qy) / 3 * 4); whist.set(k, (whist.get(k) || 0) + area); } }
          else if (area > 0 && Math.abs(ny) / (area * 2) > .95) { const k = Math.round((ay + by + qy) / 3 * 4); hist.set(k, (hist.get(k) || 0) + area); }
          for (const v of [a, b, c]) {
            if (remap[v] < 0) { remap[v] = g.n++; g.pos.push(Math.min(rect[2], Math.max(rect[0], wp[v * 3])), wp[v * 3 + 1], Math.min(rect[3], Math.max(rect[1], wp[v * 3 + 2])));
              if (na) { const x = na[v * 3], y = na[v * 3 + 1], z = na[v * 3 + 2]; let X = m[0] * x + m[4] * y + m[8] * z, Y = m[1] * x + m[5] * y + m[9] * z, Z = m[2] * x + m[6] * y + m[10] * z; const l = Math.hypot(X, Y, Z) || 1; g.nrm.push(X / l, Y / l, Z / l); } else g.nrm.push(0, 1, 0); }
            g.idx.push(remap[v]);
          }
        }
        void base;
      }
    }
    let groundY = 0, best = 0; hist.forEach((a, k) => { if (a > best) { best = a; groundY = k / 4; } });
    // water level: the highest water surface that carries a real share of the water area (ignores the beds of water volumes)
    if (whist.size) { let mx = 0; whist.forEach(a => { if (a > mx) mx = a; }); let top = -1e9; whist.forEach((a, k) => { if (a >= mx * .3 && k / 4 > top) top = k / 4; }); waterArea = 1; waterY = top; }
    const wY = waterArea ? waterY / waterArea : null, seaBased = !!(cfg.sea && wY !== null);
    const y0 = cfg.y0 !== undefined ? cfg.y0 : seaBased ? wY : groundY;

    // rebuild the document from the gathered groups
    nodes.forEach(n => n.dispose()); root.listMeshes().forEach(m => m.dispose()); root.listTextures().forEach(t => t.dispose()); root.listMaterials().forEach(m => m.dispose());
    await doc.transform(L.fn.prune());
    const buffer = root.listBuffers()[0] || doc.createBuffer(); let tris = 0; const pb = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9];
    for (const [key, g] of groups) {
      if (!g.idx.length) continue;
      const pos = new Float32Array(g.pos); for (let i = 0; i < pos.length; i += 3) { pos[i] -= cx; pos[i + 1] -= y0; pos[i + 2] -= cz; if (g.kind === 'water' && cfg.waterLift && pos[i + 1] > -1) pos[i + 1] += cfg.waterLift;   /* the river's surface just above borrowed flat ground: it shows exactly along its own banks */ if (g.kind === 'project') { for (let k = 0; k < 3; k++) { pb[k] = Math.min(pb[k], pos[i + k]); pb[k + 3] = Math.max(pb[k + 3], pos[i + k]); } } }
      const prim = doc.createPrimitive().setAttribute('POSITION', doc.createAccessor().setType('VEC3').setArray(pos).setBuffer(buffer)).setIndices(doc.createAccessor().setType('SCALAR').setArray(new Uint32Array(g.idx)).setBuffer(buffer));
      if (g.noNormals && cfg.normals) {   // page models: area-weighted vertex normals, so the site viewer can light them without un-sharing vertices
        const nr = new Float32Array(pos.length), ix = g.idx;
        for (let i = 0; i < ix.length; i += 3) { const a = ix[i] * 3, b = ix[i + 1] * 3, c = ix[i + 2] * 3, ux = pos[b] - pos[a], uy = pos[b + 1] - pos[a + 1], uz = pos[b + 2] - pos[a + 2], vx = pos[c] - pos[a], vy = pos[c + 1] - pos[a + 1], vz = pos[c + 2] - pos[a + 2], nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; for (const k of [a, b, c]) { nr[k] += nx; nr[k + 1] += ny; nr[k + 2] += nz; } }
        for (let i = 0; i < nr.length; i += 3) { const l = Math.hypot(nr[i], nr[i + 1], nr[i + 2]) || 1; nr[i] /= l; nr[i + 1] /= l; nr[i + 2] /= l; }
        prim.setAttribute('NORMAL', doc.createAccessor().setType('VEC3').setArray(nr).setBuffer(buffer));
      }
      if (!g.noNormals) prim.setAttribute('NORMAL', doc.createAccessor().setType('VEC3').setArray(new Float32Array(g.nrm)).setBuffer(buffer));
      const c = g.color.slice(0, 3).concat(g.kind === 'project' || g.kind === 'ground' ? g.color[3] : 1);
      const mat = doc.createMaterial(key).setBaseColorFactor(c).setRoughnessFactor(.9).setMetallicFactor(0).setDoubleSided(true); if (c[3] < 1) mat.setAlphaMode('BLEND'); prim.setMaterial(mat);
      scene.addChild(doc.createNode(key).setMesh(doc.createMesh(key).addPrimitive(prim))); tris += g.idx.length / 3;
    }
    const before = tris; if (extraTris) { console.log('  extra context from', cfg.extra.src + ':', extraTris, 'tris kept,', extraCleared, 'cleared from the project footprint,', extraWater, 'ground tris cut over the river,', extraDropped, 'buildings left out whole where they stood on the project'); cfg.budget += extraTris; }
    if (cfg.budget && tris > cfg.budget) await doc.transform(L.fn.weld(), L.fn.simplify({ simplifier: L.mo.MeshoptSimplifier, ratio: cfg.budget / tris, error: .003 }));
    const count = () => { let t = 0; root.listMeshes().forEach(m => m.listPrimitives().forEach(p => t += p.getIndices().getCount() / 3)); return t; };
    tris = count();
    if (cfg.budget && tris > cfg.budget * 1.25) {
      // the simplifier stalls on models made of many loose parts: finish with vertex clustering on a grid sized to meet the budget (context twice as coarse)
      const prims = []; root.listMeshes().forEach(m => m.listPrimitives().forEach(p => prims.push({ p, coarse: /^(context|water)/.test(m.getName()) ? 2 : 1, pos: p.getAttribute('POSITION').getArray(), idx: p.getIndices().getArray() })));
      const cluster = (pr, cell, build) => {
        const c = cell * pr.coarse, map = new Map(), rm = new Int32Array(pr.pos.length / 3), sum = [], out = []; let n = 0;
        for (let v = 0; v < rm.length; v++) { const x = pr.pos[v * 3], y = pr.pos[v * 3 + 1], z = pr.pos[v * 3 + 2], key = Math.round(x / c) + ',' + Math.round(y / c) + ',' + Math.round(z / c); let id = map.get(key); if (id === undefined) { id = n++; map.set(key, id); if (build) sum.push(0, 0, 0, 0); } rm[v] = id; if (build) { sum[id * 4] += x; sum[id * 4 + 1] += y; sum[id * 4 + 2] += z; sum[id * 4 + 3]++; } }
        let t = 0; for (let i = 0; i < pr.idx.length; i += 3) { const a = rm[pr.idx[i]], b = rm[pr.idx[i + 1]], d = rm[pr.idx[i + 2]]; if (a === b || b === d || a === d) continue; t++; if (build) out.push(a, b, d); }
        if (!build) return t;
        const pos = new Float32Array(n * 3); for (let i = 0; i < n; i++) { pos[i * 3] = sum[i * 4] / sum[i * 4 + 3]; pos[i * 3 + 1] = sum[i * 4 + 1] / sum[i * 4 + 3]; pos[i * 3 + 2] = sum[i * 4 + 2] / sum[i * 4 + 3]; }
        return { pos, idx: new Uint32Array(out) };
      };
      let lo = .05, hi = 12; for (let it = 0; it < 9; it++) { const mid = Math.sqrt(lo * hi); let t = 0; prims.forEach(pr => t += cluster(pr, mid, false)); if (t > cfg.budget) lo = mid; else hi = mid; }
      prims.forEach(pr => { const r = cluster(pr, hi, true); const old = [pr.p.getAttribute('POSITION'), pr.p.getIndices(), pr.p.getAttribute('NORMAL')];
        pr.p.setAttribute('POSITION', doc.createAccessor().setType('VEC3').setArray(r.pos).setBuffer(buffer)).setIndices(doc.createAccessor().setType('SCALAR').setArray(r.idx).setBuffer(buffer)).setAttribute('NORMAL', null); old.forEach(a => a && a.dispose()); });
      const all = []; scene.traverse(n => all.push(n));
      all.forEach(n => { const m = n.getMesh(); if (m && m.listPrimitives().every(p => p.getIndices().getCount() === 0)) { m.listPrimitives().forEach(p => p.dispose()); m.dispose(); n.dispose(); } });
      await doc.transform(L.fn.prune());
      manifest.__cell = manifest.__cell || {}; manifest.__cell[slug] = +hi.toFixed(2); tris = count();
    }
    if (L.fn.meshopt) await doc.transform(L.fn.meshopt({ encoder: L.mo.MeshoptEncoder, level: 'medium' }));
    const bin = await io.writeBinary(doc); if (cfg.out) { fs.mkdirSync(require('path').dirname(L.ROOT + cfg.out), { recursive: true }); fs.writeFileSync(L.ROOT + cfg.out, bin); console.log(slug, '->', cfg.out, Math.round(tris), 'tris', Math.round(bin.length / 1024), 'KB, meshes', root.listMeshes().length); continue; } fs.writeFileSync(OUT + slug + '.glb', bin);
    manifest[slug] = { w: +(rect[2] - rect[0]).toFixed(1), d: +(rect[3] - rect[1]).toFixed(1), sea: seaBased, ground: +(groundY - y0).toFixed(2), tris: Math.round(tris), kb: Math.round(bin.length / 1024),
      project: pb[0] < 1e8 ? pb.map(v => +v.toFixed(1)) : null };
    console.log(slug, JSON.stringify(manifest[slug]), '| cropped', Math.round(before), '| water y', wY === null ? '-' : wY.toFixed(2), '| ground y', groundY, '|', ((Date.now() - t0) / 1000).toFixed(1) + 's');
    fs.writeFileSync(OUT + 'manifest.json', JSON.stringify(manifest, null, 1));
  }
})().catch(e => { console.error(e); process.exit(1); });

