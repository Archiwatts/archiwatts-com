// Add shallow stone surrounds to the existing procedural window bays.
export function addFacadeDetails(root, THREE) {
  root.updateWorldMatrix(true, true);
  const candidates = new Map();
  const A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3();
  const U = new THREE.Vector3(), V = new THREE.Vector3(), N = new THREE.Vector3();
  root.traverse(mesh => {
    const spec = mesh.material?.userData?.facadeSpec;
    if (!mesh.isMesh || !spec || !mesh.visible || !mesh.geometry?.attributes.position ||
        !/^(OSM_Buildings_nyc_(brick|stone|cast)|Dense_Urban_Midrise_Walls)$/.test(mesh.name)) return;
    const pos = mesh.geometry.attributes.position, index = mesh.geometry.index;
    const count = index ? index.count : pos.count;
    const vertex = i => index ? index.getX(i) : i;
    const h = spec.floorH, w = spec.bayW;
    if (!(h > 0 && w > 0)) return;
    for (let i = 0; i + 2 < count; i += 3) {
      A.fromBufferAttribute(pos, vertex(i)).applyMatrix4(mesh.matrixWorld);
      B.fromBufferAttribute(pos, vertex(i+1)).applyMatrix4(mesh.matrixWorld);
      C.fromBufferAttribute(pos, vertex(i+2)).applyMatrix4(mesh.matrixWorld);
      N.crossVectors(U.subVectors(B,A), V.subVectors(C,A));
      if (N.lengthSq() < 1e-8) continue;
      N.normalize();
      // The facade shader uses world X or Z bays. Restrict geometry to matching walls.
      if (Math.abs(N.y) > 0.0001 || Math.max(Math.abs(N.x), Math.abs(N.z)) < 0.99999) continue;
      const axis = Math.abs(N.x) > Math.abs(N.z) ? 'x' : 'z';
      const sign = Math.sign(N[axis]);
      const plane = (A[axis]+B[axis]+C[axis])/3;
      const uAxis = axis === 'x' ? 'z' : 'x';
      const tri = [A[uAxis],A.y,B[uAxis],B.y,C[uAxis],C.y];
      const u0 = Math.min(tri[0],tri[2],tri[4]), u1 = Math.max(tri[0],tri[2],tri[4]);
      const y0 = Math.min(A.y,B.y,C.y), y1 = Math.max(A.y,B.y,C.y);
      for (let f = Math.max(1, Math.floor(y0/h)); f <= Math.floor(y1/h); f++) {
        const cy = (f+0.54)*h, hh = spec.winH*h*0.5;
        // Retail bays use a different grid below 3.9m.
        if (cy-hh < 4.0 || cy+hh < y0 || cy-hh > y1) continue;
        for (let b = Math.floor(u0/w); b <= Math.floor(u1/w); b++) {
          const cu = (b+0.5)*w, hw = spec.winW*w*0.5;
          if (cu+hw < u0 || cu-hw > u1) continue;
          const key = [mesh.uuid,axis,sign,Math.round(plane*50),f,b].join('/');
          let item = candidates.get(key);
          if (!item) {
            item = {axis,sign,plane,cu,cy,hw,hh,trim:spec.trim,triangles:[]};
            candidates.set(key,item);
          }
          item.triangles.push(tri);
        }
      }
    }
  });
  function inside(u,y,t) {
    const ax=t[0], ay=t[1], bx=t[2], by=t[3], cx=t[4], cy=t[5];
    const d=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy);
    if (Math.abs(d)<1e-9) return false;
    const a=((by-cy)*(u-cx)+(cx-bx)*(y-cy))/d;
    const b=((cy-ay)*(u-cx)+(ax-cx)*(y-cy))/d;
    return a>=-1e-4 && b>=-1e-4 && a+b<=1.0001;
  }
  const windows = [];
  for (const item of candidates.values()) {
    const {cu,cy,hw,hh,triangles} = item;
    const checks = [[cu,cy],[cu-hw-0.10,cy-hh-0.10],[cu+hw+0.10,cy-hh-0.10],
      [cu-hw-0.10,cy+hh+0.10],[cu+hw+0.10,cy+hh+0.10]];
    if (!checks.every(([u,y]) => triangles.some(t => inside(u,y,t)))) continue;
    const x=item.axis==='x'?item.plane:cu, z=item.axis==='x'?cu:item.plane;
    item.distance=(x-560)**2+(z-760)**2;
    windows.push(item);
  }
  // Keep close-up detail affordable across the large city.
  windows.sort((a,b)=>a.distance-b.distance);
  const selected = windows.slice(0,7000);
  if (!selected.length) return;
  const boxes = new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),
    new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.78,metalness:0.02}), selected.length*5);
  boxes.name = 'Aligned_Facade_Sills_And_Frames';
  boxes.receiveShadow = true;
  const inverse = root.matrixWorld.clone().invert(), matrix = new THREE.Matrix4();
  const position = new THREE.Vector3(), scale = new THREE.Vector3();
  const rotation = new THREE.Quaternion();
  let n = 0;
  for (const item of selected) {
    const {axis,sign,plane,cu,cy,hw,hh,trim} = item;
    const color = new THREE.Color(trim || '#d9d2c5').multiplyScalar(0.88);
    const add = (u,y,width,height,depth,offset) => {
      const p=plane+sign*offset;
      position.set(axis==='x'?p:u,y,axis==='x'?u:p);
      scale.set(axis==='x'?depth:width,height,axis==='x'?width:depth);
      matrix.compose(position,rotation,scale).premultiply(inverse);
      boxes.setMatrixAt(n,matrix);
      boxes.setColorAt(n,color);
      n++;
    };
    const bar=0.065;
    add(cu-hw-bar/2,cy,bar,2*hh+2*bar,0.10,0.035);
    add(cu+hw+bar/2,cy,bar,2*hh+2*bar,0.10,0.035);
    add(cu,cy+hh+bar/2,2*hw,bar,0.10,0.035);
    add(cu,cy-hh-bar/2,2*hw,bar,0.10,0.035);
    add(cu,cy-hh-0.10,2*hw+0.22,0.10,0.24,0.09);
  }
  boxes.count=n;
  boxes.instanceMatrix.needsUpdate=true;
  if (boxes.instanceColor) boxes.instanceColor.needsUpdate=true;
  root.add(boxes);
}
