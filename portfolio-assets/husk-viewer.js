// Husk of a Star: orbit viewer for the clean two-part model (Lower_Hemisphere + Upper_Hemisphere, split at Y = 0).
// Modes follow the owner's handoff notes: completed sculpture, exploded print kit, section cut, mesh.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const box = document.getElementById('artist-model'), st = document.getElementById('artist-status');
const bar = document.getElementById('husk-modes');
const scene = new THREE.Scene(); scene.background = new THREE.Color('#292b30');
const cam = new THREE.PerspectiveCamera(38, 1, 0.1, 100); cam.position.set(2.9, 1.4, 3.2);
const ren = new THREE.WebGLRenderer({ antialias: true });
ren.setPixelRatio(Math.min(devicePixelRatio, 1.75)); ren.outputColorSpace = THREE.SRGBColorSpace;
ren.toneMapping = THREE.ACESFilmicToneMapping; ren.localClippingEnabled = true;
ren.domElement.style.display = 'block'; box.append(ren.domElement);
const ctl = new OrbitControls(cam, ren.domElement);
Object.assign(ctl, { enableDamping: true, minDistance: 2.2, maxDistance: 7.5, enablePan: false, autoRotate: !matchMedia('(prefers-reduced-motion: reduce)').matches, autoRotateSpeed: 0.6 });
ctl.target.set(0, 0, 0);
ctl.addEventListener('start', () => { ctl.autoRotate = false; });
scene.add(new THREE.AmbientLight(0xffffff, 0.45));
const key = new THREE.DirectionalLight(0xfff4e6, 1.8); key.position.set(4, 6, 4); scene.add(key);
const rim = new THREE.DirectionalLight(0xa7c0db, 0.9); rim.position.set(-4, -2, -4); scene.add(rim);

const cut = new THREE.Plane(new THREE.Vector3(0, 0, -1), 0);   // keeps the half nearer the default camera's left; z <= 0 removed
const mat = new THREE.MeshStandardMaterial({ color: '#ECE6DC', roughness: 0.82, metalness: 0.04, flatShading: true, side: THREE.DoubleSide });
const wire = new THREE.MeshBasicMaterial({ color: '#cfc8bc', wireframe: true, transparent: true, opacity: 0.55 });
let lower, upper, ty = { u: 0, l: 0 };

new ResizeObserver(() => { const w = box.clientWidth, h = box.clientHeight; cam.aspect = w / h; cam.updateProjectionMatrix(); ren.setSize(w, h); }).observe(box);

function mode(m) {
  for (const b of bar.querySelectorAll('button')) b.setAttribute('aria-pressed', b.dataset.m === m ? 'true' : 'false');
  ty = m === 'kit' ? { u: 0.65, l: -0.35 } : { u: 0, l: 0 };
  mat.clippingPlanes = m === 'section' ? [cut] : [];
  mat.needsUpdate = true;
  for (const o of [lower, upper]) if (o) o.material = m === 'mesh' ? wire : mat;
  ctl.maxDistance = m === 'kit' ? 8.5 : 7.5;
}
bar.addEventListener('click', e => { const b = e.target.closest('button[data-m]'); if (b) mode(b.dataset.m); });

new GLTFLoader().load(window.artistModelUrl, g => {
  scene.add(g.scene);
  lower = g.scene.getObjectByName('Lower_Hemisphere'); upper = g.scene.getObjectByName('Upper_Hemisphere');
  st.hidden = true; bar.hidden = false; mode('done'); window.artistBookReady = true;
}, ev => { if (ev.total) st.textContent = 'Loading artist book… ' + Math.round(ev.loaded / ev.total * 100) + '%'; },
() => { st.textContent = 'The model could not be loaded. Please reload the page.'; });

ren.setAnimationLoop(() => {
  if (upper) upper.position.y += (ty.u - upper.position.y) * 0.08;
  if (lower) lower.position.y += (ty.l - lower.position.y) * 0.08;
  ctl.update(); ren.render(scene, cam);
});
