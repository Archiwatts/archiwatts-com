// Pedestrian connections around the Venice apartment blocks.
export function buildVenicePaths(THREE) {
  const group=new THREE.Group();
  group.name='Venice_Pedestrian_Connections';
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=256;
  const ctx=canvas.getContext('2d');
  ctx.fillStyle='#aaa69c';ctx.fillRect(0,0,256,256);
  for(let row=0;row<8;row++) for(let col=-1;col<5;col++){
    const x=col*64+(row%2)*32, y=row*32;
    const tone=180+((row*17+col*11+256)%13);
    ctx.fillStyle='rgb('+tone+','+(tone-5)+','+(tone-14)+')';
    ctx.fillRect(x+1,y+1,62,30);
  }
  const tex=new THREE.CanvasTexture(canvas);
  tex.colorSpace=THREE.SRGBColorSpace;
  tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.anisotropy=8;
  const paving=new THREE.MeshStandardMaterial({map:tex,roughness:0.86});
  const curb=new THREE.MeshStandardMaterial({color:0xaaa497,roughness:0.84});
  function path(points,width,height) {
    const curve=new THREE.CatmullRomCurve3(points.map(([x,z])=>new THREE.Vector3(x,0,z)),false,'centripetal');
    const steps=Math.max(8,Math.ceil(curve.getLength()/0.7));
    const pos=[],uv=[],idx=[],sidePos=[],sideIdx=[];
    let distance=0,prev=null;
    for(let i=0;i<=steps;i++){
      const t=i/steps,p=curve.getPointAt(t),dir=curve.getTangentAt(t);
      const nx=-dir.z,nz=dir.x;
      if(prev)distance+=p.distanceTo(prev);prev=p;
      for(const s of [-1,1]){
        pos.push(p.x+nx*width*.5*s,height,p.z+nz*width*.5*s);
        uv.push((s+1)*width/4,distance/2);
        sidePos.push(p.x+nx*width*.5*s,height,p.z+nz*width*.5*s,
                     p.x+nx*width*.5*s,-0.055,p.z+nz*width*.5*s);
      }
      if(i<steps){
        const a=2*i;idx.push(a,a+1,a+2,a+1,a+3,a+2);
        const k=4*i;sideIdx.push(k,k+1,k+4,k+1,k+5,k+4,k+2,k+6,k+3,k+3,k+6,k+7);
      }
    }
    const top=new THREE.BufferGeometry();
    top.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
    top.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
    top.setIndex(idx);top.computeVertexNormals();
    const sides=new THREE.BufferGeometry();
    sides.setAttribute('position',new THREE.Float32BufferAttribute(sidePos,3));
    sides.setIndex(sideIdx);sides.computeVertexNormals();
    for(const [g,m] of [[top,paving],[sides,curb]]){
      const o=new THREE.Mesh(g,m);o.receiveShadow=true;group.add(o);
    }
  }
  path([[104,834],[130,834],[160,833],[195,832],[228,832],[266.5,833]],2.6,0.055);
  path([[265.7,833],[266.0,856],[266.0,887],[265.7,918],[266.5,944]],2.4,0.063);
  path([[108,917],[140,917],[174,918],[209,919],[240,919],[265.7,918]],2.6,0.067);
  path([[193,810.5],[193,820],[195,832]],2.4,0.075);
  path([[195,832],[195,841],[195,845]],2.0,0.076);
  path([[131,834],[131,839],[132,845]],2.0,0.076);
  path([[175,833],[175,839],[175,845]],2.0,0.076);
  path([[244,832],[244,839],[244,845]],2.0,0.076);
  path([[211,919],[211,901],[211,883]],2.0,0.077);
  path([[247,919],[247,900],[247,882]],2.0,0.078);
  path([[212,919],[212,934],[212,948.5]],2.4,0.079);
  return group;
}
