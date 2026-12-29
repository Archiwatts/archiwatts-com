import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const bounds = { x0: 703.26235199, x1: 741.769, z0: 612.97783394, z1: 623.646 };
const cutGLSL = `
  if (vSkateCut.y < 0.65 &&
      vSkateCut.x > 703.26235199 && vSkateCut.x < 741.769 &&
      vSkateCut.z > 612.97783394 && vSkateCut.z < 623.646) discard;
`;

function withGroundOpening(material) {
  const m = material.clone();
  const previous = material.onBeforeCompile;
  const key = material.customProgramCacheKey.bind(material);
  m.onBeforeCompile = (shader, renderer) => {
    previous.call(m, shader, renderer);
    shader.vertexShader = 'varying vec3 vSkateCut;\n' + shader.vertexShader.replace(
      '#include <begin_vertex>',
      '#include <begin_vertex>\n vSkateCut = (modelMatrix * vec4(transformed, 1.0)).xyz;'
    );
    shader.fragmentShader = 'varying vec3 vSkateCut;\n' + shader.fragmentShader.replace(
      '#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\n' + cutGLSL
    );
  };
  m.customProgramCacheKey = () => key() + '-north-beach-opening';
  return m;
}

export function openSkatePlaza(root, THREE, city = false) {
  root.updateWorldMatrix(true, true);
  const region = new THREE.Box3(
    new THREE.Vector3(bounds.x0, -20, bounds.z0),
    new THREE.Vector3(bounds.x1, .65, bounds.z1)
  );
  const materials = new Map();
  const depth = withGroundOpening(new THREE.MeshDepthMaterial({depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide}));
  root.traverse(o => {
    if (!o.isMesh || !o.geometry || !o.material) return;
    if (city && !/^(Island_Earth_Base|NBYC_Civic_Plaza|NBYC_Lawn_Base)$/i.test(o.name)) return;
    if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
    if (!o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld).intersectsBox(region)) return;
    const patch = m => {
      if (!materials.has(m)) materials.set(m, withGroundOpening(m));
      return materials.get(m);
    };
    o.material = Array.isArray(o.material) ? o.material.map(patch) : patch(o.material);
    o.customDepthMaterial = depth;
  });
}

function graffitiTexture(THREE) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1024;
  const c = canvas.getContext('2d');
  let seed = 72194;
  const rnd = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
  const palette = ['#ed69a7','#67c6e6','#f2c54e','#8fd28b','#b083da','#f39b58'];
  function shape(x, y, size, kind, color) {
    c.save(); c.translate(x,y); c.rotate((rnd()-.5)*.45); c.scale(size,size);
    c.fillStyle=color; c.strokeStyle='#514857'; c.lineWidth=.045; c.lineJoin='round'; c.lineCap='round';
    c.beginPath();
    if (kind === 0) {
      for (let k=0;k<10;k++) {
        const a=k*Math.PI/5-Math.PI/2, r=k%2 ? .21 : .47;
        const px=Math.cos(a)*r, py=Math.sin(a)*r;
        if (!k) c.moveTo(px,py); else c.lineTo(px,py);
      }
      c.closePath(); c.fill(); c.stroke();
    } else if (kind === 1) {
      c.moveTo(-.48,-.12);
      c.bezierCurveTo(-.52,-.39,-.23,-.46,-.12,-.26);
      c.bezierCurveTo(.01,-.53,.27,-.42,.29,-.23);
      c.bezierCurveTo(.56,-.22,.57,.12,.35,.18);
      c.bezierCurveTo(.28,.42,.05,.4,-.03,.24);
      c.bezierCurveTo(-.23,.44,-.5,.22,-.4,.08);
      c.closePath(); c.fill(); c.stroke();
    } else if (kind === 2) {
      c.moveTo(-.46,-.24);c.lineTo(.36,-.24);c.lineTo(.48,.19);c.lineTo(-.34,.25);c.closePath();c.fill();c.stroke();
      c.strokeStyle='rgba(255,255,255,.42)';c.lineWidth=.035;
      for(let k=0;k<3;k++){c.beginPath();c.moveTo(-.25+k*.22,-.17);c.lineTo(-.16+k*.22,.17);c.stroke();}
    } else if (kind === 3) {
      c.moveTo(0,-.43);
      for(let k=0;k<5;k++){
        const a=k*Math.PI*2/5;
        c.bezierCurveTo(Math.cos(a-.35)*.58,Math.sin(a-.35)*.58,Math.cos(a+.35)*.58,Math.sin(a+.35)*.58,Math.cos(a+.63)*.16,Math.sin(a+.63)*.16);
      }
      c.closePath(); c.fill(); c.stroke();
    } else {
      c.strokeStyle=color;c.lineWidth=.075;
      c.moveTo(-.44,.15);c.bezierCurveTo(-.16,-.5,-.05,-.43,-.1,-.06);
      c.bezierCurveTo(-.24,.35,.12,.26,.22,-.18);c.lineTo(.42,-.03);c.stroke();
    }
    c.restore();
  }
  for (let row=0;row<5;row++) for(let col=0;col<5;col++){
    if(rnd()<.18)continue;
    shape((col+.5)*204.8+(rnd()-.5)*26,(row+.5)*204.8+(rnd()-.5)*26,
      100+rnd()*55,Math.floor(rnd()*5),palette[Math.floor(rnd()*palette.length)]);
  }
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  return t;
}

export async function restoreSkatePlaza(root, THREE) {
  const gltf = await new GLTFLoader().loadAsync('./models/north-beach-skate-plaza.glb');
  openSkatePlaza(root, THREE);
  const art = graffitiTexture(THREE);
  const mats = new Map();
  gltf.scene.traverse(o => {
    if (!o.isMesh) return;
    const old = o.material, skate = old.name === 'Skate';
    if (!mats.has(old.name)) {
      const m = new THREE.MeshStandardMaterial({color: '#c8c5bc', roughness: .86, side: THREE.DoubleSide});
      m.onBeforeCompile = shader => {
        shader.uniforms.skateArt = {value: art};
        shader.vertexShader = 'varying vec3 vSkateW;\n' + shader.vertexShader.replace(
          '#include <begin_vertex>', '#include <begin_vertex>\n vSkateW = (modelMatrix * vec4(transformed,1.0)).xyz;'
        );
        shader.fragmentShader = 'uniform sampler2D skateArt;\nvarying vec3 vSkateW;\n' + shader.fragmentShader.replace(
          '#include <color_fragment>', `#include <color_fragment>
          vec3 sn = normalize(cross(dFdx(vSkateW), dFdy(vSkateW)));
          vec2 sp = abs(sn.y) > .72 ? vSkateW.xz : vec2(vSkateW.x + vSkateW.z, vSkateW.y * 1.7);
          float grit = fract(sin(dot(floor(sp*55.0),vec2(12.9898,78.233)))*43758.5453);
          diffuseColor.rgb *= .96 + .08 * grit;
          vec2 joint = abs(fract(sp / 3.0) - .5);
          diffuseColor.rgb *= 1.0 - .13 * smoothstep(.475,.5,max(joint.x,joint.y));
          ` + (skate ? `vec4 paint = texture2D(skateArt,sp / 10.0); diffuseColor.rgb = mix(diffuseColor.rgb,paint.rgb,paint.a * .88);` : '')
        );
      };
      m.customProgramCacheKey = () => 'north-beach-concrete-' + skate;
      mats.set(old.name,m);
    }
    o.material = mats.get(old.name);
    o.castShadow = o.receiveShadow = true;
  });
  gltf.scene.name = 'Original North Beach skate plaza';
  root.add(gltf.scene);
}
