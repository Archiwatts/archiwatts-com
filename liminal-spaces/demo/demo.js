/* Liminal Spaces web demo, in three parts: the Shed, the yellow rooms and the Museum of Emotions. Models, lamps and shadows come from the game and are baked ahead of time. x and y are the floor, z is up, in metres. */
import * as THREE from 'three';
const $ = i => document.getElementById(i), touch = matchMedia('(pointer:coarse)').matches, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
let es = false; try { es = localStorage.getItem('aw-lang') === 'es'; } catch (e) {}
const ES = { 'Walk': 'Caminar', 'Look around': 'Mirar', 'Sprint': 'Correr', 'Crouch, stand up': 'Agacharse, levantarse', 'Jump': 'Saltar', 'Flashlight': 'Linterna', 'Mouse': 'Ratón', 'Ctrl or C': 'Ctrl o C', 'Space': 'Espacio', 'Left thumb': 'Pulgar izquierdo', 'Right thumb': 'Pulgar derecho', 'Walk. Push far to run': 'Caminar. Empuja más para correr', 'Light': 'Luz', 'Play': 'Jugar', 'Loading': 'Cargando', 'Paused': 'En pausa', 'Keep playing': 'Seguir jugando', 'You got out': 'Saliste', 'Play again': 'Jugar otra vez', 'Back to Liminal Spaces': 'Volver a Liminal Spaces',
  'LOOK FOR THE EXIT SIGN.': 'BUSCA EL LETRERO DE SALIDA.', 'F  FLASHLIGHT': 'F  LINTERNA', 'LIGHT BUTTON  FLASHLIGHT': 'BOTÓN LUZ  LINTERNA', 'This demo needs a browser with 3D graphics (WebGL).': 'Esta demo necesita un navegador con gráficos 3D (WebGL).', 'The demo could not load. Check the connection and reload.': 'La demo no pudo cargar. Revisa la conexión y recarga.',
  'Open doors, use things': 'Abrir puertas, usar cosas', 'Use': 'Usar', 'Or start at': 'O empieza en', 'Yellow rooms': 'Cuartos amarillos', 'The Shed': 'The Shed', 'You found a way out': 'Encontraste una salida', 'LOADING THE MUSEUM': 'CARGANDO EL MUSEO', 'LOADING': 'CARGANDO',
  'W A S D  WALK      MOUSE  LOOK AROUND': 'W A S D  CAMINAR      RATÓN  MIRAR', 'LEFT THUMB  WALK      RIGHT THUMB  LOOK': 'IZQUIERDA  CAMINAR      DERECHA  MIRAR', 'WALK UP TO THE BARN DOOR.': 'CAMINA HASTA LA PUERTA DEL GRANERO.', 'TURN THE POWER ON.  THE PANEL IS ON THE FAR WALL.': 'ENCIENDE LA LUZ.  EL PANEL ESTÁ EN LA PARED DEL FONDO.', 'TURN AROUND.': 'DATE LA VUELTA.', 'SOMEBODY IS OUTSIDE.  GO AND LOOK.': 'HAY ALGUIEN AFUERA.  VE A MIRAR.',
  'OPEN BARN DOOR': 'ABRIR PUERTA', 'TURN POWER ON': 'ENCENDER LA LUZ', 'ELEVATOR: GO DOWN': 'ELEVADOR: BAJAR', 'ELEVATOR: GO UP': 'ELEVADOR: SUBIR', 'FIND THE ROUND ROOM IN THE CENTER.': 'ENCUENTRA EL CUARTO REDONDO DEL CENTRO.', 'THE WAY IN:  AHEAD': 'EL CAMINO:  ADELANTE', 'THE WAY IN:  LEFT': 'EL CAMINO:  IZQUIERDA', 'THE WAY IN:  RIGHT': 'EL CAMINO:  DERECHA', 'THE WAY IN:  BEHIND YOU': 'EL CAMINO:  DETRÁS DE TI',
  'THE SHED': 'THE SHED', "24' x 36' post-frame shop": "taller de postes de 24' x 36'", 'entrance hall': 'vestíbulo', 'maze': 'laberinto', 'center': 'centro', 'garden': 'jardín', 'yellow room': 'cuarto amarillo',
  [$('intro').textContent]: 'Una demo corta en el navegador, con tres lugares del juego: The Shed, los cuartos amarillos y el Museum of Emotions. Toma unos cinco minutos y es mejor con audífonos.', [$('endp').textContent]: 'Este es el final de la demo. En el juego completo este cuarto lleva a más proyectos reales de ArchiWatts. El juego completo es para PC y sigue en pruebas.' };
const t = s => es && ES[s] || s;
if (touch) $('keys').innerHTML = '<dt>Left thumb</dt><dd>Walk. Push far to run</dd><dt>Right thumb</dt><dd>Look around</dd><dt>Use</dt><dd>Open doors, use things</dd><dt>Light</dt><dd>Flashlight</dd>';
if (es) { document.documentElement.lang = 'es'; document.querySelectorAll('h1,p,dt,dd,button,a').forEach(e => { e.textContent = t(e.textContent); }); }

const WALK = 1.9, RUN = 4.2, R = .26, EYE = 1.56, FLOOR = -2.85, STEPS = [.68, 1.46, 2.19, 2.96, 3.68, 4.42, 5.13, 5.88, 6.62, 7.31];
let ren; try { ren = new THREE.WebGLRenderer({ canvas: $('c'), antialias: false, powerPreference: 'high-performance' }); } catch (e) { $('intro').textContent = t('This demo needs a browser with 3D graphics (WebGL).'); $('go').hidden = true; throw e; }
ren.outputColorSpace = THREE.LinearSRGBColorSpace; ren.autoClear = false;
const scene = new THREE.Scene(), shedS = new THREE.Scene(), musS = new THREE.Scene(), cam = new THREE.PerspectiveCamera(66, 1, .05, 160); cam.up.set(0, 0, 1);
const rt = new THREE.WebGLRenderTarget(4, 4, { samples: 4, type: THREE.HalfFloatType });
const U = { a0: { value: null }, a1: { value: null }, b0: { value: null }, b1: { value: null }, paper: { value: null }, grid: { value: new THREE.Vector4() }, lamps: { value: 1 }, eye: { value: cam.position }, dir: { value: new THREE.Vector3() }, torch: { value: 0 } };

const VERT = `varying vec3 P,N;void main(){P=position;N=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`;
const FRAG = `precision highp float;varying vec3 P,N;uniform sampler2D a0,a1,b0,b1,paper;uniform vec4 grid;uniform float lamps,torch,rough,flat_,glow;uniform vec3 eye,dir,tint;uniform int kind;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float cube(sampler2D A,sampler2D B,vec2 uv,vec3 n,float s){float v=(clamp(uv.y,.0015,.9985)+s)/3.;vec3 a=texture2D(A,vec2(uv.x,v)).rgb,b=texture2D(B,vec2(uv.x,v)).rgb;a*=a;b*=b;vec3 q=n*n;return q.x*(n.x>0.?a.r:a.g)+q.y*(n.y>0.?a.b:b.r)+q.z*(n.z>0.?b.g:b.b);}
float vol(sampler2D A,sampler2D B,vec2 uv,vec3 n){float z=P.z;return z<-1.45?mix(cube(A,B,uv,n,0.),cube(A,B,uv,n,1.),clamp((z+2.83)/1.38,0.,1.)):mix(cube(A,B,uv,n,1.),cube(A,B,uv,n,2.),clamp((z+1.45)/1.2,0.,1.));}
void main(){vec3 n=normalize(N);vec3 c=tint;vec2 w=abs(n.x)>.5?P.yz:abs(n.y)>.5?P.xz:P.xy;
 if(kind==1){c*=pow(texture2D(paper,w*.77).rgb,vec3(2.2));float s=ns(w*vec2(9.,.7))*.5+ns(w*vec2(2.3,1.1))*.5;c*=.72+.5*s;c*=1.-.22*smoothstep(.45,.8,ns(w*.9+7.));}
 else if(kind==2){float s=ns(w*22.)*.55+ns(w*60.)*.45;c*=.45+1.1*s;c*=.82+.34*ns(w*1.1+3.);}
 else if(kind==3){c*=.86+.28*ns(w*46.);c*=1.-.3*smoothstep(.62,.9,ns(w*.7+11.));}
 else if(kind==4){c*=.75+.5*ns(w*vec2(14.,3.));}
 vec3 L;if(glow>0.){gl_FragColor=vec4(tint*glow*(P.y>28.2?1.:lamps),1.);return;}
 if(P.z>-.105){float d=.55+.45*abs(n.x*.4+n.y*.7+n.z*.5);L=vec3(.62,.72,.8)*d*.30;}
 else{vec2 uv=(P.xy+n.xy*.11-grid.xy)/grid.zw;L=vec3(1.,.90,.66)*vol(a0,a1,uv,n)*lamps*2.3+vec3(1.,.93,.75)*vol(b0,b1,uv,n)*2.6;}
 vec3 v=P-eye;float d=length(v);v/=d;float k=smoothstep(.80,.97,dot(v,dir))*torch;L+=vec3(1.,.93,.8)*k*max(dot(-v,n),0.)*2.6/(.6+d*d*.32);
 c*=L;float f=1.-exp(-d*.021);c=mix(c,vec3(.27,.225,.12)*(.03+.7*lamps),P.z>-.1?0.:f);gl_FragColor=vec4(c,1.);}`;
const KIND = { ywall: [1, [.74, .70, .72]], ycarpet: [2, [.235, .185, .108]], ytile: [3, [.25, .205, .105]], ybase: [0, [.36, .29, .14]], ygrid: [0, [.24, .205, .12]], ylamp: [0, [1, .95, .8], 3.2], ydead: [0, [.22, .2, .13]], slab: [4, [.27, .21, .145]], fir: [4, [.3, .125, .052]], steel: [0, [.4, .41, .42]], siding: [0, [.5, .49, .42]], sold: [0, [.018, .021, .017]] };
let walls = [], soldier;

/* the Shed and the Museum: every corner carries its own traced light, one set per group of lamps */
const V = { ...U, p0: { value: 1 }, p1: { value: 0 }, gain: { value: 1 }, camL: { value: .1 }, fog: { value: new THREE.Vector4(0, 0, 0, .01) }, red: { value: new THREE.Vector4(6.36, 10.6, 1.7, 0) } };
const BV = `attribute vec4 l0,l1;uniform float p0,p1;uniform vec3 shift;varying vec3 P,N,L;vec3 un(vec4 l){vec3 c=l.rgb*l.a;return c*c*16.;}void main(){P=position+shift;N=normal;L=un(l0)*p0+un(l1)*p1;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`;
const BF = `precision highp float;varying vec3 P,N,L;uniform vec3 eye,dir,tint;uniform vec4 fog,red;uniform float torch,gain,camL,glow;uniform int kind;
float h3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float ns(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){vec3 n=normalize(N),v=P-eye;float d=length(v);v/=d;vec3 c=tint;float near=1./(1.+d*.12);
 if(kind==1){float q=ns(P*vec3(.62,.62,.85))*1.0+ns(P*vec3(1.5,1.5,1.1)+9.)*.3;float a=q*25.,w=fwidth(a);c*=1.-.5*(.5+.5*sin(a*6.2832))*(1.-smoothstep(.25,.9,w));c*=mix(1.,.75,smoothstep(.25,.9,w));c*=.9+.2*ns(P*30.);}
 else if(kind==2){c*=.55+.9*mix(.5,ns(P*38.)*.55+ns(P*90.)*.45,near);c*=.8+.4*ns(P*.9);}
 else if(kind==3){c*=.45+1.1*mix(.5,ns(P*vec3(26.,26.,9.))*.6+ns(P*70.)*.4,near);c*=.7+.6*ns(P*.7);}
 else if(kind==4){c*=.78+.44*ns(P*vec3(5.,5.,40.));}
 else if(kind==5){c*=.88+.24*ns(P*vec3(7.,7.,1.5));}
 if(glow>0.){gl_FragColor=vec4(tint*glow,1.);return;}
 float f=abs(dot(v,n)),cone=smoothstep(.80,.97,dot(v,dir));vec3 l=L*gain+vec3(1.,.96,.88)*camL*f/(.5+d*d*.5)+vec3(1.,.93,.8)*cone*torch*f*3.4/(.6+d*d*.22);
 vec3 r=red.xyz-P;float rd=length(r);l+=vec3(1.,.05,.03)*red.w*max(abs(dot(r/rd,n)),.1)/(.05+rd*rd);
 c*=l;c=mix(c,fog.rgb,1.-exp(-d*fog.w));gl_FragColor=vec4(c,1.);}`;
const SKIN = { leaf: [0, [.09, .19, .05]], bark: [0, [.1, .07, .05]], ribbed: [1, [.42, .36, .28]], litracon: [1, [.42, .37, .31]], grn: [1, [.16, .4, .14]], gold: [1, [.62, .4, .1]], pale: [5, [.6, .57, .51]], mfloor: [2, [.24, .21, .18]], hell: [5, [.34, .37, .42]], mirror: [5, [.4, .4, .4]], gl: [0, [.04, .13, .16]], mglass: [0, [.04, .13, .14]], gw: [0, [.03, .2, .12]], rock: [5, [.3, .27, .23]], let: [0, [.8, .74, .62], .55], lam: [0, [1, .86, .62], 2.6], ind: [0, [1, .42, .1], 1.6], exg: [0, [.1, 1, .35], 1.2], btl: [0, [1, .8, .45], 1.5], crt: [0, [.25, .8, .55], .5], wht: [0, [.72, .7, .65]], til: [0, [.52, .54, .48]], stl: [0, [.42, .42, .4]], brs: [0, [.55, .38, .15]], oak: [4, [.3, .19, .1]], pap: [0, [.72, .69, .6]], sht: [0, [.62, .6, .55]], skn: [0, [.5, .44, .38]], jkt: [0, [.05, .035, .04]], dk: [0, [.03, .03, .03]], sold: [0, [.02, .023, .02]], rope: [0, [.28, .03, .03]], deep: [0, [.012, .2, .22]], pool: [0, [.015, .15, .14]], shade: [0, [.1, .22, .14]], pn: [0, [.16, .2, .19]],
  siding: [5, [.5, .49, .42]], door: [5, [.5, .49, .42]], fir: [4, [.3, .125, .052]], slab: [2, [.27, .21, .145]], cmu: [2, [.33, .32, .3]], steel: [5, [.4, .41, .42]], grass: [3, [.075, .1, .045]], fence: [4, [.42, .4, .35]], road: [2, [.11, .11, .11]], glass: [0, [.05, .06, .07]] };
async function baked(file, S, tick) {
  const res = await fetch(file); if (!res.ok) throw 0; const all = +res.headers.get('content-length') || 0, parts = []; let got = 0; for (const rd = res.body.getReader(); ;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); got += value.length; if (tick && all) tick(got / all); }
  let b = new Blob(parts); const m = new Uint8Array(await b.slice(0, 2).arrayBuffer()); b = m[0] === 31 && m[1] === 139 ? await new Response(b.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer() : await b.arrayBuffer();
  const n = new DataView(b).getUint32(0, true), J = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))), B = new Uint8Array(b, 4 + n);
  const un = (o, n, c, w, out) => { const mask = 2 ** (8 * w) - 1; for (let k = 0; k < c; k++) { let a = 0; for (let i = 0; i < n; i++) { let v = B[o + i]; for (let q = 1; q < w; q++) v |= B[o + q * n + i] << 8 * q; a = a + v & mask; out[i * c + k] = a; } o += n * w; } return out; };
  const L = { J, parts: {} }, [ox, oy, oz] = J.off;
  for (const [k, g] of Object.entries(J.groups)) {
    const q = un(g.p, g.v, 3, 2, new Int16Array(g.v * 3)), p = new Float32Array(g.v * 3); for (let i = 0; i < g.v; i++) { p[i * 3] = q[i * 3] * J.scale + ox; p[i * 3 + 1] = q[i * 3 + 1] * J.scale + oy; p[i * 3 + 2] = q[i * 3 + 2] * J.scale + oz; }
    const A = { position: new THREE.BufferAttribute(p, 3), normal: new THREE.BufferAttribute(un(g.n, g.v, 3, 1, new Int8Array(g.v * 3)), 3, true), l0: new THREE.BufferAttribute(un(g.l[0], g.v, 4, 1, new Uint8Array(g.v * 4)), 4, true) }; A.l1 = g.l[1] === undefined ? A.l0 : new THREE.BufferAttribute(un(g.l[1], g.v, 4, 1, new Uint8Array(g.v * 4)), 4, true);
    const I = un(g.t, g.i / 3, 3, g.b, new Uint32Array(g.i)), [kind, tint, glow] = SKIN[k] || [0, [.4, .36, .3]], shift = { value: new THREE.Vector3() }, mat = new THREE.ShaderMaterial({ vertexShader: BV, fragmentShader: BF, side: k === 'leaf' || k === 'let' || k === 'bark' || k === 'door' || k === 'sold' ? THREE.DoubleSide : THREE.FrontSide, uniforms: { ...V, shift, kind: { value: kind }, tint: { value: new THREE.Vector3(...tint) }, glow: { value: glow || 0 } } });
    const cells = new Map(); for (let i = 0; i < g.i; i += 3) { const a = I[i] * 3, c = k === 'door' || k === 'sold' ? 0 : Math.floor(p[a] / 12) * 4096 + Math.floor(p[a + 1] / 12); let l = cells.get(c); if (!l) cells.set(c, l = []); l.push(I[i], I[i + 1], I[i + 2]); }
    const G = new THREE.Group(); for (const l of cells.values()) { const e = new THREE.BufferGeometry(); for (const a in A) e.setAttribute(a, A[a]); e.setIndex(new THREE.BufferAttribute(g.v < 65536 ? new Uint16Array(l) : new Uint32Array(l), 1)); const bx = new THREE.Box3(), v = new THREE.Vector3(); for (const i of l) bx.expandByPoint(v.fromArray(p, i * 3)); e.boundingSphere = bx.getBoundingSphere(new THREE.Sphere()); const m = new THREE.Mesh(e, mat); if (k === 'door') m.frustumCulled = false; G.add(m); }
    G.shift = shift.value; S.add(G); L.parts[k] = G; if (m && tick) await new Promise(r => setTimeout(r));
  }
  if (J.trees) { const mat = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: V, vertexShader: 'varying vec3 P;void main(){vec4 w=instanceMatrix*vec4(position,1.);P=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}', fragmentShader: 'varying vec3 P;uniform vec3 eye;uniform vec4 fog;void main(){gl_FragColor=vec4(mix(vec3(.006,.010,.007),fog.rgb,1.-exp(-length(P-eye)*fog.w)),1.);}' });
    J.protos.forEach((o, k) => { const q = un(o.p, o.v, 3, 2, new Int16Array(o.v * 3)), e = new THREE.BufferGeometry(); e.setAttribute('position', new THREE.BufferAttribute(Float32Array.from(q, v => v * J.scale), 3)); e.setIndex(new THREE.BufferAttribute(un(o.t, o.i / 3, 3, 2, new Uint16Array(o.i)), 1)); const l = J.trees.filter(t => t[0] === k), m = new THREE.InstancedMesh(e, mat, l.length); l.forEach((t, i) => m.setMatrixAt(i, new THREE.Matrix4().set(...t.slice(1), 0, 0, 0, 1))); m.frustumCulled = false; S.add(m); }); }
  const w = J.nav; L.H = un(w.h, w.nx * w.ny, 1, 2, new Int16Array(w.nx * w.ny)); L.D = un(w.d, w.nx * w.ny, 1, 1, new Uint8Array(w.nx * w.ny)); return L;
}
/* walking on the map: height of the floor and distance to the nearest wall, every 10 cm */
const cell = (L, x, y) => { const w = L.J.nav, i = Math.floor((x - w.x0) / w.s), j = Math.floor((y - w.y0) / w.s); return i < 0 || j < 0 || i >= w.nx || j >= w.ny ? -1 : j * w.nx + i; };
function gap(L, x, y) { const w = L.J.nav, u = (x - w.x0) / w.s - .5, v = (y - w.y0) / w.s - .5, i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j; if (i < 0 || j < 0 || i >= w.nx - 1 || j >= w.ny - 1) return 0; const k = j * w.nx + i, D = L.D; return ((D[k] * (1 - a) + D[k + 1] * a) * (1 - b) + (D[k + w.nx] * (1 - a) + D[k + w.nx + 1] * a) * b) / 200; }
function walk(L, p, ox, oy) {
  for (let k = 0; k < 4; k++) { const d = gap(L, p.x, p.y); if (d >= R) break; const e = .1, gx = gap(L, p.x + e, p.y) - gap(L, p.x - e, p.y), gy = gap(L, p.x, p.y + e) - gap(L, p.x, p.y - e), l = Math.hypot(gx, gy); if (l < 1e-6) break; const q = Math.min(R - d + .002, .1); p.x += gx / l * q; p.y += gy / l * q; }
  const c = cell(L, p.x, p.y); if (c < 0 || !L.D[c] || Math.abs(L.H[c] * L.J.scale - p.g) > .45) { p.x = ox; p.y = oy; } else p.g = L.H[c] * L.J.scale;
}
/* how far it is to the middle of the Museum, from everywhere */
function route(L, x, y) { const w = L.J.nav, F = new Int32Array(L.D.length).fill(-1), q = [cell(L, x, y)]; F[q[0]] = 0; for (let n = 0; n < q.length; n++) { const i = q[n]; for (const j of [i - 1, i + 1, i - w.nx, i + w.nx]) if (L.D[j] > 50 && F[j] < 0 && Math.abs(L.H[i] - L.H[j]) < 150) { F[j] = F[i] + 1; q.push(j); } } L.F = F; }
function ahead(L, x, y, n = 25) { const w = L.J.nav; let i = cell(L, x, y); if (L.F[i] < 0) { let b = 1e9, z = -1; for (let v = -4; v < 5; v++) for (let u = -4; u < 5; u++) { const j = i + v * w.nx + u; if (L.F[j] >= 0 && u * u + v * v < b) { b = u * u + v * v; z = j; } } if (z < 0) return null; i = z; } for (let k = 0; k < n; k++) for (const j of [i - 1, i + 1, i - w.nx, i + w.nx]) if (L.F[j] >= 0 && L.F[j] < L.F[i]) { i = j; break; } return [w.x0 + (i % w.nx + .5) * w.s, w.y0 + (Math.floor(i / w.nx) + .5) * w.s, L.F[i] * w.s]; }

/* the camcorder: bent lens, soft picture, grain, white lines, and static that thickens down the frame */
const post = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { T: { value: rt.texture }, res: { value: new THREE.Vector2() }, time: { value: 0 }, stat: { value: 0 }, fade: { value: 0 }, warm: { value: new THREE.Vector3(.8, .62, .3) } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader: `precision highp float;varying vec2 u;uniform sampler2D T;uniform vec2 res;uniform float time,stat,fade;uniform vec3 warm;
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 g(vec2 p){return texture2D(T,p).rgb;}
void main(){vec2 c=u-.5;float a=res.x/res.y;float r=dot(c*vec2(a,1.),c*vec2(a,1.));vec2 p=.5+c*(.90+.13*r);float tk=floor(time*24.);
 float s=stat*mix(1.25,.35,u.y);float row=floor(u.y*240.);p.x+=(h(vec2(row,tk))-.5)*.05*s*s+sin(u.y*9.+time*3.)*.004*s;
 vec2 e=vec2(1.6)/res;vec3 col=g(p)*.36+(g(p+e)+g(p-e)+g(p+vec2(e.x,-e.y))+g(p+vec2(-e.x,e.y)))*.16;col.r=mix(col.r,g(p+vec2(e.x*1.6,0.)).r,.6);col.b=mix(col.b,g(p-vec2(e.x*1.6,0.)).b,.6);
 col=1.-exp(-col*1.75);col=pow(col,vec3(1./2.2));col=mix(col,col*col*(3.-2.*col),.25);
 col*=mix(vec3(1.),warm,smoothstep(.12,1.05,r))*(1.-.55*smoothstep(.2,1.15,r));
 vec2 q=floor(u*res/max(1.,res.y/480.));float n=h(q+tk*17.13)-.5;col+=n*(.075+.55*s);col=mix(col,vec3(h(q*1.7+tk*3.1)),clamp(s*.9-.25,0.,.85));
 col*=.965+.035*sin(u.y*res.y*3.14159/max(1.,res.y/360.));
 for(int i=0;i<3;i++){float f=float(i),k=floor(time*(3.+f));vec2 o=vec2(h(vec2(k,f)),h(vec2(f+9.,k)));if(h(vec2(k+3.,f*7.))<.45+s&&abs(u.y-o.y)<.0014&&u.x>o.x&&u.x<o.x+.03)col=mix(col,vec3(.9,.87,.76),.75);}
 gl_FragColor=vec4(col*fade,1.);}` });
const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), post); quad.frustumCulled = false; const S2 = new THREE.Scene(); S2.add(quad); const C2 = new THREE.Camera();
function size() { const w = innerWidth, h = innerHeight, k = Math.min(devicePixelRatio || 1, touch ? 1.5 : 1, 1000 / Math.min(w, h)); ren.setPixelRatio(k); ren.setSize(w, h, false); rt.setSize(Math.round(w * k), Math.round(h * k)); post.uniforms.res.value.set(w * k, h * k); cam.aspect = w / h; cam.fov = w > h ? 66 : 82; cam.updateProjectionMatrix(); }
addEventListener('resize', size); size();

async function load() {
  const L = new THREE.TextureLoader(), tex = (f, m) => L.loadAsync(f).then(x => { x.flipY = false; x.colorSpace = THREE.NoColorSpace; if (m) { x.wrapS = x.wrapT = THREE.RepeatWrapping; x.anisotropy = 8; } else { x.generateMipmaps = false; x.minFilter = THREE.LinearFilter; } x.needsUpdate = true; return x; });
  const [J, B, a0, a1, b0, b1, paper, ex] = await Promise.all([fetch('rooms.json').then(r => r.json()), fetch('rooms.bin').then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }), tex('light-a0.png'), tex('light-a1.png'), tex('light-b0.png'), tex('light-b1.png'), tex('wallpaper.webp', 1), tex('exit.webp')]);
  U.a0.value = a0; U.a1.value = a1; U.b0.value = b0; U.b1.value = b1; U.paper.value = paper; const [x, y, nx, ny, s] = J.grid; U.grid.value.set(x, y, nx * s, ny * s); walls = J.walls;
  for (const [k, g] of Object.entries(J.groups)) {
    const G = new THREE.BufferGeometry(), q = new Int16Array(B, g.o, g.v * 4), p = new Float32Array(g.v * 3); for (let i = 0; i < g.v; i++) for (let c = 0; c < 3; c++) p[i * 3 + c] = q[i * 4 + c] * J.scale;
    G.setAttribute('position', new THREE.BufferAttribute(p, 3)); G.setAttribute('normal', new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(new Int8Array(B, g.o + g.v * 8, g.v * 4), 4), 3, 0, true));
    G.setIndex(new THREE.BufferAttribute(g.s ? new Uint16Array(B, g.o + g.v * 12, g.i) : new Uint32Array(B, g.o + g.v * 12, g.i), 1));
    const [kind, tint, glow] = KIND[k], m = new THREE.Mesh(G, new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, side: THREE.DoubleSide, uniforms: { ...U, kind: { value: kind }, tint: { value: new THREE.Vector3(...tint) }, glow: { value: glow || 0 } } }));
    m.frustumCulled = false; scene.add(m); if (k === 'sold') { soldier = m; m.visible = false; }
  }
  for (const [sx, sy, sz, w, h] of J.signs) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.ShaderMaterial({ uniforms: { T: { value: ex } }, vertexShader: 'varying vec2 u;void main(){u=vec2(uv.x,1.-uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u;uniform sampler2D T;void main(){gl_FragColor=vec4(pow(texture2D(T,u).rgb,vec3(2.2))*.85,1.);}' })); m.position.set(sx + w / 2, sy, sz + h / 2); m.rotation.x = Math.PI / 2; scene.add(m); }
}

/* sound */
const LOOPS = ['tape', 'hum', 'static', 'shed', 'hall', 'maze', 'center', 'ride']; let AC, buf = {}, loops = {}, out;
async function sound() { if (AC) return AC.resume(); AC = new (window.AudioContext || window.webkitAudioContext)(); out = AC.createGain(); out.connect(AC.destination); await Promise.all(['tape', 'hum', 'static', 'shed', 'hall', 'maze', 'center', 'ride', 'land', 'out', 'back', 'stop', 'step', 'press', 'ding', 'doors', 'barn', 'crack', 'fall', 'sink', 'thud', 'grass', 'grass2', 'stone', 'stone2'].map(async n => { try { buf[n] = await AC.decodeAudioData(await (await fetch('snd/' + n + '.mp3')).arrayBuffer()); } catch (e) {} })); for (const n of LOOPS) if (buf[n]) { const s = AC.createBufferSource(), g = AC.createGain(); s.buffer = buf[n]; s.loop = true; g.gain.value = 0; s.connect(g).connect(out); s.start(); loops[n] = g.gain; } }
function hit(n, v = 1, at = 0, len) { if (!buf[n]) return; const s = AC.createBufferSource(), g = AC.createGain(); s.buffer = buf[n]; g.gain.value = v; s.connect(g).connect(out); s.start(0, at, len); }

/* the player */
const K = new Set(); let P, mode = 'start', msgT = 0, joy = null, look = null, lockOK = true;
let part = 'shed', shed, mus, musWait, musGot = 0;
const START = { shed: [1.2, -10.2, 1.333, .063], yellow: [3.6, 6.2, Math.PI / 2, 0], museum: [2.2, 26.6, Math.PI / 2, 0] };
function reset() { const [x, y, yaw, pit] = START[part], L = part === 'shed' ? shed : part === 'museum' ? mus : null; P = { x, y, z: 0, g: L ? L.H[cell(L, x, y)] * L.J.scale : FLOOR, vz: 0, vx: 0, vy: 0, yaw, pit, h: EYE, crouch: false, light: P ? P.light : false, bob: 0, foot: 0, t: 0, dark: 0, seen: false, ex: 0, lesson: 0, moved: 0, slide: 0, open: false, power: false, flick: 0, fall: 0, sink: 0, ride: 0, hintAt: 45 }; P.s = P.g;
  U.lamps.value = 1; if (soldier) soldier.visible = false; if (part === 'shed') { shed.parts.door.shift.x = 0; shed.parts.sold.visible = false; V.p0.value = .5; V.p1.value = 0; } if (part === 'museum') { V.p0.value = 1; V.p1.value = 0; } V.red.value.w = part === 'shed' ? .32 : 0; V.gain.value = part === 'shed' ? 1.1 : .5; $('msg').style.opacity = 0; $('msg').textContent = ''; msgT = 0; act = null; prompt(''); }
let act = null, last_ = ''; function prompt(s) { if (s === last_) return; last_ = s; $('ask').textContent = s ? (touch ? '' : '[E] ') + t(s) : ''; $('ask').hidden = !s; $('us').hidden = !(touch && s); }
function place(a, b) { const s = a + b; if (place.s === s) return; place.s = s; $('pl').textContent = t(a); $('ps').textContent = t(b); }
function say(s, d = 5) { $('msg').textContent = t(s); $('msg').style.opacity = 1; msgT = d; }
function push(p, W) { for (let k = 0; k < 2; k++) for (const [a, b, c, d] of W) { const u = Math.max(a, Math.min(p.x, c)), v = Math.max(b, Math.min(p.y, d)); let dx = p.x - u, dy = p.y - v; const q = dx * dx + dy * dy; if (q < R * R) { if (q > 1e-9) { const l = Math.sqrt(q); p.x = u + dx / l * R; p.y = v + dy / l * R; } else { const e = [[p.x - a, -1, 0], [c - p.x, 1, 0], [p.y - b, 0, -1], [d - p.y, 0, 1]].sort((m, n) => m[0] - n[0])[0]; p.x += e[1] * (e[0] + R); p.y += e[2] * (e[0] + R); } } } }

function step(dt) {
  P.t += dt; const yel = part === 'yellow', up = yel ? Math.min(1, P.t / 3) : 1, rise = up * up * (3 - 2 * up);      // yellow rooms: on your back under the hole, then up on your feet
  let f = (K.has('KeyW') || K.has('ArrowUp') ? 1 : 0) - (K.has('KeyS') || K.has('ArrowDown') ? 1 : 0), s = (K.has('KeyD') || K.has('ArrowRight') ? 1 : 0) - (K.has('KeyA') || K.has('ArrowLeft') ? 1 : 0), run = K.has('ShiftLeft') || K.has('ShiftRight');
  if (joy) { f = -joy.y; s = joy.x; run = Math.hypot(f, s) > .92; } if (up < .8 || P.fall || P.sink || P.ride) f = s = 0;
  const l = Math.max(1, Math.hypot(f, s)), v = (P.crouch ? 1 : run ? RUN : WALK) / l, c = Math.cos(P.yaw), n = Math.sin(P.yaw), k = 1 - Math.exp(-dt * 9), L = part === 'shed' ? shed : mus;
  P.vx += ((c * f + n * s) * v - P.vx) * k; P.vy += ((n * f - c * s) * v - P.vy) * k; const ox = P.x, oy = P.y, N = Math.max(1, Math.ceil(Math.hypot(P.vx, P.vy) * dt / .06));
  if (!P.fall && !P.sink && !P.ride) for (let i = 0; i < N; i++) { const a = P.x, b = P.y; P.x += P.vx * dt / N; P.y += P.vy * dt / N; if (yel) push(P, walls); else { if (part === 'shed' && P.slide < .75) push(P, DOOR); walk(L, P, a, b); } }
  P.s += (P.g - P.s) * (1 - Math.exp(-dt * 14));
  P.vz -= 9.8 * dt; P.z += P.vz * dt; if (P.fall) { P.fall += dt; } else if (P.z <= 0) { if (P.vz < -2) foot(.5); P.z = 0; P.vz = 0; if (K.has('Space') && up === 1 && !P.sink) P.vz = 2.7; }
  const sp = Math.hypot(P.x - ox, P.y - oy); P.moved += sp; P.h += ((P.crouch ? .85 : EYE) - P.h) * (1 - Math.exp(-dt * 8)); if (P.z === 0) { P.bob += sp; if (P.bob - P.foot > (run ? 1.15 : .74)) { P.foot = P.bob; foot(run ? .55 : .32); } }
  let st = 0, amb = {}, fade = Math.min(1, P.t / .6); act = null;
  if (yel) {
    place('', ''); /* the lamps go out once, half way */
    if (!P.seen && P.y > 10.2) { P.seen = true; P.dark = 11; hit('out', .9); }
    if (P.dark > 0) { const q = 11 - P.dark, near = Math.hypot(P.x - 4.45, P.y - 16.96); P.dark -= dt; U.lamps.value = q < .75 ? (Math.sin(q * 61) > 0 ? .85 : .12) : 0; if (q > .75 && !P.said) { P.said = 1; soldier.visible = true; if (!P.light) say(touch ? 'LIGHT BUTTON  FLASHLIGHT' : 'F  FLASHLIGHT', 5); } if (near < 3.2 && P.dark > .1) P.dark = .1; if (P.dark <= 0) { soldier.visible = false; hit('back', .8); P.on = .9; } }
    else if (P.on > 0) { P.on -= dt; U.lamps.value = P.on > 0 ? (Math.sin(P.on * 47) > -.2 ? .9 : .25) : 1; }
    const d = soldier.visible ? Math.hypot(P.x - 4.45, P.y - 16.96) : 99; st = Math.max(soldier.visible ? .62 * Math.exp(-Math.max(0, d - 3) * .22) : 0, up < 1 ? .75 * (1 - rise) : 0); amb = { hum: .34 * U.lamps.value };
    if (P.t > 6 && !P.hint) { P.hint = 1; say('LOOK FOR THE EXIT SIGN.', 6); } if (P.y > 28.9) P.ex += dt; fade *= 1 - Math.min(1, P.ex / .9); if (P.ex > .95) return go('museum');
  } else if (part === 'shed') st = theShed(dt, amb); else st = theMuseum(dt, amb);
  if (part !== (yel ? 'yellow' : L === shed ? 'shed' : 'museum') || mode !== 'play') return;
  if (P.fall) fade *= Math.max(0, 1 - Math.max(0, P.fall - .5) / .45); if (P.sink) fade *= Math.max(0, Math.min(1, (3.6 - P.sink) / .5)); if (P.ride) fade *= Math.max(0, Math.min(1, Math.max(1 - P.ride / .4, (P.ride - 4.4) / .4)));
  prompt(act ? act[0] : ''); post.uniforms.stat.value += (Math.max(.02, st) * (calm ? .4 : 1) - post.uniforms.stat.value) * (1 - Math.exp(-dt * 4)); if (loops.tape) { amb.tape = .1; amb.static = Math.max(0, post.uniforms.stat.value - .03) * .8; for (const q of LOOPS) if (loops[q]) loops[q].value += ((amb[q] || 0) - loops[q].value) * (1 - Math.exp(-dt * 5)); }
  if (msgT > 0 && (msgT -= dt) <= 0) $('msg').style.opacity = 0; post.uniforms.fade.value = Math.max(0, fade);
  const b = calm ? 0 : Math.sin(P.bob * 4.2) * .018, pit = P.pit + (1 - rise) * 1.25; cam.position.set(P.x, P.y, P.s + P.z + .3 + (P.h - .3) * rise + b - (P.sink ? Math.min(1, P.sink / 3.4) ** 2 * 1.9 : 0)); U.dir.value.set(Math.cos(P.yaw) * Math.cos(pit), Math.sin(P.yaw) * Math.cos(pit), Math.sin(pit)); cam.lookAt(cam.position.x + U.dir.value.x, cam.position.y + U.dir.value.y, cam.position.z + U.dir.value.z); cam.rotateZ((1 - rise) * .5 + P.fall * .25 + (calm ? 0 : Math.sin(P.bob * 2.1) * .004)); U.torch.value = P.light ? 1 : 0;
  const q = (part === 'shed' ? 10 : yel ? 151 : 378) + P.t | 0; $('clk').textContent = '0:' + String(q / 60 | 0).padStart(2, '0') + ':' + String(q % 60).padStart(2, '0'); $('rec').firstChild.style.opacity = P.t % 1.4 < .9 ? 1 : 0;
}
const DOOR = [[3.57, -.24, 7.24, -.15]], facing = (x, y, k = .55) => { const d = Math.hypot(x - P.x, y - P.y) || 1; return ((x - P.x) * Math.cos(P.yaw) + (y - P.y) * Math.sin(P.yaw)) / d > k; };
function foot(v) { const g = part === 'yellow' ? null : part === 'shed' && (P.y < -.2 || P.x < 0 || P.x > 7.32 || P.y > 11) ? 'grass' : 'stone'; g ? hit(g + (Math.random() < .5 ? '' : '2'), v * 1.2) : hit('step', v, STEPS[Math.random() * STEPS.length | 0], .42); }
/* the Shed: barn door, power panel, somebody outside, and the floor */
function theShed(dt, amb) {
  const inside = P.x > 0 && P.x < 7.3 && P.y > 0 && P.y < 11; place('THE SHED', "24' x 36' post-frame shop"); amb.shed = inside ? .5 : .7;
  if (P.lesson === 0) { if (P.t > .8 && !P.a) { P.a = 1; say(touch ? 'LEFT THUMB  WALK      RIGHT THUMB  LOOK' : 'W A S D  WALK      MOUSE  LOOK AROUND', 99); } if (P.moved > 1.5) { P.lesson = 1; say('WALK UP TO THE BARN DOOR.', 99); } }
  if (!P.open && Math.hypot(P.x - Math.max(3.8, Math.min(7, P.x)), P.y + .2) < 2.2 && facing(Math.max(3.8, Math.min(7, P.x)), -.2)) act = ['OPEN BARN DOOR', () => { P.open = true; P.lesson = 2; hit('barn', .9); say('TURN THE POWER ON.  THE PANEL IS ON THE FAR WALL.', 99); }];
  if (P.open && P.slide < 1) { P.slide = Math.min(1, P.slide + dt / 1.6); const q = P.slide; shed.parts.door.shift.x = -3.4795 * q * q * (3 - 2 * q); }
  if (!P.power && Math.hypot(P.x - 6.36, P.y - 10.9) < 1.7 && facing(6.36, 10.9)) act = ['TURN POWER ON', () => { P.power = true; P.flick = 1.1; hit('press', 1); V.red.value.w = 0; $('msg').style.opacity = 0; }];
  if (P.flick > 0) { P.flick -= dt; V.p1.value = P.flick <= 0 ? 1 : (P.flick * 13 | 0) % 3 === 0 ? .8 : .05; if (P.flick <= 0) { shed.parts.sold.visible = true; say('TURN AROUND.', 99); P.lesson = 4; } }
  if (P.lesson === 4 && facing(5.7, -4.6, .8)) { P.lesson = 5; say('SOMEBODY IS OUTSIDE.  GO AND LOOK.', 99); }
  if (P.lesson >= 4 && inside && P.y < 6.6 && !P.fall) { P.fall = .001; P.vz = 0; hit('crack', 1); hit('fall', .9); $('msg').style.opacity = 0; }
  if (P.fall > 1.1) { go('yellow'); return 0; } return P.fall ? .8 : P.lesson >= 4 ? .1 : 0;
}
/* the Museum: down from the hall, through the rings, to the round room in the middle */
const CAR = [[6.35, 42.45, -3.66, 'ELEVATOR: GO DOWN', 4.3, 44.85, Math.PI], [5.3, 44.85, -7.62, 'ELEVATOR: GO UP', 6.35, 41.9, -Math.PI / 2]];
function theMuseum(dt, amb) {
  const z = P.g, mid = Math.hypot(P.x - 3.5, P.y - 79.8), zone = z > -4.6 && P.y > 118 ? 'garden' : z > -5 && P.y < 60 ? 'entrance hall' : P.x > 25 && P.y > 74 && P.y < 86 ? 'yellow room' : mid < 6 ? 'center' : 'maze', e = { center: .5, garden: .4, 'yellow room': .5, 'entrance hall': .5, maze: .55 }[zone]; place('MUSEUM OF EMOTIONS', zone); V.gain.value += (e - V.gain.value) * (1 - Math.exp(-dt * 1.5)); amb[zone === 'entrance hall' ? 'hall' : zone === 'center' ? 'center' : 'maze'] = .6;
  if (P.t > 2.5 && !P.hint) { P.hint = 1; say('FIND THE ROUND ROOM IN THE CENTER.', 7); }
  if (P.t > P.hintAt && mid > 8) { P.hintAt = P.t + 30; const a = ahead(mus, P.x, P.y); if (a) { let q = Math.atan2(a[1] - P.y, a[0] - P.x) - P.yaw; q = Math.atan2(Math.sin(q), Math.cos(q)); say('THE WAY IN:  ' + (Math.abs(q) < .8 ? 'AHEAD' : Math.abs(q) > 2.35 ? 'BEHIND YOU' : q > 0 ? 'LEFT' : 'RIGHT'), 5); } }
  for (const [x, y, h, w, tx, ty, yaw] of CAR) if (!P.ride && Math.abs(z - h) < .3 && Math.hypot(P.x - x, P.y - y) < 1.3) act = [w, () => { P.ride = .001; P.to = [tx, ty, yaw]; hit('press', .9); hit('doors', .7); }];
  if (P.ride) { const was = P.ride; P.ride += dt; amb.ride = P.ride > .4 && P.ride < 4 ? .8 : 0; if (was < 4 && P.ride >= 4) { [P.x, P.y, P.yaw] = P.to; P.g = P.s = mus.H[cell(mus, P.x, P.y)] * mus.J.scale; P.pit = 0; hit('ding', .8); hit('doors', .6); } if (P.ride > 4.9) P.ride = 0; }
  if (mid < 4.6 && z < -10 && !P.sink) { P.sink = .001; hit('sink', 1); $('msg').style.opacity = 0; } if (P.sink) { P.sink += dt; if (P.sink > 3.7) { finish(); return 0; } } return P.sink ? .75 * Math.min(1, P.sink / 2) : mid < 9 ? .12 : 0;
}
const getMuseum = () => musWait ||= baked('museum.bin.gz?v=1', musS, x => { musGot = x; }).then(L => { route(L, 3.5, 76); mus = L; }).catch(e => { musWait = null; throw e; });
async function go(p) { part = p; const L = p === 'museum' && !mus; post.uniforms.fade.value = 0; draw(0); if (L) { mode = 'wait'; $('wait').hidden = false; const i = setInterval(() => { $('wait').textContent = t('LOADING THE MUSEUM') + '  ' + Math.round(musGot * 100) + '%'; }, 200); try { await getMuseum(); } catch (e) { clearInterval(i); $('wait').textContent = t('The demo could not load. Check the connection and reload.'); return; } clearInterval(i); $('wait').hidden = true; mode = 'play'; }
  reset(); post.uniforms.warm.value.set(...(p === 'yellow' ? [.8, .62, .3] : p === 'shed' ? [.75, .75, .72] : [.8, .68, .48])); if (p === 'yellow') { post.uniforms.stat.value = .9; hit('land', .9); getMuseum().catch(() => {}); } if (p === 'museum') hit('thud', .8); }
function draw(dt) { post.uniforms.time.value += dt; ren.setRenderTarget(rt); const F = V.fog.value; if (part === 'shed') F.set(.075, .09, .115, .008); else F.set(.055, .06, .07, .012); ren.setClearColor(new THREE.Color(part === 'yellow' ? 0 : F.x, part === 'yellow' ? 0 : F.y, part === 'yellow' ? 0 : F.z), 1); V.camL.value = part === 'shed' ? (P.y < 0 ? 1.1 : .5) : .5; ren.clear(); ren.render(part === 'shed' ? shedS : part === 'museum' ? musS : scene, cam); ren.setRenderTarget(null); ren.render(S2, C2); }
let last = 0; function loop(now) { requestAnimationFrame(loop); const dt = Math.min(.05, (now - last) / 1000 || 0); last = now; if (mode === 'start') draw(dt); if (mode === 'play') { step(dt); if (mode === 'play') draw(dt); } }

function lock() { if (touch || !$('c').requestPointerLock) return; try { const p = $('c').requestPointerLock(); if (p) p.catch(() => { lockOK = false; }); } catch (e) { lockOK = false; } }
function play() { mode = 'play'; ['start', 'pause', 'end', 'wait'].forEach(i => { $(i).hidden = true; }); $('hud').hidden = false; $('pad').hidden = $('tl').hidden = !touch; K.clear(); if (out) out.gain.value = 1; lock(); }
async function begin(p) { mode = 'wait'; ['start', 'end'].forEach(i => { $(i).hidden = true; }); sound(); lock(); await go(p); if (mode === 'wait' && $('wait').hidden) mode = 'play'; if (mode === 'play') play(); }
function pause() { if (mode !== 'play') return; mode = 'pause'; if (out) out.gain.value = 0; $('pause').hidden = false; $('pad').hidden = $('tl').hidden = $('us').hidden = true; last_ = ''; joy = look = null; $('on').focus(); }
function finish() { mode = 'end'; hit('stop', .9); for (const g of Object.values(loops)) g.value = 0; $('end').hidden = false; $('hud').hidden = $('pad').hidden = $('tl').hidden = $('us').hidden = true; if (document.pointerLockElement) document.exitPointerLock(); $('again').focus(); }
$('go').onclick = $('again').onclick = () => begin('shed'); document.querySelectorAll('[data-p]').forEach(b => { b.onclick = () => begin(b.dataset.p); }); $('on').onclick = play;
document.addEventListener('pointerlockchange', () => { if (document.pointerLockElement) lockOK = true; else if (lockOK && mode === 'play') pause(); }); addEventListener('blur', pause); document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
const torch = () => { P.light = !P.light; hit('step', .12, 0, .05); };
addEventListener('keydown', e => { if (mode !== 'play') return; if (e.code === 'Escape') return pause(); if (e.code === 'Space' || e.code.startsWith('Arrow') || e.ctrlKey) e.preventDefault(); if (!e.repeat) { if (e.code === 'KeyF') torch(); if (e.code === 'KeyE' && act) act[1](); if (e.code === 'KeyC' || e.code.startsWith('Control')) P.crouch = !P.crouch; } K.add(e.code); }); addEventListener('keyup', e => K.delete(e.code));
const turn = (dx, dy, k) => { P.yaw -= dx * k; P.pit = Math.max(-1.35, Math.min(1.35, P.pit - dy * k)); };
$('c').addEventListener('mousedown', () => { if (mode === 'play' && !document.pointerLockElement) lock(); }); addEventListener('mousemove', e => { if (mode === 'play' && (document.pointerLockElement || e.buttons & 1)) turn(e.movementX, e.movementY, .0022); });
$('tl').onclick = torch; $('us').onclick = () => act && act[1]();
$('c').addEventListener('touchstart', e => { e.preventDefault(); for (const q of e.changedTouches) if (q.clientX < innerWidth * .45 && !joy) joy = { id: q.identifier, ox: q.clientX, oy: q.clientY, x: 0, y: 0 }; else if (!look) look = { id: q.identifier, x: q.clientX, y: q.clientY }; }, { passive: false });
$('c').addEventListener('touchmove', e => { e.preventDefault(); if (mode !== 'play') return; for (const q of e.changedTouches) { if (joy && q.identifier === joy.id) { let x = (q.clientX - joy.ox) / 52, y = (q.clientY - joy.oy) / 52; const l = Math.max(1, Math.hypot(x, y)); joy.x = x / l; joy.y = y / l; $('pad').firstChild.style.transform = `translate(${joy.x * 36}px,${joy.y * 36}px)`; } if (look && q.identifier === look.id) { turn(q.clientX - look.x, q.clientY - look.y, .0055); look.x = q.clientX; look.y = q.clientY; } } }, { passive: false });
for (const n of ['touchend', 'touchcancel']) $('c').addEventListener(n, e => { for (const q of e.changedTouches) { if (joy && q.identifier === joy.id) { joy = null; $('pad').firstChild.style.transform = ''; } if (look && q.identifier === look.id) look = null; } });
Promise.all([load(), baked('shed.bin.gz?v=1', shedS, x => { $('go').textContent = t('Loading') + ' ' + Math.round(x * 100) + '%'; }).then(L => { shed = L; })]).then(() => { part = 'shed'; reset(); post.uniforms.warm.value.set(.75, .75, .72); mode = 'play'; step(0); mode = 'start'; post.uniforms.fade.value = 1; draw(0); $('go').disabled = false; $('go').textContent = t('Play'); document.querySelectorAll('[data-p]').forEach(b => { b.disabled = false; }); requestAnimationFrame(loop); }).catch(e => { console.error(e); $('intro').textContent = t('The demo could not load. Check the connection and reload.'); });
