/* Welcome page intro (owner, 2026-12-24): click the logo and one scribbled line winds around it, faster and denser, until the logo is gone; a random pink haze with black grain
   starts in the top left corner and spreads unevenly until it covers the page (different every time), with the scribble glitching under it; it breaks into red, green and blue scratches and shuts down;
   the scribble figure is there for half a second, blurred and very dark; then ArchiWatts and its pink come from the middle and the site opens.
   3.9 seconds, one canvas over the page. A click, tap or key skips it.
   Visitors who ask for less motion get two soft beats of the logo and a slow fade through black. index.html?intro=full turns the full one on for this browser, ?intro=calm turns it off. */
(function () {
  var want = /[?&]intro=(full|calm)/.exec(location.search);
  try { if (want) localStorage.setItem('aw-intro', want[1]); want = localStorage.getItem('aw-intro'); } catch (e) { want = want && want[1]; }
  var calm = function () { return want === 'full' ? false : want === 'calm' || matchMedia('(prefers-reduced-motion:reduce)').matches; };
  var A = null, logoImg = null, busy = false;

  function rng(s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function sheet(w, h, draw) { var c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), c); return c; }

  function loadLogo() {
    var svg = document.getElementById('svgsrc').content.querySelector('svg').cloneNode(true); svg.querySelector('circle.cls-1').style.stroke = 'none'; svg.setAttribute('width', 588); svg.setAttribute('height', 811); svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    logoImg = new Image(); logoImg.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(svg)); return logoImg.decode();
  }

  /* the scribble: one pen line looping around a body, a long pair of arms and two legs */
  function scribble(x, h, x0, y0, seed, lean) {
    var R = rng(seed), u = h / 2.62, P = function (a, b) { return a + R() * (b - a); };
    function cr(p, t) { var n = p.length - 1, f = Math.min(t * n, n - 1e-4), i = Math.floor(f), q = f - i, g = function (k) { return p[Math.max(0, Math.min(n, k))]; }, a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2);
      return b.map(function (_, k) { return .5 * (2 * b[k] + (c[k] - a[k]) * q + (2 * a[k] - 5 * b[k] + 4 * c[k] - e[k]) * q * q + (3 * b[k] - a[k] - 3 * c[k] + e[k]) * q * q * q); }); }
    function tube(p, passes, n, s0, s1, spike, wd, tan) {
      var out = [], a = P(0, 6);
      for (var s = 0; s < passes; s++) for (var k = P(.82, 1.08), i = 0; i < n; i++) {
        var t = (i + .5) / n; if (s % 2) t = 1 - t;
        var c = cr(p, t), d = cr(p, Math.min(1, t + .01)), b = cr(p, Math.max(0, t - .01)), m = Math.hypot(d[0] - b[0], d[1] - b[1]) || 1, tx = (d[0] - b[0]) / m, tz = (d[1] - b[1]) / m;
        a += P(s0, s1); var r = Math.max(.012, c[2]) * k * P(.8, 1.12); if (R() < spike) r *= P(1.4, 2);
        var X = c[0] - tz * r * Math.cos(a) + tx * r * tan * Math.sin(a), Z = c[1] + tx * r * Math.cos(a) + tz * r * tan * Math.sin(a);
        out.push([x0 + (X + lean * Math.pow(Math.max(Z, 0) / 2.6, 2)) * u, y0 - Z * u]);
      }
      x.lineWidth = Math.max(1, u * wd); x.beginPath(); x.moveTo(out[0][0], out[0][1]);
      for (i = 1; i < out.length - 1; i++) x.quadraticCurveTo(out[i][0], out[i][1], (out[i][0] + out[i + 1][0]) / 2, (out[i][1] + out[i + 1][1]) / 2);
      x.stroke();
    }
    x.strokeStyle = '#030303'; x.lineJoin = x.lineCap = 'round';
    var B = [[0, .8, .13], [.03, 1.05, .29], [.07, 1.35, .36], [.06, 1.62, .32], [0, 1.84, .17], [-.05, 2.02, .17], [-.08, 2.22, .23], [-.08, 2.42, .19], [-.07, 2.53, .06]];
    tube(B, 5, 190, .55, 1.15, .05, .0105, .3); tube(B, 2, 70, .5, 1, .22, .0085, .5);
    [[[-.06, .92, .05], [-.15, .55, .045], [-.17, .25, .04], [-.18, 0, .035]], [[.1, .92, .05], [.19, .55, .045], [.19, .25, .04], [.21, 0, .035]]].forEach(function (l) { tube(l, 4, 70, .7, 1.3, 0, .0095, .3); });
    [[[-.16, 1.7, .06], [-.42, 1.48, .05], [-.55, 1.05, .045], [-.52, .55, .04], [-.46, .16, .035]], [[.26, 1.68, .06], [.5, 1.42, .05], [.6, 1, .045], [.56, .5, .04], [.5, .12, .035]]].forEach(function (l) { tube(l, 4, 95, .7, 1.3, 0, .0095, .3); });
  }

  /* ---- the light, the scribbles and the dark glimpse: drawn once by prepare() ---- */
  var PK = '232,70,124';
  function hull() { if (A.hull) return A.hull; var w = Math.ceil(A.lw), h = Math.ceil(A.lh), d = sheet(w, h, function (x) { x.drawImage(logoImg, 0, 0, w, h); }).getContext('2d').getImageData(0, 0, w, h).data, out = [];
    for (var a = 0; a < 360; a++) { var c = Math.cos(a * Math.PI / 180), q = Math.sin(a * Math.PI / 180); for (var R = h; R > 0; R--) { var X = Math.round(w / 2 + c * R), Y = Math.round(h / 2 + q * R); if (X >= 0 && Y >= 0 && X < w && Y < h && d[(Y * w + X) * 4 + 3] > 60) break; } out.push(R); } return A.hull = out; }
  function tint(col) { return sheet(A.W, A.H, function (x) { x.drawImage(logoImg, A.cx - A.lw / 2, A.y0, A.lw, A.lh); x.globalCompositeOperation = 'source-in'; x.fillStyle = col; x.fillRect(0, 0, A.W, A.H); }); }
  function halo(x, k) { var cy = A.y0 + A.lh / 2, g = x.createRadialGradient(A.cx, cy, A.lh * .1, A.cx, cy, A.lh * .85); g.addColorStop(0, 'rgba(' + PK + ',' + .5 * k + ')'); g.addColorStop(.55, 'rgba(' + PK + ',' + .22 * k + ')'); g.addColorStop(1, 'rgba(' + PK + ',0)'); x.fillStyle = g; x.fillRect(0, 0, A.W, A.H); }
  function neon(x, k, blur) { var t = tint('rgb(255,92,148)'); x.save(); x.shadowColor = 'rgba(' + PK + ',1)'; x.shadowBlur = blur; x.globalAlpha = Math.min(1, k); x.drawImage(t, 0, 0); if (k > .9) x.drawImage(t, 0, 0); x.shadowBlur = 0; x.globalCompositeOperation = 'lighter'; x.globalAlpha = k > 1 ? .42 : .22; x.drawImage(logoImg, A.cx - A.lw / 2, A.y0, A.lw, A.lh); x.restore(); }
  function buzz(x, k, seed, amp) { var S = A.S, h = hull(), R = rng(seed), cx = A.cx, cy = A.y0 + A.lh / 2; x.save(); x.globalCompositeOperation = 'lighter'; x.shadowColor = 'rgba(' + PK + ',1)'; x.shadowBlur = 12 * S;
    for (var l = 0; l < 6; l++) { var from = R() * 360, len = l < 2 ? 360 : 60 + R() * 150, o = (6 + l * 5) * S; x.beginPath(); for (var a = 0; a <= len; a += 1.5) { var d = Math.floor(from + a) % 360, t = (from + a) * Math.PI / 180, m = 0; for (var j = -5; j <= 5; j++) m += h[(d + j + 360) % 360] / 11; var q = m + o + (R() - .5) * amp * S * (R() < .12 ? 3.2 : 1); x[a ? 'lineTo' : 'moveTo'](cx + Math.cos(t) * q, cy + Math.sin(t) * q); } x.lineWidth = (l < 2 ? 1.7 : 1.1) * S; x.strokeStyle = 'rgba(255,' + (150 + l * 14) + ',' + (185 + l * 10) + ',' + k * (l < 2 ? .95 : .7) + ')'; x.stroke(); }
    for (l = 0; l < 7 * k; l++) { var b = Math.floor(R() * 360), r0 = h[b] + 8 * S, T = b * Math.PI / 180, px = cx + Math.cos(T) * r0, py = cy + Math.sin(T) * r0; x.beginPath(); x.moveTo(px, py); for (j = 0; j < 6; j++) { T += (R() - .5) * 1.5; px += Math.cos(T) * 11 * S; py += Math.sin(T) * 11 * S; x.lineTo(px, py); } x.lineWidth = 1.3 * S; x.strokeStyle = 'rgba(255,225,235,' + k + ')'; x.stroke(); } x.restore(); }
  function sign(x, st) { var S = A.S, W = A.W, H = A.H; A.logo(x); var k = [.35, 1, .5, 1.25][st];
    x.save(); x.globalCompositeOperation = 'lighter'; halo(x, k); x.restore();
    if (st === 0 || st === 2) { var L = sheet(W, H, function (y) { neon(y, 1, 26 * S); }), M = sheet(W, H, function (y) { y.drawImage(L, 0, 0); y.globalCompositeOperation = 'destination-in'; var g = y.createLinearGradient(A.cx - A.lw * .5, A.y0, A.cx + A.lw * .5, A.y0 + A.lh); (st ? [[0, .15], [.3, .1], [.42, 1], [.62, 1], [.72, .12], [.86, .1], [1, .9]] : [[0, 0], [.5, .05], [.66, .9], [1, 1]]).forEach(function (c) { g.addColorStop(c[0], 'rgba(0,0,0,' + c[1] + ')'); }); y.fillStyle = g; y.fillRect(0, 0, W, H); }); x.drawImage(M, 0, 0); }
    else neon(x, k, (st === 3 ? 60 : 38) * S);
    buzz(x, [.4, .85, .55, 1][st], 20 + st, [8, 11, 16, 24][st]); }
  // a few loose scribbles around the logo, behind it on the far side
  function wraps() { var S = A.S, h = hull(), R = rng(11), cx = A.cx, cy = A.y0 + A.lh / 2, N = 9, n = 90, F = [], B = [];
    for (var k = 0; k < N; k++) { var y = A.y0 + A.lh * (.1 + .84 * k / N), m = A.lh * .07; for (var a = 0; a < 360; a++) { var t = a * Math.PI / 180; if (Math.abs(cy + Math.sin(t) * h[a] - y) < A.lh * .05) m = Math.max(m, Math.abs(Math.cos(t) * h[a])); }
      var rx = m * (1.08 + R() * .2) + 6 * S, ry = A.lh * (.03 + R() * .04), tl = (R() - .5) * .4, ph = R() * 6, w = 2 + R() * 3, s = []; for (var i = 0; i <= n; i++) { t = i / n * 2 * Math.PI; var q = 1 + .05 * Math.sin(t * w + ph) + (R() - .5) * .012, X = Math.cos(t) * rx * q; s.push([cx + X, y + Math.sin(t) * ry * q + A.lh * .84 / N * i / n + X * tl]); }
      F.push(s.slice(0, n / 2 + 1)); B.push(s.slice(n / 2)); }
    var draw = function (y, L, al, w) { y.lineJoin = y.lineCap = 'round'; y.shadowColor = 'rgba(' + PK + ',1)'; y.shadowBlur = 10 * S; L.forEach(function (s) { y.beginPath(); s.forEach(function (v, i) { i ? y.lineTo(v[0], v[1]) : y.moveTo(v[0], v[1]); }); y.lineWidth = w * S; y.strokeStyle = 'rgba(255,205,221,' + al + ')'; y.stroke(); }); };
    A.back = sheet(A.W, A.H, function (y) { draw(y, B, .5, 1.6); y.shadowBlur = 0; y.globalCompositeOperation = 'destination-out'; y.drawImage(logoImg, cx - A.lw / 2, A.y0, A.lw, A.lh); });
    A.front = sheet(A.W, A.H, function (y) { draw(y, F, 1, 2); }); }
  function near(lum) { var W = A.W, H = A.H, S = A.S, p = sheet(W, H, function (y) { var g = y.createRadialGradient(A.cx, H * .42, 0, A.cx, H * .42, Math.hypot(W, H) * .4), c = function (k) { return 'rgb(' + [98, 98, 108].map(function (v) { return Math.round(v * k); }) + ')'; };
      g.addColorStop(0, c(lum)); g.addColorStop(.6, c(lum * .42)); g.addColorStop(1, '#040405'); y.fillStyle = g; y.fillRect(0, 0, W, H); y.globalAlpha = .9; var hh = A.lh * (A.phone ? 2.5 : 3.1); scribble(y, hh, A.cx + A.lh * .07, H * .36 + hh * .925, 9, -.1); });
    return sheet(W, H, function (y) { y.drawImage(p, 0, 0); y.globalAlpha = .4; y.drawImage(p, 16 * S, 0); y.globalAlpha = 1; grain(y, .35, 2 * S); lines(y, .3); }); }

  /* everything that can be drawn ahead of time, at the size of the window */
  function prepare() {
    var q = Math.min(Math.min(devicePixelRatio || 1, 2), 1600 / innerWidth), W = Math.round(innerWidth * q), H = Math.round(innerHeight * q);
    var el = function (id) { var r = document.getElementById(id).getBoundingClientRect(); return { x: r.left * q, y: r.top * q, w: r.width * q, h: r.height * q }; };
    var stage = document.getElementById('stage').getBoundingClientRect(), box = document.getElementById('logo'), lh = box.offsetHeight * q, lw = box.offsetWidth * q, cx = W / 2, y0 = (stage.top + (stage.height - box.offsetHeight) / 2) * q, y1 = y0 + lh, S = lh / 640, phone = W / H < .75, floor = y1 + lh * .12;
    var logo = function (x) { for (var z = 7; z >= 0; z--) { x.filter = z ? 'brightness(' + (1 - z * .045) + ')' : 'none'; x.drawImage(logoImg, cx - lw / 2 + z * 1.7 * S, y0 + z * .4 * S, lw, lh); } x.filter = 'none'; var gl = document.getElementById('logo-glow'), gw = lw * .9452; if (gl) x.drawImage(gl, cx + lw * .02395 - gw / 2, y0 + lh * .06013 - gw / 2, gw, gw); };
    var page = sheet(W, H, function (x) {
      var g = x.createRadialGradient(cx, H * .55, 0, cx, H * .55, Math.hypot(W, H) * .6); g.addColorStop(0, '#6a6c74'); g.addColorStop(.55, '#3b3c43'); g.addColorStop(1, '#1f1f23'); x.fillStyle = g; x.fillRect(0, 0, W, H); logo(x);
      x.fillStyle = '#f2f0f4'; x.textAlign = 'center'; x.textBaseline = 'middle';
      [['name', 700], ['hint', 400], ['entersheets', 700]].forEach(function (n) { var e = document.getElementById(n[0]), r = el(n[0]); if (!e) return; x.font = n[1] + ' ' + parseFloat(getComputedStyle(e).fontSize) * q + 'px Jost,sans-serif'; x.fillText(n[0] === 'entersheets' ? e.textContent.toUpperCase() : e.textContent, r.x + r.w / 2, r.y + r.h / 2); if (n[0] === 'entersheets') { x.strokeStyle = '#ffd6e2'; x.lineWidth = 1.5 * q; x.strokeRect(r.x, r.y, r.w, r.h); } });
    });
    var noise = sheet(256, 256, function (x) { var d = x.createImageData(256, 256); for (var i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = Math.random() * 255; d.data[i + 3] = 255; } x.putImageData(d, 0, 0); });
    A = { w: innerWidth, h: innerHeight, W: W, H: H, S: S, cx: cx, y0: y0, lh: lh, lw: lw, phone: phone, page: page, logo: logo, noise: noise }; A.bare = sheet(W, H, logo);
    var st = Math.max(3, Math.round(7 * S)); A.st = st; A.scratch = sheet(W, H, function () {});
    A.rows = sheet(W, H + st, function (x) { x.fillStyle = 'rgba(0,0,0,.88)'; for (var i = 0; i < H + st; i += st) x.fillRect(0, i, W, st * .45); });
    A.glow = sheet(W, H, function (x) { halo(x, 1.25); neon(x, .75, 34 * S); });
    A.half = [0, 2].map(function (n) { return sheet(W, H, function (x) { sign(x, n); if (n) { x.fillStyle = 'rgba(0,0,0,.2)'; for (var i = 0; i < H; i += st) x.fillRect(0, i, W, st * .4); } }); });
    A.seed = window.AWIntroSeed || Math.floor(Math.random() * 1e9); hazeMap(); wraps(); A.lit = sheet(W, H, function (x) { winding(x, 1.4, page); });
    A.litC = ['#f00', '#0f0', '#00f'].map(function (c) { return sheet(W, H, function (x) { x.drawImage(A.lit, 0, 0); x.globalCompositeOperation = 'multiply'; x.fillStyle = c; x.fillRect(0, 0, W, H); }); });
    var pk = sheet(W, H, function (x) { var hz = sheet(W, H, function (y) { pinkHaze(y, 1); }); x.drawImage(hz, 0, 0); x.globalAlpha = .75; x.drawImage(tint('#fff'), 0, 0); ink(x, pen(1.4).f, .4, 2); });
    A.pinkC = ['#f00', '#0f0', '#00f'].map(function (c) { return sheet(W, H, function (x) { x.drawImage(pk, 0, 0); x.globalCompositeOperation = 'multiply'; x.fillStyle = c; x.fillRect(0, 0, W, H); }); });
    var nr = near(.32); A.him = sheet(W, H, function (x) { x.fillStyle = '#030303'; x.fillRect(0, 0, W, H); x.filter = 'blur(' + 7 * S + 'px)'; x.drawImage(nr, 0, 0); }); return A;
  }

  /* ---- drawing one moment ---- */
  function grain(x, a, size) { x.save(); x.globalAlpha = a; x.globalCompositeOperation = 'overlay'; x.imageSmoothingEnabled = false; var s = 256 * size, ox = -Math.random() * s, oy = -Math.random() * s; for (var X = ox; X < A.W; X += s) for (var Y = oy; Y < A.H; Y += s) x.drawImage(A.noise, X, Y, s, s); x.restore(); }
  function lines(x, a) { x.fillStyle = 'rgba(0,0,0,' + a + ')'; var k = Math.max(2, Math.round(2 * A.S)); for (var y = 0; y < A.H; y += k * 2) x.fillRect(0, y, A.W, k); }
  function tear(x, src, amt, split, roll, seed, light) {
    var R = rng(seed), h = Math.max(4, Math.round(7 * A.S)), off = 0, left = 0; x.save(); x.fillStyle = '#000'; x.fillRect(0, 0, A.W, A.H); x.globalCompositeOperation = 'lighter'; x.globalAlpha = light;
    for (var y = 0; y < A.H; y += h) { if (left-- <= 0) { off = R() < .3 ? (R() - .5) * 2 * amt : 0; left = 2 + R() * 14; } var o = off + (R() - .5) * amt * .1, sy = (y + roll) % A.H, hh = Math.min(h, A.H - sy, A.H - y);
      for (var c = 0; c < 3; c++) x.drawImage(src[c], 0, sy, A.W, hh, Math.round(o + (c - 1) * split), y, A.W, hh); }
    x.restore();
  }
  // the calm version, and the wait if the full one is not drawn yet: the page's own pink light beats twice
  function beat() {
    return [].map.call(document.querySelectorAll('#logo .cls-1'), function (e) { var front = e.closest('.front'), lo = { transform: 'scale(1)' }, hi = { transform: 'scale(1.6)' };
      if (front) { lo.filter = 'brightness(1) drop-shadow(0 0 0 rgba(232,70,124,0))'; hi.filter = 'brightness(1.3) drop-shadow(0 0 26px rgba(232,70,124,1))'; }
      return e.animate([lo, hi, lo, hi, lo], { duration: 1000, easing: 'ease-in-out' }); });
  }
  function black(x, a) { x.clearRect(0, 0, A.W, A.H); x.fillStyle = 'rgba(3,3,3,' + Math.max(0, Math.min(1, a)) + ')'; x.fillRect(0, 0, A.W, A.H); }
  function off(x, u, pic, light) { var W = A.W, H = A.H, S = A.S, hh = Math.max(2 * S, H * .5 * Math.pow(1 - Math.min(1, u / .4), 3) + 8 * S * (1 - u)), ww = W * (u < .55 ? .9 : .9 * Math.pow(1 - (u - .55) / .45, 2)) / 2;
    x.fillStyle = '#030303'; x.fillRect(0, 0, W, H); if (ww > 1) { x.save(); x.shadowColor = 'rgba(255,255,255,' + .9 * light + ')'; x.shadowBlur = 40 * S; x.drawImage(pic, 0, 0, W, H, W / 2 - ww, H / 2 - hh, ww * 2, hh * 2); x.fillStyle = 'rgba(255,255,255,' + Math.min(.92, .15 + u * 2) * light + ')'; x.fillRect(W / 2 - ww, H / 2 - hh, ww * 2, hh * 2); x.restore(); } }
  // scribbles down to p (0 top of the logo, 1 bottom)
  function wind(x, p, al) { x.save(); x.beginPath(); x.rect(0, 0, A.W, A.y0 + A.lh * (p * 1.3 - .1)); x.clip(); x.globalAlpha = al; x.drawImage(A.back, 0, 0); x.drawImage(A.front, 0, 0); x.restore(); }
  // the light as TV scan lines, with one brighter band rolling down
  function scan(x, p, k, back) { var S = A.S, W = A.W, y = A.y0 - A.lh * .15 + A.lh * 1.3 * p, bh = A.lh * .17, l = A.scratch.getContext('2d');
    l.globalCompositeOperation = 'copy'; l.globalAlpha = k; l.drawImage(A.glow, 0, 0); l.globalAlpha = 1; l.globalCompositeOperation = 'destination-out'; l.drawImage(A.rows, 0, -((1 - p % 1) * A.st));
    x.clearRect(0, 0, W, A.H); x.drawImage(back, 0, 0); x.save(); x.globalCompositeOperation = 'lighter'; x.drawImage(A.scratch, 0, 0);
    if (p < 1.15) { x.beginPath(); x.rect(0, y - bh / 2, W, bh); x.clip(); x.drawImage(A.scratch, 7 * S, 0); x.drawImage(A.scratch, -7 * S, 0); var g = x.createRadialGradient(A.cx, y, 0, A.cx, y, A.lh * .62); g.addColorStop(0, 'rgba(255,150,185,.34)'); g.addColorStop(1, 'rgba(255,190,212,0)'); x.fillStyle = g; x.fillRect(0, y - bh / 2, W, bh); }
    x.restore(); wind(x, p, .95 - .3 * Math.min(1, p)); }
  function snow(x, k, seed) { var W = A.W, H = A.H, S = A.S, R = rng(seed), s = 512 * S; tear(x, A.litC, (60 + 130 * k) * S, 14 * S, H * .06 * k, seed, 1);
    x.save(); x.globalAlpha = .2 + .42 * k; x.imageSmoothingEnabled = false; for (var X = -R() * s; X < W; X += s) for (var Y = -R() * s; Y < H; Y += s) x.drawImage(A.noise, X, Y, s, s); x.restore(); grain(x, .5 + .4 * k, 3.2 * S);
    for (var i = 0; i < 5; i++) { var y = R() * H, h = (10 + R() * 60) * S; x.fillStyle = 'rgba(' + (R() < .5 ? '235,235,240,.22' : '0,0,0,.45') + ')'; x.fillRect(0, y, W, h); }
    x.fillStyle = 'rgba(240,240,245,.8)'; for (i = 0; i < 26 * k; i++) x.fillRect((R() * 1.1 - .1) * W, R() * H, R() * .35 * W, (1 + R() * 4) * S); lines(x, .3); }
  function glimpse(x, u) { var W = A.W, H = A.H, S = A.S, o = Math.min(1, .04 + u / .2), z = H * (o < 1 ? o * .86 : .86 + .14 * Math.min(1, (u - .2) / .5)), g = 1.02 + .07 * u, j = u < .45 ? (Math.floor(u * 20) % 2 ? 1 : -1) * 7 * S : 0; // it lurches toward the glass
    x.fillStyle = '#020202'; x.fillRect(0, 0, W, H); x.save(); x.beginPath(); x.rect(0, (H - z) / 2, W, z); x.clip(); x.drawImage(A.near, j - W * (g - 1) / 2, -H * (g - 1) * .4, W * g, H * g); x.restore();
    if (z < H - 1) { x.fillStyle = 'rgba(255,255,255,.35)'; x.fillRect(0, (H - z) / 2, W, 2 * S); x.fillRect(0, (H + z) / 2 - 2 * S, W, 2 * S); } }
  /* one pen line that never stops winding around the logo; it gets denser and wider until the logo is gone */
  function rowsOf() { if (A.half2) return A.half2; var w = Math.ceil(A.lw), h = Math.ceil(A.lh), d = sheet(w, h, function (x) { x.drawImage(logoImg, 0, 0, w, h); }).getContext('2d').getImageData(0, 0, w, h).data, o = [];
    for (var k = 0; k <= 60; k++) { var y = Math.min(h - 1, Math.round(k / 60 * (h - 1))), a = w, b = 0; for (var X = 0; X < w; X++) if (d[(y * w + X) * 4 + 3] > 60) { a = Math.min(a, X); b = Math.max(b, X); } o.push(a > b ? [w / 2, w * .1] : [(a + b) / 2, Math.max(w * .1, (b - a) / 2)]); } return A.half2 = o; }
  function pen(t) { var o = rowsOf(), g = Math.min(1, t / 1.4), loops = 3 + 150 * Math.pow(g, 1.9) + Math.max(0, t - 1.4) * 40, n = 34, fr = [], bk = [], cur = null, side = 0, wide = 1.06 + .5 * g * g;
    for (var i = 0; i <= loops * n; i++) { var u = i / n, a = u * 2 * Math.PI + t * 5, k = Math.floor(u), z = (u * .173 + .02) % 2, v = z > 1 ? 2 - z : z, q = o[Math.round(v * 60)], w = 1 + .16 * Math.sin(u * 2.3 + 1) + .07 * Math.sin(u * 7.1 + t * 9) + .05 * Math.sin(a * 3 + k);
      var X = A.cx - A.lw / 2 + q[0] + Math.cos(a) * (q[1] + 14 * A.S) * wide * w, Y = A.y0 + (v * 1.12 - .06) * A.lh + Math.sin(a) * A.lh * (.045 + .05 * g) * w + Math.cos(a) * A.lh * .06 * Math.sin(k * 1.7), f = Math.sin(a) > 0 ? 1 : 2;
      if (f !== side) { if (cur) cur.push([X, Y]); cur = []; (f === 1 ? fr : bk).push(cur); side = f; } cur.push([X, Y]); }
    return { f: fr, b: bk }; }
  // the glow's beat after the click: it starts near one beat a second and speeds up with the scribble; 0 = at rest, 1 = pushed outward
  function beatAt(t) { var ph = t < 1.4 ? 1.1 * t + .64 * t * t : 2.794 + 2.9 * (t - 1.4); return .5 - .5 * Math.cos(ph * 2 * Math.PI); }
  function throb(x, t) { var gl = document.getElementById('logo-pulse'), b = beatAt(t), g = Math.min(1, t / 1.4), k = 1 + b * (.4 + .9 * g), w = A.lw * .9452 * k, X = A.cx + A.lw * .02395, Y = A.y0 + A.lh * .06013; if (!gl) return;
    x.save(); x.globalCompositeOperation = 'lighter'; x.globalAlpha = (.25 + .55 * b) * Math.min(1, t / .12); x.drawImage(gl, X - w / 2, Y - w / 2, w, w); x.restore(); }
  function ink(x, L, al, w) { x.save(); x.lineJoin = x.lineCap = 'round'; x.beginPath(); L.forEach(function (s) { s.forEach(function (v, i) { i ? x.lineTo(v[0], v[1]) : x.moveTo(v[0], v[1]); }); });
    x.lineWidth = w * 5 * A.S; x.strokeStyle = 'rgba(' + PK + ',' + .16 * al + ')'; x.stroke(); x.lineWidth = w * A.S; x.strokeStyle = 'rgba(255,196,215,' + al + ')'; x.stroke(); x.restore(); }
  function winding(x, t, back) { var g = Math.min(1, t / 1.4), p = pen(t); x.clearRect(0, 0, A.W, A.H); if (back) x.drawImage(back, 0, 0); x.save(); x.globalCompositeOperation = 'lighter'; x.globalAlpha = Math.min(1, t / .15) * (.35 + .65 * g); halo(x, (.5 + 1.1 * g) * (.78 + .3 * beatAt(t))); x.restore();
    var q = 1 + .45 * beatAt(t); ink(x, p.b, .5, 1.6 * q); x.globalAlpha = 1 - .8 * Math.pow(g, 3); x.drawImage(A.bare, 0, 0); x.globalAlpha = 1; x.save(); x.globalCompositeOperation = 'lighter'; x.globalAlpha = (.25 + .6 * g) * (1 - .75 * Math.pow(g, 3)); x.drawImage(A.glow, 0, 0); x.restore(); throb(x, t); ink(x, p.f, .95, 2 * q); }
  // the pink haze: a random soft gradient that starts in the top left corner and spreads unevenly, with black grain in it, until it covers the page
  function hazeMap() { var R = rng(A.seed), gw = A.phone ? 72 : 150, gh = Math.round(gw * A.H / A.W), as = A.W / A.H, T = [], i; for (i = 0; i < 4096; i++) T.push(R());
    var n1 = function (X, Y) { var a = Math.floor(X), b = Math.floor(Y), u = X - a, v = Y - b, g = function (p, q) { return T[(p & 63) + (q & 63) * 64]; }; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); return (g(a, b) * (1 - u) + g(a + 1, b) * u) * (1 - v) + (g(a, b + 1) * (1 - u) + g(a + 1, b + 1) * u) * v; };
    var fbm = function (X, Y) { return n1(X, Y) * .55 + n1(X * 2.1 + 9, Y * 2.1 + 4) * .3 + n1(X * 4.3 + 21, Y * 4.3 + 17) * .15; }, L = Math.hypot(as, 1), pk = [], at = new Float32Array(gw * gh), tone = new Float32Array(gw * gh), hi = 0;
    for (i = 0; i < 6; i++) { var px = R() * as, py = R(); pk.push([px, py, .12 + .55 * Math.hypot(px, py) / L * (.5 + R() * .6)]); } // pockets that light up ahead of the rest
    for (var y = 0; y < gh; y++) for (var x = 0; x < gw; x++) { var X = x / gw * as, Y = y / gh, d = Math.hypot(X, Y) / L, wob = fbm(X * 3.2 + 3, Y * 3.2 + 7) - .5, a = d * .8 + wob * .95 * Math.min(1, d * 3) - .1 * Math.exp(-d * 7);
      pk.forEach(function (p) { a = Math.min(a, p[2] + .1 + Math.hypot(X - p[0], Y - p[1]) * 1.5 + wob * .5); }); a = Math.max(0, a); at[y * gw + x] = a; hi = Math.max(hi, a); tone[y * gw + x] = fbm(X * 2.3 + 40, Y * 2.3 + 31); }
    for (i = 0; i < at.length; i++) at[i] /= hi;
    A.haze = { w: gw, h: gh, at: at, tone: tone, c: sheet(gw, gh, function () {}), id: new ImageData(gw, gh) }; A.under = sheet(A.W, A.H, function () {});
    A.specks = sheet(256, 256, function (q) { var m = q.createImageData(256, 256); for (var k = 3; k < m.data.length; k += 4) { var r = Math.random(); m.data[k] = r > .8 ? 235 : r > .5 ? 110 * r : 0; } q.putImageData(m, 0, 0); }); }
  function haze(p, soft) { var h = A.haze, D = h.id.data, e = p + .06 * Math.sin(p * 13 + A.seed % 7) * Math.sin(p * Math.PI); // it surges and stalls
    for (var i = 0; i < h.at.length; i++) { var v = (e * (1 + soft) - h.at[i]) / soft; v = v < 0 ? 0 : v > 1 ? 1 : v; v = v * v * (3 - 2 * v); var k = Math.max(0, Math.min(1, (h.tone[i] - .25) * 2)), o = i * 4; D[o] = 158 + 97 * k; D[o + 1] = 26 + 92 * k; D[o + 2] = 74 + 88 * k; D[o + 3] = 255 * v; }
    h.c.getContext('2d').putImageData(h.id, 0, 0); return h.c; }
  function big(y, c) { y.imageSmoothingEnabled = true; y.imageSmoothingQuality = 'high'; y.drawImage(c, 0, 0, A.W, A.H); }
  function pinkHaze(y, p) { y.globalCompositeOperation = 'copy'; big(y, haze(p, .6)); y.globalCompositeOperation = 'source-atop'; y.imageSmoothingEnabled = false;
    [[1.7, .55], [3.4, .3]].forEach(function (g) { var s = 256 * g[0] * Math.max(.7, A.S), ox = -Math.random() * s, oy = -Math.random() * s; y.globalAlpha = g[1]; for (var X = ox; X < A.W; X += s) for (var Y = oy; Y < A.H; Y += s) y.drawImage(A.specks, X, Y, s, s); }); y.globalAlpha = 1; y.globalCompositeOperation = 'source-over'; }
  function spread(x, t, p, f) { winding(x, Math.min(t, 1.9)); var u = A.under.getContext('2d');
    u.globalCompositeOperation = 'source-over'; snow(u, .25 + .3 * p, f); u.globalCompositeOperation = 'destination-in'; big(u, haze(p, .5)); u.globalCompositeOperation = 'source-over'; x.globalAlpha = .7; x.drawImage(A.under, 0, 0); x.globalAlpha = 1; // the scribble glitches under the haze
    pinkHaze(A.scratch.getContext('2d'), p); x.drawImage(A.scratch, 0, 0); }
  // the pink picture breaks into red, green and blue scratches and drops out
  function rgbOut(x, p, f) { var R = rng(f * 7), S = A.S; tear(x, A.pinkC, (50 + 330 * p) * S, (10 + 70 * p) * S, A.H * .1 * p, f, 1);
    x.save(); x.globalCompositeOperation = 'lighter'; for (var i = 0; i < 70; i++) { var y = R() * A.H, X = (R() * 1.2 - .2) * A.W, w = R() * R() * A.W * .8, h = (1 + R() * 4) * S; ['rgba(255,30,60,.75)', 'rgba(30,255,110,.6)', 'rgba(50,90,255,.8)'].forEach(function (c, k) { x.fillStyle = c; x.fillRect(X + (k - 1) * (10 + 46 * p) * S, y + (k - 1) * S, w, h); }); } x.restore();
    x.fillStyle = '#030303'; for (i = 0; i < 46 * p; i++) x.fillRect(0, R() * A.H, A.W, (4 + R() * 46 * p) * S); lines(x, .28); x.fillStyle = 'rgba(3,3,3,' + Math.pow(p, 3) * .9 + ')'; x.fillRect(0, 0, A.W, A.H); }
  function him(x, u) { var g = 1.03 + .05 * u; x.fillStyle = '#020202'; x.fillRect(0, 0, A.W, A.H); x.drawImage(A.him, -A.W * (g - 1) / 2, -A.H * (g - 1) * .4, A.W * g, A.H * g); }
  // ArchiWatts and its pink come from the middle, then the site opens from the middle
  function arrive(x, u) { var W = A.W, H = A.H, D = Math.hypot(W, H) / 2, a = Math.min(1, u / .45), b = Math.max(0, (u - .4) / .6); x.clearRect(0, 0, W, H); x.fillStyle = '#030303'; x.fillRect(0, 0, W, H);
    var g = x.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, D * (.25 + .8 * a)); g.addColorStop(0, 'rgba(255,120,164,' + a + ')'); g.addColorStop(.4, 'rgba(' + PK + ',' + .75 * a + ')'); g.addColorStop(1, 'rgba(' + PK + ',0)'); x.fillStyle = g; x.fillRect(0, 0, W, H);
    if (b) { x.save(); x.globalCompositeOperation = 'destination-out'; var r = D * 1.9 * b; g = x.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.max(1, r)); g.addColorStop(0, '#000'); g.addColorStop(.45, 'rgba(0,0,0,.95)'); g.addColorStop(1, 'rgba(0,0,0,' + Math.max(0, b * 2 - 1) + ')'); x.fillStyle = g; x.fillRect(0, 0, W, H); x.restore(); }
    x.save(); x.globalAlpha = a * Math.max(0, 1 - b * 1.6); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '700 ' + Math.min(W * .13, H * .13) + 'px Jost,sans-serif'; x.fillText('ArchiWatts', W / 2, H / 2); x.restore(); }
  function full(x, t) { var f = Math.floor(t * 18) + 1;
    if (t < 1.4) winding(x, t); else if (t < 2.4) spread(x, t, (t - 1.4) / 1, f); else if (t < 2.85) rgbOut(x, (t - 2.4) / .45, f);
    else if (t < 2.93) black(x, 1); else if (t < 3.43) him(x, (t - 2.93) / .5); else if (t < 3.5) black(x, 1); else arrive(x, Math.min(1, (t - 3.5) / .4)); }
  function soft(x, t) { black(x, t < 1.9 ? (t - 1) / .7 : 1 - (t - 1.9) / .6); } // after the beats, a slow fade through black

  function ready() { return Promise.all([logoImg || loadLogo(), document.fonts ? document.fonts.load('700 20px Jost').catch(function () {}) : 0]).then(function () { if (!A || A.w !== innerWidth || A.h !== innerHeight) prepare(); }); }

  /* enter: called once, while the screen is black, to open the site behind it */
  function play(enter) {
    if (busy) return; busy = true;
    var c = document.createElement('canvas'), x = c.getContext('2d'), gentle = calm(), real = document.querySelector('#logo .sway'), cover = gentle ? 1.8 : 3.44, end = gentle ? 2.5 : 3.9, t0 = performance.now(), entered = false, over = false, beats = gentle || !A ? beat() : [];
    c.id = 'aw-intro'; c.setAttribute('aria-hidden', 'true'); c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:200;cursor:pointer;touch-action:none'; document.body.append(c);
    function open() { if (!entered) { entered = true; enter(); } }
    function finish() { if (over) return; over = true; open(); c.remove(); beats.forEach(function (b) { b.cancel(); }); real.style.opacity = ''; A = null; busy = false; clearTimeout(guard); removeEventListener('keydown', finish, true); }
    var guard = setTimeout(finish, end * 1000 + 2500); // if the browser stops drawing, still go in
    c.addEventListener('click', finish); addEventListener('keydown', finish, true);
    ready().then(function () {
      if (over) return; c.width = A.W; c.height = A.H; t0 = gentle ? Math.max(t0, performance.now() - 1000) : performance.now();
      if (!gentle) real.animate([{ opacity: 1 }, { opacity: 0 }], 120).onfinish = function () { if (!over) real.style.opacity = 0; }; // the canvas draws the logo from here
      (function step() { if (over) return; var t = (performance.now() - t0) / 1000; if (t >= end) return finish(); if (t >= cover) open(); (gentle ? soft : full)(x, t); requestAnimationFrame(step); })();
    }).catch(finish);
  }
  window.AWIntro = { play: play, busy: function () { return busy; }, warm: function () { ready().catch(function () {}); },
    still: function (t, gentle) { return ready().then(function () { return sheet(A.W, A.H, function (x) { (gentle ? soft : full)(x, t); }); }); } }; // one moment as a picture, for checking
})();
