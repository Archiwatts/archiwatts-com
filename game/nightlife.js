// Hidden Gems City: The Run. Night life: neon on the city's own buildings (storefront bands and blade signs on the street fronts,
// art-deco outlines along some rooflines, in Miami-Beach pastels) and a painted light map: a warm pool under every street lamp and a
// coloured spill under every sign. The ground, road and wall shaders read the map at night (index.html, nightLight), so a thousand
// lights cost one texture. By day the tubes read as coloured glass; at night they glow and bloom.
export function init(W){
  const {THREE, scene, city:C, TOP} = W; if (!C || !C.buildings || !W.NIGHTMAP) return;
  const R = (() => { let s = 2027; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
  const NEON = ['#ff2d95', '#22e6ff', '#b45cff', '#ff8a3d', '#3dffb4', '#ffe14d', '#ff5ec8'].map(c => new THREE.Color(c));

  // ---------- which building edges face a street ----------
  const CELL = 10, roadPts = new Map(), key = (x, z) => Math.floor(x / CELL) + ',' + Math.floor(z / CELL);
  (C.roads || []).filter(r => r.c !== 'site').forEach(r => { for (let i = 1; i < r.pts.length; i++){ const [ax, az] = r.pts[i-1], [bx, bz] = r.pts[i], L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.ceil(L / 3));
    for (let k = 0; k <= n; k++){ const x = ax + (bx - ax) * k / n, z = az + (bz - az) * k / n, kk = key(x, z); (roadPts.get(kk) || roadPts.set(kk, []).get(kk)).push(x, z); } } });
  const nearRoad = (x, z, r) => { const cx = Math.floor(x / CELL), cz = Math.floor(z / CELL);
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++){ const a = roadPts.get((cx + i) + ',' + (cz + j)); if (!a) continue;
      for (let k = 0; k < a.length; k += 2) if (Math.hypot(a[k] - x, a[k+1] - z) < r) return true; } return false; };

  // ---------- the tubes and signs (one instanced mesh: a unit box, scaled and turned per piece) ----------
  const tubes = [], signs = [];   // [x, y, z, yaw, length, height, depth, colour]
  for (const b of C.buildings){
    const P = b.pts, n = P.length, h = b.h || 10; if (n < 3) continue;
    let A = 0; for (let i = 0; i < n; i++){ const [x1, z1] = P[i], [x2, z2] = P[(i + 1) % n]; A += x1 * z2 - x2 * z1; }
    const out = A > 0 ? 1 : -1, deco = h > 7 && R() < .2, col = NEON[Math.floor(R() * NEON.length)];
    for (let i = 0; i < n; i++){
      const [x1, z1] = P[i], [x2, z2] = P[(i + 1) % n], dx = x2 - x1, dz = z2 - z1, L = Math.hypot(dx, dz); if (L < .5) continue;
      const ux = dx / L, uz = dz / L, nx = uz * out, nz = -ux * out, yaw = Math.atan2(-uz, ux), mx = (x1 + x2) / 2, mz = (z1 + z2) / 2;
      if (deco) tubes.push([mx + nx * .14, TOP + h - .55, mz + nz * .14, yaw, L + .1, .11, .11, col]);   // the roofline, all the way round
      if (L < 7 || !nearRoad(mx + nx * 7, mz + nz * 7, 7.5)) continue;
      if (R() < .42){ const c = NEON[Math.floor(R() * NEON.length)], f = .55 + R() * .3;   // storefront band over the shop windows
        tubes.push([mx + nx * .16, TOP + 3.35, mz + nz * .16, yaw, L * f, .12, .12, c]); signs.push([mx + nx * 3, mz + nz * 3, c, 5.5]); }
      if (h > 8 && R() < .3){ const c = NEON[Math.floor(R() * NEON.length)], t = (R() - .5) * L * .6, bx = mx + ux * t + nx * .55, bz = mz + uz * t + nz * .55;   // a blade sign standing off the wall
        tubes.push([bx, TOP + 5.6, bz, yaw + Math.PI / 2, .9, 3.2, .14, c]); signs.push([bx + nx * 2, bz + nz * 2, c, 4.5]); }
    }
  }
  const box = new THREE.BoxGeometry(1, 1, 1), mat = new THREE.MeshBasicMaterial({color:0xffffff, toneMapped:false});
  const mesh = new THREE.InstancedMesh(box, mat, Math.max(1, tubes.length)); mesh.userData.noCollide = true; mesh.frustumCulled = false;
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), Pv = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0);
  tubes.forEach(([x, y, z, yaw, l, hh, d, c], i) => { Q.setFromAxisAngle(Y, yaw); M.compose(Pv.set(x, y, z), Q, S.set(l, hh, d)); mesh.setMatrixAt(i, M); mesh.setColorAt(i, c); });
  mesh.count = tubes.length; scene.add(mesh);

  // ---------- the light map ----------
  const g = C.ground, x0 = g.x0, z0 = g.z0, w = g.w * g.px, hgt = g.h * g.px, SZ = W.SMALL ? 1024 : 2048, k = SZ / Math.max(w, hgt);
  const cv = document.createElement('canvas'); cv.width = Math.ceil(w * k); cv.height = Math.ceil(hgt * k); const x = cv.getContext('2d');
  x.fillStyle = '#000'; x.fillRect(0, 0, cv.width, cv.height); x.globalCompositeOperation = 'lighter';
  const pool = (px, pz, r, rgb, a) => { const cx = (px - x0) * k, cz = (pz - z0) * k, rr = r * k, gr = x.createRadialGradient(cx, cz, 0, cx, cz, rr);
    gr.addColorStop(0, `rgba(${rgb},${a})`); gr.addColorStop(.45, `rgba(${rgb},${a * .45})`); gr.addColorStop(1, `rgba(${rgb},0)`); x.fillStyle = gr; x.fillRect(cx - rr, cz - rr, rr * 2, rr * 2); };
  (C.lamps || []).forEach(([lx, lz, yaw]) => pool(lx + Math.cos(yaw) * 1.5, lz + Math.sin(yaw) * 1.5, 10, '255,196,128', .75));   // the lamp head hangs 1.5 m out on its arm
  signs.forEach(([sx, sz, c, r]) => pool(sx, sz, r, `${Math.round(c.r * 255)},${Math.round(c.g * 255)},${Math.round(c.b * 255)}`, .55));
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.NoColorSpace; tex.flipY = false; tex.minFilter = THREE.LinearMipmapLinearFilter; tex.generateMipmaps = true;
  // the shader maps world (x, z) to (u, v) = ((x - x0) / w, (z - z0) / h); the canvas row 0 is z0, so no flip
  W.NIGHTG.value.set(x0, z0, cv.width / k, cv.height / k); W.NIGHTMAP.value = tex;

  // ---------- day and night ----------
  let night = 0; const setNight = W.setNight; W.setNight = v => { setNight(v); night = v; mat.color.setScalar(.55 + 2.1 * v); };   // above 1 at night: the bloom picks it up
  try { const s = document.getElementById('ghSun'); if (s) s.dispatchEvent(new Event('input')); } catch (e) {}   // re-run the clock so the tubes start at the right brightness
  W.frameHooks.push(() => { mesh.visible = !W.inGlobe; });
  W.nightlife = {tubes:tubes.length, signs:signs.length, map:cv};
  console.log('[nightlife]', tubes.length, 'neon pieces,', signs.length, 'signs,', (C.lamps || []).length, 'lamp pools');
}
