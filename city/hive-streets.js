import mesh from './hive-street-mesh.js';
export const HIVE_STREETS=[
  [[592,40],[592,88],[620,51],[742,148],[805,151]],
  [[742,148],[790,182],[805,195]],
  [[592,88],[519,174],[500,196],[500,280],[518,300],[592,300]],
  [[592,300],[655,300],[740,300],[805,300]]
];
export function buildHiveStreets(THREE,city){
  const group=new THREE.Group();group.name='Hive city street network';
  function cityMat(name,color){
    const m=city.getObjectByName(name)?.material;
    const out=m&&!Array.isArray(m)?m.clone():new THREE.MeshStandardMaterial({color,roughness:.9});
    out.side=THREE.DoubleSide;return out;
  }
  const asphalt=cityMat('OSM_Roads_Asphalt',0x42474a);
  const sidewalk=cityMat('OSM_Roads_Curbs_Sidewalks',0xb6b1a6);
  function surface(tris,y,mat,name){
    const p=[],uv=[],norm=[];
    for(const tri of tris){
      const [a,b,c]=tri;
      const order=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])>0?[a,c,b]:tri;
      for(const [x,z] of order){p.push(x,y,z);uv.push(x*.24,z*.24);norm.push(0,1,0);}
    }
    const g=new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));
    g.setAttribute('normal',new THREE.Float32BufferAttribute(norm,3));
    g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
    const o=new THREE.Mesh(g,mat);o.name=name;o.receiveShadow=true;group.add(o);
  }
  surface(mesh.road,.20,asphalt,'Hive carriageway');
  surface(mesh.side,.23,sidewalk,'Hive street sidewalk');
  const yellow=new THREE.MeshStandardMaterial({color:0xd9b451,roughness:.85});
  const white=new THREE.MeshStandardMaterial({color:0xe5dfcc,roughness:.85});
  const marks=new THREE.InstancedMesh(new THREE.PlaneGeometry(.22,3.6).rotateX(-Math.PI/2),yellow,mesh.marks.length);
  const d=new THREE.Object3D();
  mesh.marks.forEach(([x,z,a],i)=>{
    d.position.set(x,.214,z);d.rotation.y=a;d.updateMatrix();marks.setMatrixAt(i,d.matrix);
  });
  marks.name='Hive lane markings';group.add(marks);
  const crossings=new THREE.InstancedMesh(new THREE.PlaneGeometry(.43,7.5).rotateX(-Math.PI/2),white,14);
  let i=0;
  for(const x of [655,710])for(let j=0;j<7;j++){
    d.position.set(x+(j-3)*.8,.216,300);d.rotation.y=0;d.updateMatrix();crossings.setMatrixAt(i++,d.matrix);
  }
  crossings.name='Hive waterfront crossings';group.add(crossings);
  return group;
}
