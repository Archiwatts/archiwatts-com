// Street connections and site clearance for the Hive and Museum of Emotions.
import { HIVE_STREETS } from './hive-streets.js';
const museumReference = [
  [868.4,308.4],[871.6,299.6],[877.8,287.1],[889.3,270.7],
  [881.3,258.7],[887.3,252.6],[899.3,260.6],[918,247.5],
  [939.3,238.4],[940.1,263.6],[942.2,266.7],[938.3,271.9],
  [973.4,318.6],[982.1,322.2],[988,327.8],[991.8,337.3],
  [990.9,347.6],[986,355.7],[979.3,360.5],[971.2,362.5],
  [962.9,361.3],[954.3,355.8],[948.7,346.4],[912.2,317.2]
];
// Undo the former diagonal placement to align the park with the street grid.
function museumToCity(x,z){
  const c=Math.cos(.7907),s=Math.sin(.7907);
  return [935+c*(x-935)-s*(z-300),300+s*(x-935)+c*(z-300)];
}
const MUSEUM=museumReference.map(([x,z])=>museumToCity(x,z));
const HIVE = [[620,57.2],[785,188.2],[778.2,244.3],[791.5,244.3],
  [791.5,251.5],[751.3,263.5],[547.4,259.6],[547.4,195],[522.5,174.5]];
const CANAL=[[510.79,259.56],[524.49,259.56],[742.79,263.16],[748.39,263.76],
  [757.49,262.66],[770.49,259.66],[787.59,252.16],[787.59,284.16],[510.79,284.16]];
const LINKS = [
  [[780,230,.12],[797.5,230,.11]],
  [[813,230,.11],[815.2,230,.11],[815.2,276,.11],[835,276,.11]],
  [[835,276,.11],[862,276,.11],[880,259,.11],[884,258,-.43]],
  [[917,368,-.43],[921,375,.11],[930,383,.11]],
  [[585,292,.11],[585,295,.11]],
  [[655,292,.11],[655,318,.11]],
  [[884,258,.11],[900,241,.11],[918,231,.11],[931,239,-.43]],
  [[871,309,.11],[899,300,.11],[911,295,-.43]],
  [[901,343,.11],[916,337,-.43]]
];
const PARK_LOOP=[[850,276],[859,291],[872,309],[890,328],[904,347],[908,362],[921,375]];
function corridor(a,b,w){
  const d=Math.hypot(b[0]-a[0],b[1]-a[1])||1;
  const x=-(b[1]-a[1])*w/d,z=(b[0]-a[0])*w/d;
  return [[a[0]+x,a[1]+z],[b[0]+x,b[1]+z],[b[0]-x,b[1]-z],[a[0]-x,a[1]-z]];
}
const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
function inside(p,poly){
  let yes=false;
  for(let i=0,j=poly.length-1;i<poly.length;j=i++){
    const a=poly[i],b=poly[j];
    if((a[1]>p[1])!==(b[1]>p[1]) && p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])yes=!yes;
  }
  return yes;
}
function bounds(poly){
  return [Math.min(...poly.map(p=>p[0])),Math.min(...poly.map(p=>p[1])),
    Math.max(...poly.map(p=>p[0])),Math.max(...poly.map(p=>p[1]))];
}
const overlaps=(a,b)=>a[0]<=b[2]&&a[2]>=b[0]&&a[1]<=b[3]&&a[3]>=b[1];
function hits(a,b,c,poly){
  const tri=[a,b,c],bb=bounds(tri);
  if(!overlaps(bb,bounds(poly)))return false;
  if(tri.some(p=>inside(p,poly)))return true;
  if(poly.some(p=>{
    const d=[cross(a,b,p),cross(b,c,p),cross(c,a,p)];
    return Math.abs(cross(a,b,c))>1e-8&&(d.every(v=>v>=0)||d.every(v=>v<=0));
  }))return true;
  for(let i=0;i<3;i++)for(let j=0;j<poly.length;j++){
    const p=tri[i],q=tri[(i+1)%3],r=poly[j],s=poly[(j+1)%poly.length];
    if(cross(p,q,r)*cross(p,q,s)<0&&cross(r,s,p)*cross(r,s,q)<0)return true;
  }
  return false;
}

// Remove whole connected buildings and street objects where they occupy a site.
function clearObjects(o,polys,THREE){
  const g=o.geometry,p=g.attributes.position,ix=g.index,n=ix?ix.count:p.count;
  const world=[],v=new THREE.Vector3();
  for(let i=0;i<p.count;i++){
    v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);
    world.push([v.x,v.z]);
  }
  const parent=new Int32Array(n/3),keys=new Map(),bad=new Uint8Array(n/3);
  function find(i){while(parent[i]!==i){parent[i]=parent[parent[i]];i=parent[i];}return i;}
  const index=i=>ix?ix.getX(i):i;
  const pbs=polys.map(bounds);
  for(let t=0;t<n/3;t++){
    parent[t]=t;
    const tri=[world[index(3*t)],world[index(3*t+1)],world[index(3*t+2)]];
    for(const q of tri){
      const key=Math.round(q[0]*20)+','+Math.round(q[1]*20);
      if(keys.has(key)){const a=find(t),b=find(keys.get(key));if(a!==b)parent[a]=b;}
      else keys.set(key,t);
    }
    const bb=bounds(tri);
    for(let j=0;j<polys.length;j++)if(overlaps(bb,pbs[j])&&hits(...tri,polys[j])){bad[t]=1;break;}
  }
  const removed=new Set();
  for(let t=0;t<n/3;t++)if(bad[t])removed.add(find(t));
  if(!removed.size)return;
  const keep=[];
  for(let t=0;t<n/3;t++)if(!removed.has(find(t)))keep.push(index(t*3),index(t*3+1),index(t*3+2));
  const out=g.clone();out.setIndex(keep);out.clearGroups();
  if(!out.attributes.normal)out.computeVertexNormals();
  o.geometry=out;
}

// Subtract a concave site footprint from flat terrain and street surfaces.
function cutSurface(o,poly,THREE){
  const g=o.geometry,p=g.attributes.position,ix=g.index,n=ix?ix.count:p.count;
  const contour=poly.map(q=>new THREE.Vector2(...q));
  const cutters=THREE.ShapeUtils.triangulateShape(contour,[]).map(t=>{
    const q=t.map(i=>poly[i]);
    if(cross(...q)<0)q.reverse();
    return {q,bb:bounds(q)};
  });
  const pb=bounds(poly),v=new THREE.Vector3(),world=[],ys=[];
  for(let i=0;i<p.count;i++){
    v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);world.push([v.x,v.z]);ys.push(v.y);
  }
  const attrs=Object.entries(g.attributes).filter(([,a])=>!a.isInterleavedBufferAttribute);
  const extra=Object.fromEntries(attrs.map(([k])=>[k,[]]));
  const index=i=>ix?ix.getX(i):i, out=[];
  const mix=(a,b,t)=>({x:a.x+(b.x-a.x)*t,z:a.z+(b.z-a.z)*t,w:a.w.map((v,i)=>v+(b.w[i]-v)*t)});
  function split(poly,A,B){
    const ins=[],outs=[];
    for(let i=0;i<poly.length;i++){
      const a=poly[i],b=poly[(i+1)%poly.length];
      const da=(B[0]-A[0])*(a.z-A[1])-(B[1]-A[1])*(a.x-A[0]);
      const db=(B[0]-A[0])*(b.z-A[1])-(B[1]-A[1])*(b.x-A[0]);
      (da>=0?ins:outs).push(a);
      if((da>=0)!==(db>=0)){const c=mix(a,b,da/(da-db));ins.push(c);outs.push(c);}
    }
    return [ins,outs];
  }
  let changed=false,added=0;
  function emit(poly,ids){
    if(poly.length<3)return;
    const vi=poly.map(q=>{
      const orig=q.w.findIndex(w=>w>1-1e-9);
      if(orig>=0)return ids[orig];
      const k=p.count+added++;
      for(const [name,attr] of attrs){
        const dst=extra[name];
        for(let j=0;j<attr.itemSize;j++){
          let val=0;
          for(let t=0;t<3;t++)val+=q.w[t]*attr.getComponent(ids[t],j);
          dst.push(val);
        }
      }
      return k;
    });
    for(let i=1;i+1<vi.length;i++)out.push(vi[0],vi[i],vi[i+1]);
  }
  for(let i=0;i<n;i+=3){
    const ids=[index(i),index(i+1),index(i+2)],pts=ids.map(j=>world[j]),bb=bounds(pts);
    if(!overlaps(bb,pb)||ids.every(j=>ys[j]<-3)||Math.abs(cross(...pts))<1e-9){out.push(...ids);continue;}
    let pieces=[pts.map((q,j)=>({x:q[0],z:q[1],w:[0,1,2].map(k=>+(k===j))}))];
    let touched=false;
    for(const cut of cutters){
      if(!overlaps(bb,cut.bb))continue;
      const next=[];
      for(const piece of pieces){
        if(!overlaps(bounds(piece.map(q=>[q.x,q.z])),cut.bb)){next.push(piece);continue;}
        let rem=piece;const outside=[];
        for(let j=0;j<3&&rem.length>=3;j++){
          const [a,b]=split(rem,cut.q[j],cut.q[(j+1)%3]);
          if(b.length>=3)outside.push(b);
          rem=a;
        }
        if(rem.length>=3){touched=true;next.push(...outside);}
        else next.push(piece);
      }
      pieces=next;
    }
    if(!touched)out.push(...ids);
    else {changed=true;for(const piece of pieces)emit(piece,ids);}
  }
  if(!changed)return;
  const result=new THREE.BufferGeometry();
  for(const [name,attr] of attrs){
    const data=new Float32Array((p.count+added)*attr.itemSize);
    for(let i=0;i<p.count;i++)for(let j=0;j<attr.itemSize;j++)data[i*attr.itemSize+j]=attr.getComponent(i,j);
    data.set(extra[name],p.count*attr.itemSize);
    result.setAttribute(name,new THREE.BufferAttribute(data,attr.itemSize));
  }
  result.setIndex(out);
  if(!result.attributes.normal)result.computeVertexNormals();
  result.computeBoundingBox();result.computeBoundingSphere();o.geometry=result;
}

export function prepareCulturalSites(root,THREE){
  root.updateMatrixWorld(true);
  const objects=[];
  root.traverse(o=>{if(o.isMesh)objects.push(o);});
  const clearAreas=[MUSEUM,HIVE,corridor([835,276],[880,259],1.8),
    ...HIVE_STREETS.flatMap(line=>line.slice(1).map((b,i)=>corridor(line[i],b,6.5))),
    ...LINKS.flatMap(line=>line.slice(1).map((b,i)=>corridor(line[i],b,1.8))),
    ...PARK_LOOP.slice(1).map((b,i)=>corridor(PARK_LOOP[i],b,2.8))];
  const allBounds=clearAreas.map(bounds);
  for(const o of objects){
    const name=o.name||'';
    if(name==='ME1_Entry_Walk'){o.visible=false;continue;}
    if(!o.geometry?.attributes.position)continue;
    o.geometry.computeBoundingBox();
    const box=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);
    const bb=[box.min.x,box.min.z,box.max.x,box.max.z];
    if(!allBounds.some(b=>overlaps(bb,b)))continue;
    if(/^(OSM_Buildings|Dense_Houses|Parked_Cars|Street_Trees|Traffic_Signals|Project_Rough_Foundations)/i.test(name)){
      clearObjects(o,clearAreas,THREE);
    } else if (/^(Island_Earth_Base|Island_Geo_Sculpted|OSM_Roads_|Site_Parking_|Project_Forecourt_Plazas|Project_Pedestrian_Walkways)/i.test(name)){
      cutSurface(o,MUSEUM,THREE);
      if(/^OSM_Roads_/.test(name)){
        cutSurface(o,HIVE,THREE);
        cutSurface(o,CANAL,THREE);
        cutSurface(o,[[585,258],[599,258],[599,295],[585,295]],THREE);
      }
    }
  }
}

export function refineMuseum(root,THREE){
  root.updateWorldMatrix(true,true);
  const a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3();
  root.traverse(o=>{
    if(!o.isMesh||o.name!=='Stone')return;
    const g=o.geometry,p=g.attributes.position,ix=g.index,n=ix?ix.count:p.count,keep=[];
    const index=i=>ix?ix.getX(i):i;
    for(let i=0;i<n;i+=3){
      const ids=[index(i),index(i+1),index(i+2)];
      a.fromBufferAttribute(p,ids[0]).applyMatrix4(o.matrixWorld);
      b.fromBufferAttribute(p,ids[1]).applyMatrix4(o.matrixWorld);
      c.fromBufferAttribute(p,ids[2]).applyMatrix4(o.matrixWorld);
      const dist=(u,v)=>Math.hypot(u.x-v.x,u.z-v.z);
      const len=Math.max(dist(a,b),dist(b,c),dist(c,a));
      const area=Math.abs((b.x-a.x)*(c.z-a.z)-(b.z-a.z)*(c.x-a.x))*.5;
      if(len>45&&area/len<.3)continue;
      keep.push(...ids);
    }
    const out=g.clone();out.setIndex(keep);out.clearGroups();o.geometry=out;
  });
}

export function buildCulturalLinks(THREE,gaps){
  const group=new THREE.Group();group.name='Cultural district walking connections';
  const pixels=new Uint8Array(128*128*4);
  for(let y=0;y<128;y++)for(let x=0;x<128;x++){
    const row=Math.floor(y/32),xx=(x+(row%2)*16)%128;
    const joint=y%32<2||xx%32<2;
    const tone=joint?207:239+((Math.floor(xx/32)*7+row*11)%13);
    const k=(y*128+x)*4;pixels.set([tone,tone,tone,255],k);
  }
  const tile=new THREE.DataTexture(pixels,128,128,THREE.RGBAFormat);
  tile.colorSpace=THREE.SRGBColorSpace;tile.wrapS=tile.wrapT=THREE.RepeatWrapping;
  tile.magFilter=THREE.LinearFilter;tile.minFilter=THREE.LinearMipmapLinearFilter;
  tile.generateMipmaps=true;tile.needsUpdate=true;
  const paving=new THREE.MeshStandardMaterial({color:'#c9c0af',map:tile,roughness:.93,side:THREE.DoubleSide});
  const edge=new THREE.MeshStandardMaterial({color:'#a8a092',roughness:.9,side:THREE.DoubleSide});
  const paint=new THREE.MeshStandardMaterial({color:'#e5e0d1',roughness:.85,polygonOffset:true,polygonOffsetFactor:-3});
  const soil=new THREE.MeshStandardMaterial({color:'#66754a',roughness:1});
  const leaf=new THREE.MeshStandardMaterial({color:'#647f43',roughness:.92});
  const trunk=new THREE.MeshStandardMaterial({color:'#71553d',roughness:1});
  const metal=new THREE.MeshStandardMaterial({color:'#55554d',roughness:.6,metalness:.3});
  const wood=new THREE.MeshStandardMaterial({color:'#98734e',roughness:.83});
  function mesh(g,m,name){
    if(m===paving&&!g.attributes.uv){
      const a=g.attributes.position,uv=[];
      for(let i=0;i<a.count;i++)uv.push(a.getX(i)/2.4,a.getZ(i)/2.4);
      g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
    }
    const o=new THREE.Mesh(g,m);o.name=name;o.receiveShadow=true;group.add(o);return o;
  }
  function box(x,y,z,w,h,d,m,name){
    const o=mesh(new THREE.BoxGeometry(w,h,d),m,name);o.position.set(x,y,z);return o;
  }
  function walk(line,width){
    const pos=[],idx=[],side=[],si=[];
    for(let i=0;i<line.length;i++){
      const p=line[i],a=line[Math.max(0,i-1)],b=line[Math.min(line.length-1,i+1)];
      const len=Math.hypot(b[0]-a[0],b[1]-a[1])||1;
      const dx=-(b[1]-a[1])/len*width*.5,dz=(b[0]-a[0])/len*width*.5;
      for(const s of [-1,1]){
        const x=p[0]+s*dx,z=p[1]+s*dz;
        pos.push(x,p[2],z);side.push(x,p[2],z,x,Math.min(-.08,p[2]-.12),z);
      }
      if(i){const k=i*2;idx.push(k-2,k,k-1,k-1,k,k+1);
        const j=i*4;si.push(j-4,j-3,j,j-3,j+1,j,j-2,j+2,j-1,j-1,j+2,j+3);}
    }
    for(const [p,ix,m] of [[pos,idx,paving],[side,si,edge]]){
      const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));
      g.setIndex(ix);g.computeVertexNormals();mesh(g,m,'Cultural district path');
    }
  }
  LINKS.forEach(line=>walk(line,2.6));
  const curve=new THREE.CatmullRomCurve3(PARK_LOOP.map(([x,z])=>new THREE.Vector3(x,0,z)),false,'centripetal');
  walk(curve.getPoints(120).map(p=>[p.x,p.z,.095]),2.4);
  // Marked crossings on the existing carriageways.
  for(const z of [230,276])for(let i=0;i<8;i++)
    box(805.3,.027,z+(i-3.5)*.78,10.4,.014,.43,paint,'Cultural crossing');
  for(const [x,z,depth] of [[585,300,8]])for(let i=0;i<8;i++)
    box(x+(i-3.5)*.78,.027,z,.43,.014,depth,paint,'Promenade crossing');
  // Fill only gaps in the registered museum paving, leaving its recessed rooms open.
  if(gaps?.length){
    const p=[];
    for(const tri of gaps)for(const [x,z] of tri){const q=museumToCity(x,z);p.push(q[0],-.57,q[1]);}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));
    g.computeVertexNormals();mesh(g,paving,'Museum paving infill');
  }
  const p=[],ix=[];
  for(const [x,z] of MUSEUM)p.push(x,.005,z,x,-.65,z);
  for(let i=0;i<MUSEUM.length;i++){
    const a=i*2,b=((i+1)%MUSEUM.length)*2;ix.push(a,a+1,b,a+1,b+1,b);
  }
  const rim=new THREE.BufferGeometry();rim.setAttribute('position',new THREE.Float32BufferAttribute(p,3));
  rim.setIndex(ix);rim.computeVertexNormals();mesh(rim,edge,'Museum grade edge');
  function planter(x,z,w,d){
    box(x,.13,z,w,.26,d,edge,'Cultural planting curb');
    box(x,.27,z,w-.3,.09,d-.3,soil,'Cultural planting soil');
    const t=mesh(new THREE.CylinderGeometry(.12,.19,3.4,8),trunk,'Cultural tree trunk');
    t.position.set(x,1.95,z);t.castShadow=true;
    for(let i=0;i<5;i++){
      const a=i*2.4,can=mesh(new THREE.IcosahedronGeometry(1,1),leaf,'Cultural tree crown');
      can.position.set(x+.75*Math.cos(a),3.55+(i%2)*.48,z+.75*Math.sin(a));
      can.scale.set(1.25,1.25,1.25);can.castShadow=true;
    }
  }
  for(const [x,z,w,d] of [[790,219,3,5]])planter(x,z,w,d);
  const turf=new THREE.MeshStandardMaterial({color:'#738a4f',roughness:1});
  const lowLeaf=new THREE.MeshStandardMaterial({color:'#82954e',roughness:.95});
  function garden(x,z,w,d,angle,tree=false){
    const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=-angle*Math.PI/180;group.add(g);
    function part(geo,mat,px,py,pz,sx=1,sy=1,sz=1){
      const o=new THREE.Mesh(geo,mat);o.position.set(px,py,pz);o.scale.set(sx,sy,sz);
      o.receiveShadow=true;g.add(o);return o;
    }
    part(new THREE.CylinderGeometry(1,1,.12,32),edge,0,.05,0,w,1,d);
    part(new THREE.CylinderGeometry(1,1,.06,32),turf,0,.13,0,w-.18,1,d-.18);
    for(let i=0;i<7;i++){
      const a=i*Math.PI*2/7;
      const shrub=part(new THREE.IcosahedronGeometry(1,1),lowLeaf,
        Math.cos(a)*w*.68,.3,Math.sin(a)*d*.62,.36,.28,.36);
      shrub.castShadow=true;
    }
    if(tree){
      const t=part(new THREE.CylinderGeometry(.12,.19,3.2,8),trunk,0,1.75,0);t.castShadow=true;
      for(let i=0;i<5;i++){
        const a=i*2.4;
        const crown=part(new THREE.IcosahedronGeometry(1,1),leaf,
          .68*Math.cos(a),3.35+(i%2)*.48,.68*Math.sin(a),1.15,1.15,1.15);
        crown.castShadow=true;
      }
    }
  }
  for(const [x,z,w,d,a,t] of [[837,291,3.5,2,20,1],[849,302,3.5,2,0,1],
    [861,321,2.5,1.5,30,0],[879,343,4,1.5,15,1],
    [891,360,4,1.5,18,0],[900,377,3.5,1.5,30,0]])
    garden(x,z,w,d,a,!!t);
  function bench(x,z,yaw){
    const g=new THREE.Group();g.position.set(x,.1,z);g.rotation.y=yaw;group.add(g);
    for(const xx of [-.72,.72]){
      const leg=new THREE.Mesh(new THREE.BoxGeometry(.12,.44,.48),metal);
      leg.position.set(xx,.22,0);g.add(leg);
    }
    for(let i=0;i<4;i++){
      const seat=new THREE.Mesh(new THREE.BoxGeometry(1.9,.075,.105),wood);
      seat.position.set(0,.47,(i-1.5)*.13);seat.castShadow=true;g.add(seat);
    }
  }
  bench(850,294,Math.PI/2);bench(875,326,Math.PI/2);bench(912,366,0);
  bench(785,235,0);
  return group;
}
