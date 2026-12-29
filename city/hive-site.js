export async function installHiveSite(root, loader, THREE) {
  const gltf = await loader.loadAsync('./models/hive-site-reference.glb');
  const site = gltf.scene;
  site.name = 'Hive original website site plan';
  site.updateMatrixWorld(true);
  let groundMesh;
  site.traverse(o => {
    if (!o.isMesh) return;
    if (o.name === 'HIVE_site-road_static' || o.name === 'HIVE_West_approach_sidewalk_extension') { o.visible = false; return; }
    if (o.name === 'HIVE_retail-b_static') groundMesh = o;
    if (!o.geometry.attributes.normal) o.geometry.computeVertexNormals();
    const old = o.material;
    const m = new THREE.MeshStandardMaterial({
      map: old.map || null,
      color: 0xffffff,
      roughness: .88,
      metalness: 0,
      side: THREE.DoubleSide
    });
    m.name = 'Hive site plan · ' + (old.name || o.name);
    o.material = m;
    o.receiveShadow = true;
    o.castShadow = !/site-road|sidewalk/i.test(o.name);
  });
  if (groundMesh) addRegisteredSitePlan(site, groundMesh, THREE);
  addHiveWaterfront(site, THREE);
  site.position.set(-33.71, 0, -83.84);
  // The older preview has separate hand-built paving and road surfaces.
  // Remove them only after the replacement has loaded successfully.
  root.traverse(o => {
    if (/^HIVE_retail-b_static$/i.test(o.name) ||
        /^Mesh_730(?:_\d+)?$/i.test(o.name) ||
        /^Hive_/.test(o.name) ||
        /^projectHive_planting_bed/i.test(o.name)) o.visible = false;
  });
  root.add(site);
  addHiveDeck(root, THREE);
  return site;
}

function addRegisteredSitePlan(site, source, THREE) {
  const g = source.geometry.clone(), pos = g.attributes.position, ix = g.index;
  const count = ix ? ix.count : pos.count, keep = [], P = [], UV = [], N = [];
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  const u = new THREE.Vector3(), v = new THREE.Vector3(), normal = new THREE.Vector3();
  const x0 = -270, z0 = -130, step = .75, nx = 720, nz = 480;
  const heights = new Float32Array(nx * nz).fill(NaN);
  function point(out, i) { return out.fromBufferAttribute(pos, i).applyMatrix4(source.matrixWorld); }
  function raster(A, B, C) {
    const d = (B.z-C.z)*(A.x-C.x)+(C.x-B.x)*(A.z-C.z);
    if (Math.abs(d)<1e-9) return;
    const lx=Math.max(0,Math.floor((Math.min(A.x,B.x,C.x)-x0)/step));
    const hx=Math.min(nx-1,Math.ceil((Math.max(A.x,B.x,C.x)-x0)/step));
    const lz=Math.max(0,Math.floor((Math.min(A.z,B.z,C.z)-z0)/step));
    const hz=Math.min(nz-1,Math.ceil((Math.max(A.z,B.z,C.z)-z0)/step));
    for(let z=lz;z<=hz;z++) for(let x=lx;x<=hx;x++) {
      const X=x0+(x+.5)*step, Z=z0+(z+.5)*step;
      const s=((B.z-C.z)*(X-C.x)+(C.x-B.x)*(Z-C.z))/d;
      const t=((C.z-A.z)*(X-C.x)+(A.x-C.x)*(Z-C.z))/d, r=1-s-t;
      if(s<-.02||t<-.02||r<-.02)continue;
      const y=s*A.y+t*B.y+r*C.y, j=z*nx+x;
      if(!Number.isFinite(heights[j])||y>heights[j])heights[j]=y;
    }
  }
  for(let i=0;i<count;i+=3) {
    const ia=ix?ix.getX(i):i, ib=ix?ix.getX(i+1):i+1, ic=ix?ix.getX(i+2):i+2;
    point(a,ia);point(b,ib);point(c,ic);
    normal.crossVectors(u.subVectors(b,a),v.subVectors(c,a)).normalize();
    if(normal.y<-.7 && (a.y+b.y+c.y)/3<=1.3) continue;
    if(normal.y>.7 && (a.y+b.y+c.y)/3<=1.3) {
      raster(a,b,c);
      for(const q of [a,b,c]) { P.push(q.x,q.y+.02,q.z);N.push(0,1,0);UV.push(q.x/2.2,q.z/2.2); }
    } else keep.push(ia,ib,ic);
  }
  if(!P.length)return;
  g.setIndex(keep); source.geometry=g;
  const pavingGeo=new THREE.BufferGeometry();
  pavingGeo.setAttribute('position',new THREE.Float32BufferAttribute(P,3));
  pavingGeo.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));
  pavingGeo.setAttribute('uv',new THREE.Float32BufferAttribute(UV,2));
  const paving=new THREE.Mesh(pavingGeo,new THREE.MeshStandardMaterial({
    color:'#bdb9b1',roughness:.92,side:THREE.DoubleSide,
    polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1
  }));
  const boundary = [[854,225],[1490,730],[1464,946],[1515,946],[1515,974],[1360,1020],[574,1005],[574,756],[478,677]]
    .map(([x,y])=>[(x-857)/3.855,(y-271)/3.855]);
  let mask='vec2 p=vHivePlan; bool inside=false; float nearest=1e8;\n';
  for(let i=0;i<boundary.length;i++){
    const A=boundary[i],B=boundary[(i+1)%boundary.length];
    const fmt=v=>Number(v).toFixed(6);
    mask+=`{ vec2 a=vec2(${fmt(A[0])},${fmt(A[1])}), b=vec2(${fmt(B[0])},${fmt(B[1])});
      vec2 d=b-a; float t=clamp(dot(p-a,d)/dot(d,d),0.0,1.0);
      nearest=min(nearest,length(p-a-t*d));
      if ((a.y>p.y)!=(b.y>p.y)) { if(p.x < a.x+(p.y-a.y)*(b.x-a.x)/(b.y-a.y)) inside=!inside; }
    }\n`;
  }
  paving.material.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec2 vHivePlan;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\n vHivePlan=position.xz;');
    shader.fragmentShader='varying vec2 vHivePlan;\n'+shader.fragmentShader.replace('#include <clipping_planes_fragment>',
      '#include <clipping_planes_fragment>\n'+mask+'if(!inside && nearest>6.0) discard;');
  };
  paving.material.customProgramCacheKey=()=> 'hive-site-boundary';
  paving.name='Hive registered site paving';paving.receiveShadow=true;site.add(paving);
  function fillHoles(){
    for(let pass=0;pass<8;pass++){
      const prev=heights.slice();
      for(let z=1;z<nz-1;z++)for(let x=1;x<nx-1;x++){
        const i=z*nx+x;if(Number.isFinite(prev[i]))continue;
        let sum=0,n=0;
        for(const j of [i-1,i+1,i-nx,i+nx])if(Number.isFinite(prev[j])){sum+=prev[j];n++;}
        if(n)heights[i]=sum/n;
      }
    }
  }
  fillHoles();
  function H(x,z) {
    const fx=(x-x0)/step-.5,fz=(z-z0)/step-.5,ix=Math.floor(fx),iz=Math.floor(fz);
    if(ix<0||iz<0||ix>=nx-1||iz>=nz-1)return 0;
    const tx=fx-ix,tz=fz-iz;
    const at=(a,b)=>Number.isFinite(heights[b*nx+a])?Math.max(-.2,heights[b*nx+a]):0;
    return at(ix,iz)*(1-tx)*(1-tz)+at(ix+1,iz)*tx*(1-tz)+at(ix,iz+1)*(1-tx)*tz+at(ix+1,iz+1)*tx*tz;
  }
  const X=(p)=>(p-857)/3.855,Z=(p)=>(p-271)/3.855;
  const xa=X(198),xb=X(198+1514),za=Z(91),zb=Z(91+864),sx=Math.ceil((xb-xa)/2),sz=Math.ceil((zb-za)/2);
  const dp=[],du=[],di=[];
  for(let z=0;z<=sz;z++)for(let x=0;x<=sx;x++){
    const X=xa+(xb-xa)*x/sx,Z=za+(zb-za)*z/sz;
    dp.push(X,H(X,Z)+.06,Z);du.push(x/sx,1-z/sz);
  }
  for(let z=0;z<sz;z++)for(let x=0;x<sx;x++){
    const i=z*(sx+1)+x;di.push(i,i+sx+1,i+1,i+1,i+sx+1,i+sx+2);
  }
  const dg=new THREE.BufferGeometry();
  dg.setAttribute('position',new THREE.Float32BufferAttribute(dp,3));
  dg.setAttribute('uv',new THREE.Float32BufferAttribute(du,2));dg.setIndex(di);dg.computeVertexNormals();
  const dm=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.95,transparent:true,depthWrite:false,
    side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4});
  const decal=new THREE.Mesh(dg,dm);decal.name='Hive registered road plan';decal.receiveShadow=true;decal.renderOrder=2;site.add(decal);
  decal.visible=false;
  new THREE.TextureLoader().load('./looks/hive-road-decal.webp',t=>{
    t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;dm.map=t;dm.needsUpdate=true;
  });
  new THREE.FileLoader().setResponseType('json').load('./looks/hive-road-outline.json',data=>{
    const p=[],indices=[];
    for(const line of data.lines){
      const pts=line.p,base=p.length/3; let lastConnected=false;
      for(let i=0;i<pts.length;i++){
        const prev=pts[Math.max(0,i-1)],next=pts[Math.min(pts.length-1,i+1)],q=pts[i];
        const dx=next[0]-prev[0],dz=next[1]-prev[1],len=Math.hypot(dx,dz)||1;
        const wx=q[0]+620.79,wz=q[1]+69.16;
        const connected=wx>476 && wx<798 && wz>44;
        const ax=-dz/len*line.s,az=dx/len*line.s;
        for(const w of [.22,2.7]){
          const x=q[0]+ax*w,z=q[1]+az*w;p.push(x,H(x,z)+.20,z);
        }
        if(i && connected && lastConnected){const k=base+i*2;indices.push(k-2,k,k-1,k-1,k,k+1);}
        lastConnected=connected;
      }
    }
    const cg=new THREE.BufferGeometry();cg.setAttribute('position',new THREE.Float32BufferAttribute(p,3));
    cg.setIndex(indices);cg.computeVertexNormals();
    const curb=new THREE.Mesh(cg,new THREE.MeshStandardMaterial({color:'#d7cdb9',roughness:.92,side:THREE.DoubleSide,
      polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));
    curb.name='Hive registered curbs';curb.receiveShadow=true;curb.visible=false;site.add(curb);
  });
}
export function cleanHiveCityRoads(root, THREE) {
  const names=/^OSM_Roads_(Asphalt|Concrete_Gutters|Curbs_Sidewalks|Stripes_White|Stripes_Yellow)$/;
  const color=new THREE.Color('#bdb9b1');
  const rgb=[color.r,color.g,color.b].map(v=>v.toFixed(6)).join(',');
  root.traverse(o=>{
    if(!o.isMesh || !names.test(o.name))return;
    const stripe=/Stripes/.test(o.name),asphalt=/Asphalt/.test(o.name);
    const patch=old=>{
      const m=old.clone(),prev=old.onBeforeCompile,key=old.customProgramCacheKey.bind(old);
      m.onBeforeCompile=(s,r)=>{
        prev.call(m,s,r);
        s.vertexShader='varying vec3 vHiveRoadW;\n'+s.vertexShader.replace('#include <begin_vertex>',
          '#include <begin_vertex>\n vHiveRoadW=(modelMatrix*vec4(transformed,1.0)).xyz;');
        const water='float hx=vHiveRoadW.x-620.79; float shore=190.4; '+
          'if(hx> -96.3 && hx<=122.0) shore=190.4+(hx+96.3)*3.6/218.3; '+
          'else if(hx>122.0 && hx<=127.6) shore=194.0+(hx-122.0)*.6/5.6; '+
          'else if(hx>127.6 && hx<=136.7) shore=194.6-(hx-127.6)*1.1/9.1; '+
          'else if(hx>136.7 && hx<=149.7) shore=193.5-(hx-136.7)*3.0/13.0; '+
          'else if(hx>149.7) shore=190.5-(hx-149.7)*7.5/17.1; '+
          'if(hx> -110.0 && hx<166.8 && vHiveRoadW.z>shore+69.16 && vHiveRoadW.z<284.16) discard;\n';
        const remove=water+'if(vHiveRoadW.x>476.0 && vHiveRoadW.x<555.0 && vHiveRoadW.z>198.0 && vHiveRoadW.z<216.0) discard;\n';
        const south='(vHiveRoadW.z>265.0 && vHiveRoadW.z<292.0 && ((vHiveRoadW.x>640.0 && vHiveRoadW.x<675.0)||(vHiveRoadW.x>580.0 && vHiveRoadW.x<591.0)))';
        s.fragmentShader='varying vec3 vHiveRoadW;\n'+s.fragmentShader.replace('#include <clipping_planes_fragment>',
          '#include <clipping_planes_fragment>\n'+remove+(stripe?'if'+south+' discard;':''));
        if(asphalt)s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',
          '#include <color_fragment>\n if'+south+' diffuseColor.rgb=vec3('+rgb+');');
      };
      m.customProgramCacheKey=()=>key()+'-hive-city-road-tie-'+o.name;
      return m;
    };
    o.material=Array.isArray(o.material)?o.material.map(patch):patch(o.material);
  });
}

function addHiveDeck(root, THREE) {
  root.updateWorldMatrix(true,true);
  const inv=new THREE.Matrix4().copy(root.matrixWorld).invert();
  const P=[],N=[],UV=[],C=[],a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3();
  const u=new THREE.Vector3(),v=new THREE.Vector3(),n=new THREE.Vector3();
  let old;
  root.traverse(o=>{
    if(o.isMesh && o.name==='projectHive_deck_paving')old=o;
    if(!o.isMesh||!/^HIVE_.*_static$/.test(o.name)||/context|site|water/i.test(o.name))return;
    const g=o.geometry,p=g.attributes.position,ix=g.index;
    if(!p)return;
    const M=new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld);
    const count=ix?ix.count:p.count;
    for(let i=0;i<count;i+=3){
      a.fromBufferAttribute(p,ix?ix.getX(i):i).applyMatrix4(M);
      b.fromBufferAttribute(p,ix?ix.getX(i+1):i+1).applyMatrix4(M);
      c.fromBufferAttribute(p,ix?ix.getX(i+2):i+2).applyMatrix4(M);
      const y=(a.y+b.y+c.y)/3;
      if(y<13.45||y>13.85)continue;
      n.crossVectors(u.subVectors(b,a),v.subVectors(c,a)).normalize();
      if(n.y<.95)continue;
      for(const q of [a,b,c]){
        P.push(q.x,13.755,q.z);N.push(0,1,0);UV.push(q.x*.11,q.z*.11);
        const shade=.96+.025*Math.sin(q.x*.21+q.z*.13);
        C.push(shade,shade,shade);
      }
    }
  });
  if(!P.length)return;
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));
  g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));
  g.setAttribute('uv',new THREE.Float32BufferAttribute(UV,2));
  g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));
  const m=old?.material?.clone() || new THREE.MeshStandardMaterial({color:'#d6cec2',roughness:.8});
  if(Array.isArray(m))return;
  m.vertexColors=true;m.polygonOffset=true;m.polygonOffsetFactor=-1;m.polygonOffsetUnits=-1;
  const deck=new THREE.Mesh(g,m);deck.name='Hive registered amenity deck';
  deck.receiveShadow=true;root.add(deck);if(old)old.visible=false;
}

function addHiveWaterfront(site, THREE) {
  const shore=[[-110,190.4],[-96.3,190.4],[122,194],[127.6,194.6],[136.7,193.5],[149.7,190.5],[166.8,183]];
  const bed=new THREE.Group();bed.name='Hive waterfront';site.add(bed);
  const stone=new THREE.MeshStandardMaterial({color:'#c8bda7',roughness:.9});
  const rail=new THREE.MeshStandardMaterial({color:'#8d8473',roughness:.55,metalness:.35});
  const boxes={stone:[],rail:[]},dummy=new THREE.Object3D();
  function box(kind,x,y,z,sx,sy,sz,yaw=0){
    dummy.position.set(x,y,z);dummy.rotation.set(0,yaw,0);dummy.scale.set(sx,sy,sz);dummy.updateMatrix();
    boxes[kind].push(dummy.matrix.clone());
  }
  function strip(points,width,y,material,name){
    const p=[],idx=[],uv=[];
    for(const [x,z] of points){p.push(x,y,z-width,x,y,z);uv.push(x/2.2,(z-width)/2.2,x/2.2,z/2.2);}
    for(let i=1;i<points.length;i++){const k=i*2;idx.push(k-2,k-1,k,k-1,k+1,k);}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));
    g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
    const m=new THREE.Mesh(g,material);m.name=name;m.receiveShadow=true;bed.add(m);
  }
  const paving=new THREE.MeshStandardMaterial({color:'#bdb9b1',roughness:.93,side:THREE.DoubleSide,
    polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
  strip(shore,9,.075,paving,'Hive waterfront promenade');
  const shoreZ=x=>{
    for(let i=1;i<shore.length;i++){
      const [a,za]=shore[i-1],[b,zb]=shore[i];
      if(x<=b)return za+(zb-za)*(x-a)/(b-a);
    }
    return shore[shore.length-1][1];
  };
  const far=[];
  for(let i=0;i<=100;i++){
    const x=-110+276.8*i/100,t=Math.min(1,Math.min(x+110,166.8-x)/14);
    const z=shoreZ(x)+(215-shoreZ(x))*Math.max(0,t)*(1-.035*(1+Math.sin(x*.047)));
    far.push([x,z]);
  }
  strip(far.map(([x,z])=>[x,z+4]),4,.075,paving,'Hive opposite bank walk');
  function shoreSegment(ax,az,bx,bz){
    const dx=bx-ax,dz=bz-az,len=Math.hypot(dx,dz),yaw=Math.atan2(-dz,dx);
    const mx=(ax+bx)/2,mz=(az+bz)/2;
    box('stone',mx,-.19,mz,len+.025,.76,.4,yaw);
    box('rail',mx,1.25,mz,len,.06,.07,yaw);box('rail',mx,.79,mz,len,.04,.05,yaw);
    const count=Math.ceil(len/3);
    for(let j=0;j<=count;j++)box('rail',ax+dx*j/count,.76,az+dz*j/count,.07,1.02,.07,yaw);
  }
  const openings=[-35.79,34.21];
  for(let i=1;i<shore.length;i++){
    const [ax,az]=shore[i-1],[bx,bz]=shore[i];
    const cuts=[ax,bx,...openings.flatMap(x=>[x-2.05,x+2.05]).filter(x=>x>ax&&x<bx)].sort((a,b)=>a-b);
    const z=x=>az+(bz-az)*(x-ax)/(bx-ax);
    for(let j=1;j<cuts.length;j++){
      const l=cuts[j-1],r=cuts[j],mid=(l+r)/2;
      if(openings.some(x=>Math.abs(mid-x)<2.05))continue;
      shoreSegment(l,z(l),r,z(r));
    }
  }
  for(let i=1;i<far.length;i++){
    const [ax,az]=far[i-1],[bx,bz]=far[i],dx=bx-ax,dz=bz-az;
    box('stone',(ax+bx)/2,-.19,(az+bz)/2,Math.hypot(dx,dz)+.02,.76,.45,Math.atan2(-dz,dx));
  }
  const shape=new THREE.Shape();
  shape.moveTo(shore[0][0],-shore[0][1]);
  for(const [x,z] of shore.slice(1))shape.lineTo(x,-z);
  for(const [x,z] of far.slice().reverse())shape.lineTo(x,-z);
  shape.closePath();
  const wg=new THREE.ShapeGeometry(shape);wg.rotateX(-Math.PI/2);
  const wm=new THREE.MeshStandardMaterial({color:'#397b80',roughness:.26,metalness:.08,side:THREE.DoubleSide});
  const tm={value:0};
  wm.onBeforeCompile=s=>{
    s.uniforms.hiveWaterTime=tm;
    s.vertexShader='varying vec3 vHiveWater;\n'+s.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\n vHiveWater=position;');
    s.fragmentShader='uniform float hiveWaterTime; varying vec3 vHiveWater;\n'+s.fragmentShader
      .replace('#include <color_fragment>',`#include <color_fragment>
      float w1=sin(vHiveWater.x*.82+vHiveWater.z*.31+1.8*sin(vHiveWater.z*.14)+hiveWaterTime*.65);
      float w2=sin(vHiveWater.z*.57-vHiveWater.x*.24+1.1*sin(vHiveWater.x*.19)-hiveWaterTime*.51);
      diffuseColor.rgb *= .97+.025*w1+.016*w2;`)
      .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
      vec3 wn=vec3(.035*cos(vHiveWater.x*.82+vHiveWater.z*.31+1.8*sin(vHiveWater.z*.14)+hiveWaterTime*.65),0.,
        .025*cos(vHiveWater.z*.57-vHiveWater.x*.24+1.1*sin(vHiveWater.x*.19)-hiveWaterTime*.51));
      normal=normalize(normal+mat3(viewMatrix)*wn);`);
  };
  wm.customProgramCacheKey=()=> 'hive-water-ripples';
  const water=new THREE.Mesh(wg,wm);water.position.y=.015;water.name='Hive canal water';water.receiveShadow=true;
  water.onBeforeRender=()=>{tm.value=performance.now()*.001;};bed.add(water);
  // A narrow shallow-water shelf softens the canal's opposite bank.
  const sp=[],si=[];
  for(let i=0;i<far.length;i++){
    const [x,z]=far[i],w=Math.min(1.15+.35*Math.sin(x*.29),Math.max(0,(z-shoreZ(x))*.4));
    sp.push(x,.022,z,x,.022,z-w);
    if(i){const k=i*2;si.push(k-2,k,k-1,k-1,k,k+1);}
  }
  const shelfGeo=new THREE.BufferGeometry();
  shelfGeo.setAttribute('position',new THREE.Float32BufferAttribute(sp,3));
  shelfGeo.setIndex(si);shelfGeo.computeVertexNormals();
  const shelf=new THREE.Mesh(shelfGeo,new THREE.MeshStandardMaterial({
    color:0x60918a,roughness:.48,metalness:.05,side:THREE.DoubleSide
  }));
  shelf.name='Hive shallow bank';shelf.receiveShadow=true;bed.add(shelf);
  // Footbridges connect the promenade to the existing streets across the canal.
  function landing(x,zA,zB,yA,yB){
    const g=new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.Float32BufferAttribute([
      x-1.9,yA,zA,x+1.9,yA,zA,x-1.9,yB,zB,x+1.9,yB,zB
    ],3));
    g.setIndex([0,2,1,1,2,3]);g.computeVertexNormals();
    const m=new THREE.Mesh(g,stone);m.name='Hive bridge landing';m.receiveShadow=true;bed.add(m);
  }
  for(const x of openings){
    const z0=192.4,z1=223.4,len=z1-z0,mid=(z0+z1)/2;
    box('stone',x,.19,mid,3.8,.32,len);
    landing(x,z0-3.5,z0,.08,.35);landing(x,z1,z1+3.5,.35,.08);
    for(const side of [-1,1]){
      const xx=x+side*1.78;
      box('rail',xx,1.33,mid,.06,.06,len);box('rail',xx,.87,mid,.04,.04,len);
      for(let z=z0;z<=z1;z+=2.6)box('rail',xx,.84,z,.07,1.0,.07);
      for(const z of [z0-3.7,z1+3.7]){
        box('rail',xx,.49,z,.13,.82,.13);
        box('stone',xx,.13,z,.28,.1,.28);
      }
    }
  }
  for(const kind of ['stone','rail']){
    const inst=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),kind==='stone'?stone:rail,boxes[kind].length);
    boxes[kind].forEach((m,i)=>inst.setMatrixAt(i,m));inst.instanceMatrix.needsUpdate=true;
    inst.name='Hive waterfront '+kind;inst.castShadow=inst.receiveShadow=true;bed.add(inst);
  }
  addHivePalms(bed,THREE);
}

function addHivePalms(group, THREE) {
  const trees=[[-62,184],[-38,184],[-14,184],[10,184],[34,184],[58,184],[82,184],[106,184],[131,184],[148,184],[-80,172],[25,186],[68,185]];
  const trunk=new THREE.CylinderGeometry(.16,.29,8,9,32);
  const tp=trunk.attributes.position;
  for(let i=0;i<tp.count;i++){
    const y=tp.getY(i)+4,t=y/8,ring=1+.045*Math.sin(y*19);
    tp.setXYZ(i,tp.getX(i)*ring+.55*t*t,y,tp.getZ(i)*ring);
  }
  trunk.computeVertexNormals();
  const P=[],C=[],I=[],col=new THREE.Color();
  function leaf(points,color){
    const k=P.length/3;col.set(color);
    for(const p of points){P.push(...p);C.push(col.r,col.g,col.b);}
    I.push(k,k+1,k+2,k,k+2,k+3);
  }
  for(let f=0;f<14;f++){
    const angle=f*2.39996,up=f>=10,span=up?2.2:3.45;
    const dx=Math.cos(angle),dz=Math.sin(angle),sx=-dz,sz=dx;
    const path=t=>[.55+dx*span*t,8+(up?2.2:1.15)*Math.sin(t*Math.PI*.78)-(up?.1:1.35)*t*t,dz*span*t];
    for(let j=0;j<16;j++){
      const t=j/16,t1=(j+1)/16,a=path(t),b=path(t1),w=.035*(1-t)+.008;
      leaf([[a[0]-sx*w,a[1],a[2]-sz*w],[a[0]+sx*w,a[1],a[2]+sz*w],
        [b[0]+sx*w,b[1],b[2]+sz*w],[b[0]-sx*w,b[1],b[2]-sz*w]],'#778a43');
      if(j<2)continue;
      const reach=(up?.64:1.05)*Math.sin(Math.PI*t)**.65;
      for(const side of [-1,1]){
        const tip=[a[0]+sx*side*reach+dx*.35,a[1]-.34*reach,a[2]+sz*side*reach+dz*.35];
        const mid=[a[0]+sx*side*reach*.52+dx*.18,a[1]+.035,a[2]+sz*side*reach*.52+dz*.18];
        leaf([a,[mid[0]-dx*.095,mid[1],mid[2]-dz*.095],tip,[mid[0]+dx*.095,mid[1]-.04,mid[2]+dz*.095]],
          (j+f)%3===0?'#809e48':'#567b38');
      }
    }
  }
  const fronds=new THREE.BufferGeometry();
  fronds.setAttribute('position',new THREE.Float32BufferAttribute(P,3));
  fronds.setAttribute('color',new THREE.Float32BufferAttribute(C,3));fronds.setIndex(I);fronds.computeVertexNormals();
  const tm=new THREE.MeshStandardMaterial({color:'#82684d',roughness:1});
  const fm=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.9,side:THREE.DoubleSide});
  const base=new THREE.CylinderGeometry(1.9,1.9,.1,6);
  const soil=new THREE.MeshStandardMaterial({color:'#657b42',roughness:1});
  const inst=(geo,mat,n,name)=>{const o=new THREE.InstancedMesh(geo,mat,n);o.name=name;o.castShadow=o.receiveShadow=true;group.add(o);return o;};
  const trunks=inst(trunk,tm,trees.length,'Hive palm trunks');
  const crowns=inst(fronds,fm,trees.length,'Hive palm fronds');
  const beds=inst(base,soil,trees.length,'Hive hexagonal planting beds');
  const shrubs=inst(new THREE.IcosahedronGeometry(.5,1),soil,trees.length*6,'Hive planting shrubs');
  const d=new THREE.Object3D();
  trees.forEach(([x,z],i)=>{
    const scale=.86+(i%4)*.065;
    d.position.set(x,.11,z);d.rotation.set(0,i*1.71,0);d.scale.setScalar(scale);d.updateMatrix();
    trunks.setMatrixAt(i,d.matrix);crowns.setMatrixAt(i,d.matrix);
    d.position.set(x,.12,z);d.rotation.set(0,Math.PI/6,0);d.scale.set(1,1,1);d.updateMatrix();beds.setMatrixAt(i,d.matrix);
    for(let k=0;k<6;k++){
      const a=k*Math.PI/3+Math.PI/6;
      d.position.set(x+1.45*Math.cos(a),.35,z+1.45*Math.sin(a));
      d.rotation.set(0,a,0);d.scale.set(1,.7,1);d.updateMatrix();shrubs.setMatrixAt(i*6+k,d.matrix);
    }
  });
  for(const o of [trunks,crowns,beds,shrubs])o.instanceMatrix.needsUpdate=true;
}
