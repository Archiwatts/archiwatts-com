// Hidden Gems City: the parking garage (city.json building with k:'garage', a 4-corner rectangle A B C D, A->B the long side).
// An OPEN parking structure laid out the way real ones are, so it reads as one that can house and ventilate a few hundred cars:
//  - 18.3 m (60 ft) parking modules: 5.5 m stalls either side of a 7.3 m two-way aisle; 2.74 m (9 ft) stalls; 8 m column bays
//  - ground + 4 tiers, 3.2 m floor to floor (2.6 m clear under beams, more than the 2.13 m / 7 ft minimum)
//  - every tier open on all four sides above a 1.07 m (42 in) precast spandrel that is the guard and vehicle barrier, so each tier
//    is far more than 20 % open (IBC 406.5 open parking garage: natural ventilation, no fans)
//  - a 10 % speed ramp (no parking on it) in the middle module, two exit stairs at opposite corners with a lift, roof-deck lights
//  - a gated entry with a 7'-0" clearance bar and a P sign; parked cars on every deck; ceiling lights that glow at night
export function buildGarage({THREE, mergeGeometries, b, base, mats}){
  const [A, B, C, D] = b.pts, L = Math.hypot(B[0]-A[0], B[1]-A[1]), W = Math.hypot(D[0]-A[0], D[1]-A[1]);
  const ux = (B[0]-A[0]) / L, uz = (B[1]-A[1]) / L, vx = (D[0]-A[0]) / W, vz = (D[1]-A[1]) / W;
  const g = new THREE.Group(); g.name = 'parking garage'; g.position.set(A[0], base, A[1]); g.rotation.y = Math.atan2(-uz, ux);
  const flip = (-uz * vx + ux * vz) < 0 ? -1 : 1;   // local +z must run A->D
  const FL = 3.2, TIERS = 4, TOP = FL * TIERS, SLAB = .3, MOD = W / 2, RAMP = [16, 48], AISLE = [MOD - 3.65, MOD + 3.65];
  const parts = {concrete: [], deck: [], steel: [], glass: [], stripe: [], light: []};
  const box = (k, x0, x1, y0, y1, z0, z1) => { const geo = new THREE.BoxGeometry(x1 - x0, y1 - y0, Math.abs(z1 - z0)); geo.translate((x0 + x1) / 2, (y0 + y1) / 2, flip * (z0 + z1) / 2); parts[k].push(geo); };
  const slope = (k, x0, x1, ya, yb, z0, z1, th) => {   // a slab rising from ya at x0 to yb at x1
    const geo = new THREE.BoxGeometry(Math.hypot(x1 - x0, yb - ya), th, Math.abs(z1 - z0)); geo.rotateZ(Math.atan2(yb - ya, x1 - x0)); geo.translate((x0 + x1) / 2, (ya + yb) / 2 - th / 2, flip * (z0 + z1) / 2); parts[k].push(geo); };
  // decks: ground slab, 4 tiers; each tier leaves the ramp opening in the middle aisle
  box('deck', 0, L, -.05, .02, 0, W);
  for (let t = 1; t <= TIERS; t++){ const y = t * FL;
    box('deck', 0, L, y - SLAB, y, 0, AISLE[0]); box('deck', 0, L, y - SLAB, y, AISLE[1], W);
    box('deck', 0, RAMP[0], y - SLAB, y, AISLE[0], AISLE[1]); box('deck', RAMP[1], L, y - SLAB, y, AISLE[0], AISLE[1]);
    box('concrete', 0, L, y - SLAB - .55, y - SLAB, MOD - .25, MOD + .25);   // the long beam down the middle of the deck
    for (let x = 0; x <= L + .01; x += 8) box('concrete', Math.max(0, x - .25), Math.min(L, x + .25), y - SLAB - .7, y - SLAB, 0, W);   // cross beams on the column lines
    // spandrels: the 1.07 m guard / vehicle barrier all round; the rest of the storey is open
    box('concrete', 0, L, y, y + 1.07, 0, .2); box('concrete', 0, L, y, y + 1.07, W - .2, W);
    box('concrete', 0, .2, y, y + 1.07, 0, W); box('concrete', L - .2, L, y, y + 1.07, 0, W);
    for (const z of [.1, W - .1]) box('steel', 0, L, y + 1.07, y + 1.1, z - .02, z + .02);   // a cable rail above the spandrel
    box('concrete', RAMP[0] - .1, RAMP[1] + .1, y, y + 1.07, AISLE[0] - .2, AISLE[0]); box('concrete', RAMP[0] - .1, RAMP[1] + .1, y, y + 1.07, AISLE[1], AISLE[1] + .2);   // guards round the ramp well
  }
  // the ramp: one 10 % speed ramp per storey, in the middle aisle (stacked in plan, each in its own storey)
  for (let t = 0; t < TIERS; t++) slope('deck', RAMP[1], RAMP[0], t * FL + .02, (t + 1) * FL, AISLE[0] + .2, AISLE[1] - .2, SLAB);
  // columns on the 8 m grid, three lines (both faces and the middle of the two modules)
  for (let x = 0; x <= L + .01; x += 8) for (const z of [.35, MOD, W - .35]) box('concrete', Math.max(0, x - .3), Math.min(L, x + .3), 0, TOP - SLAB, z - .3, z + .3);
  // two exit stairs with a lift, at opposite corners, rising above the roof deck as glazed towers
  for (const [x0, z0] of [[0, 0], [L - 7, W - 6.5]]){
    box('concrete', x0, x0 + 7, 0, TOP + 3.4, z0, z0 + .3); box('concrete', x0, x0 + 7, 0, TOP + 3.4, z0 + 6.2, z0 + 6.5);
    box('concrete', x0, x0 + .3, 0, TOP + 3.4, z0, z0 + 6.5); box('concrete', x0 + 6.7, x0 + 7, 0, TOP + 3.4, z0, z0 + 6.5);
    box('concrete', x0, x0 + 7, TOP + 3.1, TOP + 3.5, z0, z0 + 6.5);
    for (let y = 1.2; y < TOP + 3; y += FL) { box('glass', x0 + .6, x0 + 6.4, y, y + 1.8, z0 - .02, z0 + .02); box('glass', x0 + .6, x0 + 6.4, y, y + 1.8, z0 + 6.48, z0 + 6.52); }
  }
  // parking stall lines (white), every 2.74 m, 5.5 m deep, on every deck and the roof
  const rows = [[.2, 5.7], [MOD - 3.65 - 5.5, MOD - 3.65], [MOD + 3.65, MOD + 3.65 + 5.5], [W - 5.7, W - .2]], cars = [];
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let t = 0; t <= TIERS; t++){ const y = t * FL + .03;
    for (const [z0, z1] of rows) for (let x = 8; x <= L - 8; x += 2.74){
      box('stripe', x - .05, x + .05, y, y + .01, z0, z1);
      if (x + 2.74 <= L - 8 && rnd() < .68) cars.push([x + 1.37, y, (z0 + z1) / 2]); }
    if (t > 0) for (let x = 4; x < L; x += 8) for (const z of [MOD / 2, MOD * 1.5]) box('light', x - .6, x + .6, t * FL - SLAB - .72, t * FL - SLAB - .68, z - .08, z + .08);   // ceiling lights
  }
  for (let x = 6; x < L; x += 16) for (const z of [3, W - 3]) { box('steel', x - .08, x + .08, TOP, TOP + 7, z - .08, z + .08); box('light', x - .5, x + .5, TOP + 6.9, TOP + 7.05, z - .25, z + .25); }   // roof-deck light poles
  // the entry: a gap in the ground-floor kerb on the A->B face, a barrier arm and a 7'-0" clearance bar
  box('concrete', 0, 26, 0, .25, 0, .25); box('concrete', 38, L, 0, .25, 0, .25);
  box('steel', 27, 37, 2.25, 2.45, -.6, -.4); box('steel', 26.8, 27, 0, 2.45, -.6, -.4); box('steel', 37, 37.2, 0, 2.45, -.6, -.4);
  box('steel', 29, 30, 0, 1.1, 1.2, 1.6); box('light', 30, 35, 1.0, 1.06, 1.35, 1.45);   // ticket column and barrier arm
  for (const [k, list] of Object.entries(parts)) if (list.length){ const m = new THREE.Mesh(mergeGeometries(list), mats[k]); m.castShadow = m.receiveShadow = k !== 'light' && k !== 'stripe'; m.name = 'garage ' + k; g.add(m); list.forEach(x => x.dispose()); }
  // parked cars: body and cabin, instanced, nose to the aisle
  const body = new THREE.BoxGeometry(4.4, .75, 1.8); body.translate(0, .55, 0); const cab = new THREE.BoxGeometry(2.3, .6, 1.62); cab.translate(-.2, 1.2, 0);
  const carGeo = mergeGeometries([body, cab]); const im = new THREE.InstancedMesh(carGeo, mats.car, cars.length), M = new THREE.Matrix4(), q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI / 2), col = new THREE.Color();
  const PAL = [0xe8e8e8, 0x1d1f24, 0x8a9096, 0xb3262e, 0x2b4f8a, 0xc9c3b6, 0x3f4a3c, 0x5b6470];
  cars.forEach(([x, y, z], i) => { M.compose(new THREE.Vector3(x, y, flip * z), q, new THREE.Vector3(1, 1, 1)); im.setMatrixAt(i, M); im.setColorAt(i, col.setHex(PAL[Math.floor(rnd() * PAL.length)])); });
  im.castShadow = im.receiveShadow = true; im.name = 'garage cars'; g.add(im);
  // the P sign on the entry stair tower
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 512; const x = cv.getContext('2d');
  x.fillStyle = '#1d4f9c'; x.fillRect(0, 0, 256, 512); x.fillStyle = '#fff'; x.font = 'bold 300px Arial'; x.textAlign = 'center'; x.fillText('P', 128, 300);
  x.font = 'bold 40px Arial'; x.fillText('PARKING', 128, 380); x.font = 'bold 30px Arial'; x.fillText("CLEARANCE 7'-0\"", 128, 440);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 4.8), new THREE.MeshStandardMaterial({map: tex, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: .35, roughness: .5}));
  sign.position.set(3.5, TOP - 2, flip * -.05); sign.rotation.y = flip > 0 ? Math.PI : 0; g.add(sign);
  return {group: g, stalls: cars.length, levels: TIERS + 1};
}
