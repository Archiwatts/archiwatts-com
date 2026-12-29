// Draws the city's people and cars in batches (InstancedMesh). The simulation in index.html still moves one
// small Group per person or car; those groups are never added to the scene, only their positions are read here.
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export function createCityLife(THREE, parent) {
  const hidden = new THREE.Matrix4().makeScale(0, 0, 0), tmp = new THREE.Matrix4();

  function batch(geometry, material, count, shadow) {
    const m = new THREE.InstancedMesh(geometry, material, count);
    m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    m.frustumCulled = false; m.castShadow = !!shadow; m.raycast = () => {};
    m.name = 'City_Life_Batch'; parent.add(m);
    return m;
  }

  // ---- people: one batch per body part ----
  const parts = [];   // { mesh, items: [part Mesh], rigs: [root Group] }
  let people = [];
  function addPeople(rigs) {
    people = rigs;
    const byGeo = new Map();
    rigs.forEach((rig) => rig.group.traverse((o) => {
      if (!o.isMesh) return;
      if (!byGeo.has(o.geometry)) byGeo.set(o.geometry, []);
      byGeo.get(o.geometry).push({ o, rig });
    }));
    const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.76 });
    byGeo.forEach((items, geo) => {
      const mesh = batch(geo, mat, items.length, items.some((i) => i.o.castShadow));
      items.forEach((it, i) => mesh.setColorAt(i, it.o.material.color));
      parts.push({ mesh, items });
    });
  }

  // ---- cars: per kind, one batch each for paint, brake lights, fixed details and night headlight glow ----
  const fleets = [];
  function painted(list) {   // merge meshes into one geometry, keeping each one's colour
    return mergeGeometries(list.map((o) => {
      o.updateMatrix();
      const g = o.geometry.clone().applyMatrix4(o.matrix), n = g.attributes.position.count, c = o.material.color, a = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
      g.setAttribute('color', new THREE.BufferAttribute(a, 3));
      return g;
    }));
  }
  function plain(list) { return mergeGeometries(list.map((o) => { o.updateMatrix(); return o.geometry.clone().applyMatrix4(o.matrix); })); }
  function addCars(vehicles, coneMat) {
    const detailMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.34, metalness: 0.3 });
    const paintMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.26, metalness: 0.36 });
    const brakeMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    ['sedan', 'suv', 'van', 'bus'].forEach((kind) => {
      const cars = vehicles.filter((v) => v.kind === kind); if (!cars.length) return;
      const v0 = cars[0], meshes = v0.mesh.children;
      const cone = meshes.filter((o) => o.material === coneMat), brake = meshes.filter((o) => o.material === v0.brakeMat);
      const paint = meshes.filter((o) => o.material === v0.paintMat);
      const rest = meshes.filter((o) => !cone.includes(o) && !brake.includes(o) && !paint.includes(o));
      const f = { cars, body: batch(plain(paint), paintMat, cars.length, true), detail: batch(painted(rest), detailMat, cars.length),
        brake: batch(plain(brake), brakeMat, cars.length), glow: batch(plain(cone), coneMat, cars.length) };
      cars.forEach((v, i) => { f.body.setColorAt(i, v.paintMat.color); f.brake.setColorAt(i, v.brakeMat.color); });
      f.glow.visible = false;
      fleets.push(f);
    });
  }

  function sync(peopleShare, night) {
    const shown = Math.round(people.length * peopleShare);
    people.forEach((r, i) => { r.on = r.keep || i < shown; if (r.on) r.group.updateMatrixWorld(true); });
    parts.forEach((p) => {
      p.items.forEach((it, i) => p.mesh.setMatrixAt(i, it.rig.on ? it.o.matrixWorld : hidden));
      p.mesh.instanceMatrix.needsUpdate = true;
    });
    fleets.forEach((f) => {
      f.cars.forEach((v, i) => {
        if (v.mesh.visible) { v.mesh.updateMatrix(); tmp.copy(v.mesh.matrix); } else tmp.copy(hidden);
        f.body.setMatrixAt(i, tmp); f.detail.setMatrixAt(i, tmp); f.brake.setMatrixAt(i, tmp); f.glow.setMatrixAt(i, tmp);
        f.brake.setColorAt(i, v.brakeMat.color);
      });
      [f.body, f.detail, f.brake, f.glow].forEach((m) => { m.instanceMatrix.needsUpdate = true; });
      f.brake.instanceColor.needsUpdate = true; f.glow.visible = night;
    });
  }
  return { addPeople, addCars, sync };
}
