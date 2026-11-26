/* Real textures for the project pages: in the Realistic view every material of the project is given a photo-scanned surface
   (CC0, ambientCG, the same set the city game uses, sliced into portfolio-assets/real/), laid on in world space from three sides
   (triplanar), so no model needs UVs:
     colour    the photo's pattern on the model's own colour; how much of the photo's own hue comes through is set per surface
     relief    the photo's normal map tilts the light across joints, grain and mortar
     roughness the photo's roughness map, so worn and polished parts catch the sun differently
   Surfaces are picked from the material (then mesh) name; a page can add its own rules first:
     window.PROJECT_REAL = { rules: [[/regex/, 'kind' or null, { s: tile size m, ph: photo hue 0..1, tint: '#hex' }]], scale: 1 }
   kinds: brick brickBuff planks wood concrete plaster metal paving lawn roof asphalt stone (null leaves a material alone).
   always: 1 keeps it on for a page with no style switcher. The study-model context stays basswood. Phones get the 512 px set. Off in the Watercolor and Diagram views. */
(function () {
  var CFG = window.PROJECT_REAL; if (!CFG) return;
  var MOBILE = !!(window.modelPerformance && window.modelPerformance.mobile), V = 'v=1';
  var BASE = (document.currentScript && document.currentScript.src || '').replace(/[^/]*$/, '') + 'real/';
  // linear mean colour and mean roughness of each photo (from the slicing script), tile size in metres, photo hue kept,
  // roughness and relief strength
  var K = {
    brick:     { m: [.2706, .1706, .1235], s: 2.1, ph: .85, rk: .8, ns: .9 },
    brickBuff: { m: [.4881, .3000, .1498], s: 1.6, ph: .8,  rk: .8, ns: .9 },
    planks:    { m: [.0786, .0468, .0270], s: 2.2, ph: .45, rk: .7, ns: .7 },
    wood:      { m: [.4344, .1718, .0507], s: 2.4, ph: .35, rk: .7, ns: .6 },
    concrete:  { m: [.4821, .4820, .4819], s: 3.2, ph: 0,   rk: .8, ns: .6 },
    plaster:   { m: [.6812, .6529, .6313], s: 3.0, ph: 0,   rk: .8, ns: .45 },
    metal:     { m: [.2918, .2978, .3148], s: 2.0, ph: 0,   rk: .6, ns: .4 },
    paving:    { m: [.3213, .2994, .2471], s: 2.6, ph: .5,  rk: .8, ns: .9 },
    lawn:      { m: [.0607, .1090, .0235], s: 2.5, ph: .8,  rk: 1,  ns: .8, lum: .11 },
    roof:      { m: [.2764, .1061, .0576], s: 2.0, ph: .8,  rk: .8, ns: .9 },
    asphalt:   { m: [.1974, .1974, .1974], s: 4.0, ph: .6,  rk: .9, ns: .6 },
    stone:     { m: [.2410, .2408, .2390], s: 2.4, ph: .3,  rk: .8, ns: .8 }
  };
  var RULES = (CFG.rules || []).concat([
    [/glass|glaz|water|pool|sprite|fish|life|sky|hatch|section cap|cloud|people|canopy|understory|tree|plant|thatch|leaf|foliage|light|lamp|context|basswood|ink/i, null],
    [/brick/i, 'brick'],
    [/deck|plank|dock/i, 'planks'],
    [/timber|wood|teak|mahogany|board|clt|ladder|door|rib|slat|trunk|cedar|glulam|bamboo/i, 'wood'],
    [/concrete|walls-con|slab|pile|precast|ramp|\bcon\b|cement/i, 'concrete'],
    [/plaster|stucco|gypsum|monument|render|wall/i, 'plaster'],
    [/metal|steel|alum|mullion|rail|frame|chrome|hull|plate|zinc|copper/i, 'metal'],
    [/landscape|grass|lawn|terrain|turf|bank|lawn/i, 'lawn'],
    [/paving|path|plaza|floor|paver|tile/i, 'paving'],
    [/asphalt|road|street|parking/i, 'asphalt'],
    [/stone|boulder|rock|granite|marble/i, 'stone'],
    [/roof/i, 'roof']
  ]);
  var SCALE = CFG.scale || 1, ON = { value: 0 }, TEX = {}, patched = new WeakSet(), TexC = null;
  var ctxRe = (function () { var P = window.PROJECT_PANEL || {}; return P.context && P.context !== 'auto' ? new RegExp(P.context, 'i') : /^Site_context/i; })();

  function ready() { var c = window.daylightContext; return c && c.scene && c.renderer; }
  (function wait() { if (ready()) init(); else setTimeout(wait, 400); })();

  function texClass() {
    if (TexC) return TexC; if (window.THREE && window.THREE.Texture) return TexC = window.THREE.Texture;
    var scene = window.daylightContext.scene;
    scene.traverse(function (o) { if (TexC) return; var ms = o.material ? [].concat(o.material) : [];
      ms.forEach(function (m) { if (!TexC && m) ['map', 'emissiveMap', 'normalMap', 'alphaMap', 'envMap'].forEach(function (k) { if (!TexC && m[k] && m[k].isTexture) TexC = m[k].constructor; }); });
      if (!TexC && o.isLight && o.shadow && o.shadow.map && o.shadow.map.texture) TexC = o.shadow.map.texture.constructor; });
    return TexC;
  }
  function loadKind(k) {
    if (TEX[k]) return TEX[k];
    var C = texClass(), suf = MOBILE ? '-512' : '', t = TEX[k] = { a: { value: null }, n: { value: null } };
    [['a', k + suf + '.jpg', 'srgb'], ['n', k + '-n' + suf + '.jpg', '']].forEach(function (f) {
      var img = new Image(); img.onload = function () {
        var tx = new C(img); tx.wrapS = tx.wrapT = 1000; tx.anisotropy = MOBILE ? 2 : 8; if (f[2]) { tx.colorSpace = f[2]; tx.encoding = 3001; }   /* sRGB (r152+ / older three) */ tx.needsUpdate = true;
        t[f[0]].value = tx; redraw(); };
      img.src = BASE + f[1] + '?' + V; });
    return t;
  }
  function redraw() { var c = window.daylightContext; if (c && c.controls) c.controls.dispatchEvent({ type: 'change' }); }

  function kindOf(m, o) {
    if (ctxRe.test(o.name || '') || ctxRe.test(m.name || '')) return null;
    var keys = [m.name || '', o.name || '', m.color ? '#' + m.color.getHexString() : ''];   // unnamed materials can be picked by colour
    for (var i = 0; i < keys.length; i++) for (var j = 0; j < RULES.length; j++) if (keys[i] && RULES[j][0].test(keys[i])) return { k: RULES[j][1], o: RULES[j][2] || {} };
    return null;
  }
  var v3 = function (a) { return 'vec3(' + a.map(function (x) { return (+x).toFixed(4); }).join(',') + ')'; };
  function patch(m, kind, opt) {
    if (!kind || !K[kind] || patched.has(m)) return; patched.add(m);
    var P = K[kind], t = loadKind(kind), s = (opt.s || P.s) * SCALE, ph = opt.ph != null ? opt.ph : P.ph;
    if (opt.tint && m.color) m.color.set(opt.tint);
    // planting that is not green (sand, dry earth) keeps its own colour and takes only the photo's pattern
    if (kind === 'lawn' && opt.ph == null && m.color && !(m.color.g > m.color.r * 1.04 && m.color.g > m.color.b)) ph = 0;
    if (opt.rough != null) m.roughness = opt.rough;
    // the cache key must tell this material's program apart from every other: keep any key set before (the default one is just
    // the source of onBeforeCompile, the same for every material patched here, so it is not used); the current hook's size and start stand in for whatever wraps this one) and add all that shapes the shader
    var prev = m.onBeforeCompile, pk = m.hasOwnProperty('customProgramCacheKey') ? m.customProgramCacheKey : null;
    m.onBeforeCompile = function (sh, r) {
      if (prev) prev.call(this, sh, r);
      sh.uniforms.rlA = t.a; sh.uniforms.rlN = t.n; sh.uniforms.rlOn = ON;
      sh.vertexShader = 'varying vec3 vRlW; varying vec3 vRlN;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n' +
        ' vRlW = (modelMatrix * vec4(transformed, 1.0)).xyz; vRlN = normalize(mat3(modelMatrix) * objectNormal);');
      sh.fragmentShader = 'uniform sampler2D rlA, rlN; uniform float rlOn; varying vec3 vRlW; varying vec3 vRlN;\n' + sh.fragmentShader
        .replace('#include <map_fragment>', '#include <map_fragment>\n' +
          ' vec3 rlWt = pow(abs(normalize(vRlN)), vec3(4.)); rlWt /= rlWt.x + rlWt.y + rlWt.z; vec3 rlP = vRlW / ' + s.toFixed(3) + ';\n' +
          ' vec3 rlS = sign(vRlN + 1e-4); vec2 rlUx = vec2(rlP.z * rlS.x, rlP.y), rlUy = vec2(rlP.x, rlP.z * rlS.y), rlUz = vec2(-rlP.x * rlS.z, rlP.y);\n' +
          ' vec4 rlNx = texture2D(rlN, rlUx), rlNy = texture2D(rlN, rlUy), rlNz = texture2D(rlN, rlUz);\n' +
          ' if (rlOn > .5) { vec3 rlC = texture2D(rlA, rlUx).rgb * rlWt.x + texture2D(rlA, rlUy).rgb * rlWt.y + texture2D(rlA, rlUz).rgb * rlWt.z;\n' +
          '  vec3 rlM = ' + v3(P.m) + '; vec3 rlB = diffuseColor.rgb; float rlLm = dot(rlM, vec3(.3,.59,.11)), rlLb = ' + (opt.raw ? 'rlLm' : 'min(dot(rlB, vec3(.3,.59,.11)), ' + (opt.lum || P.lum || 9).toFixed(3) + ')') + ';\n' +
          '  diffuseColor.rgb = mix(rlB * rlC / rlM, rlC * (rlLb / rlLm), ' + ph.toFixed(2) + '); }')
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' +
          ' if (rlOn > .5) roughnessFactor = mix(roughnessFactor, rlNx.b * rlWt.x + rlNy.b * rlWt.y + rlNz.b * rlWt.z, ' + P.rk.toFixed(2) + ');')
        .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' +
          ' if (rlOn > .5) { vec2 rx = rlNx.rg * 2. - 1., ry = rlNy.rg * 2. - 1., rz = rlNz.rg * 2. - 1.;\n' +
          '  vec3 rlD = (vec3(0., rx.y, rx.x * rlS.x) * rlWt.x + vec3(ry.x, 0., ry.y * rlS.y) * rlWt.y + vec3(-rz.x * rlS.z, rz.y, 0.) * rlWt.z) * ' + P.ns.toFixed(2) + ';\n' +
          '  normal = normalize(normal + (viewMatrix * vec4(rlD, 0.)).xyz); }');
    };
    m.customProgramCacheKey = function () { var ob = String(this.onBeforeCompile); return (pk ? pk.call(this) : '') + ob.length + ob.slice(0, 60) + '-real-' + [kind, s.toFixed(2), ph, opt.raw ? 1 : 0, opt.lum || P.lum || 9].join(','); };
    m.needsUpdate = true;
  }
  function scan() {
    if (!texClass()) return false;
    window.daylightContext.scene.traverse(function (o) {
      if (!o.isMesh || !o.material || o.userData.skEdge) return;
      [].concat(o.material).forEach(function (m) {
        if (!m || patched.has(m) || !(m.isMeshStandardMaterial) || m.userData.rlSkip) return;
        var r = kindOf(m, o); if (r) patch(m, r.k, r.o); else m.userData.rlSkip = true; });
    });
    return true;
  }
  function sync() {
    var mode = document.documentElement.getAttribute('data-sk') || (window.sketchStyle && window.sketchStyle.mode && window.sketchStyle.mode());
    ON.value = CFG.always || (CFG.modes || ['realistic', 'real']).indexOf(mode) >= 0 ? 1 : 0; redraw();
  }
  function init() {
    new MutationObserver(sync).observe(document.documentElement, { attributes: true, attributeFilter: ['data-sk'] }); sync();
    // models arrive in parts: keep picking up new materials for a while
    var n = 0; (function again() { scan(); if (++n < 40) setTimeout(again, 1500); })();
    window.projectReal = { scan: scan, on: ON, kinds: K, rules: RULES };
  }
})();
