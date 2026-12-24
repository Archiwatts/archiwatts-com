/* Picture viewers: Flat or Book, and a fast curved page turn with its own switch. Both choices are remembered. Book is only for real double-page documents (owner, 2026-12-24): a project gets it when #bkAr lists its page shapes (width / height x 100, same order as the project data). Drawing sets and single sheets are never listed, so they have no Book button and no fold. */
(function () {
  var FLAT_MS = 430, BOOK_MS = 500, LAG = .8, $ = function (i) { return document.getElementById(i); }, busy = null, want = 0;
  function saved(k, d) { try { var v = localStorage.getItem(k); return v === null ? d : v === '1'; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, v ? '1' : '0'); } catch (e) {} }
  var on = saved('aw-page-turn', !matchMedia('(prefers-reduced-motion: reduce)').matches), book = saved('aw-book', false);
  var css = document.createElement('style');
  css.textContent = '.pt-box{position:absolute;inset:0;z-index:4;overflow:hidden;pointer-events:none}.pt-box canvas,.bk-c{position:absolute;left:0;top:0;width:100%;height:100%;display:block}.pt-leaf{position:absolute;inset:0;overflow:hidden}.pt-in{position:absolute}' +
    '.bk-c{z-index:3;pointer-events:none;background:radial-gradient(ellipse at 50% 42%,#e6e4e8,#c9c6cd 78%)}.bk-on>img,.bk-on>video{opacity:0!important}' +
    '.dp-acts .pt-btn.pt-btn{display:inline-flex;align-items:center;gap:8px;width:auto}.pt-btn i{flex:none;width:26px;height:14px;border-radius:9px;background:#5d5964;position:relative}.pt-btn i::after{content:"";position:absolute;left:2px;top:2px;width:10px;height:10px;border-radius:50%;background:#fff;transition:transform .15s}.pt-btn[aria-checked=true] i{background:var(--aw-pink,#f0608c)}.pt-btn[aria-checked=true] i::after{transform:translateX(12px)}.pt-btn svg,.bk-seg svg{flex:none;width:17px;height:17px}.pt-btn[hidden],.bk-seg[hidden]{display:none!important}.pt-btn b,.bk-seg b{font:inherit}' +
    '.dp-acts .bk-seg.bk-seg{display:inline-flex;align-items:stretch;width:auto;height:36px;min-height:0;padding:2px;gap:2px;border:1.5px solid var(--aw-line,#4d4953);border-radius:4px}.bk-seg button{display:inline-flex;align-items:center;gap:6px;padding:0 9px;border:0;border-radius:3px;background:none;color:var(--aw-ink,#f2f0f4);font:700 12px Jost,system-ui,sans-serif;letter-spacing:.05em;text-transform:uppercase;cursor:pointer}.bk-seg button[aria-pressed=true]{background:var(--aw-ink,#f2f0f4);color:#1b1a1e}.bk-seg button:focus-visible{outline:2px solid var(--aw-pink-text,#f07a9c);outline-offset:1px}' +
    '@media(max-width:700px){.dp-acts .pt-btn.pt-btn{height:44px;min-height:44px;padding:0 9px;border:1px solid var(--aw-line,#4d4953);border-radius:10px;gap:6px}.dp-acts .bk-seg.bk-seg{height:44px;border-radius:10px;border-width:1px}.bk-seg button{border-radius:7px;min-width:38px;justify-content:center}.pt-btn b,.bk-seg b{display:none}.dp-view.dp-view .dp-bar.dp-bar.dp-bar{flex-wrap:wrap!important;height:auto!important}.dp-view.dp-view .dp-bar.dp-bar.dp-bar>:first-child{flex:1 0 100%!important;max-width:100%!important}.dp-fs .dp-fsbar.dp-fsbar{flex-wrap:wrap;justify-content:space-between;gap:6px 8px;padding:6px 8px}.dp-fs #fsSet{flex:1 0 100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}}';
  document.head.append(css);

  /* ---- buttons ---- */
  function paint() {
    document.querySelectorAll('.pt-btn').forEach(function (b) { b.setAttribute('aria-checked', String(on)); b.title = on ? 'Page turn is on. Switch it off for instant pages.' : 'Page turn is off. Pages change at once.'; });
    document.querySelectorAll('.bk-seg button').forEach(function (b, n) { b.setAttribute('aria-pressed', String((n % 2 === 1) === book)); });
  }
  function buttons(before, cls) {
    if (!before || before.parentNode.querySelector('.pt-btn')) return;
    var g = document.createElement('span'), b = document.createElement('button'); g.className = 'bk-seg'; g.hidden = true; g.setAttribute('role', 'group'); g.setAttribute('aria-label', 'Viewer style');
    g.innerHTML = '<button type="button" title="Flat pages" aria-label="Flat viewer"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 4h14v12H3z"/></svg><b>Flat</b></button><button type="button" title="Open book" aria-label="Book viewer"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M10 5C8 3.6 5 3.4 2 4v11c3-.6 6-.4 8 1 2-1.4 5-1.6 8-1V4c-3-.6-6-.4-8 1zM10 5v11"/></svg><b>Book</b></button>';
    [].forEach.call(g.children, function (x, n) { x.onclick = function () { book = n === 1; save('aw-book', book); stop(); paint(); views.forEach(function (v) { v.reset(); }); }; });
    b.type = 'button'; b.className = cls + ' pt-btn'; b.setAttribute('role', 'switch'); b.setAttribute('aria-label', 'Page turn animation');
    b.innerHTML = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 3h9l5 5v9H3z"/><path d="M12 3v5h5"/></svg><b>Page turn</b><i></i>';
    b.onclick = function () { on = !on; save('aw-page-turn', on); stop(); paint(); }; before.before(g, b); paint();
  }

  /* ---- the curved sheet: its outer edge leads and the spine side follows ---- */
  var ease = function (t) { return 1 - Math.pow(1 - Math.pow(t, 1.25), 1.75); }, clamp = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; }, sm = function (t) { return t * t * (3 - 2 * t); };
  function canvas(w, h) { var c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }
  function leaf(g, p, x0, y0, w, h, front, back, alpha, bare) { // p 0: flat on the right, p 1: flat on the left. All in canvas pixels
    var N = 72, f = 5.2 * w, x = 0, z = 0, P = [], zm = 0, i, ds = 1 / N;
    for (i = 0; i <= N; i++) { var s = i * ds, a = Math.PI * sm(clamp(p * (1 + LAG) - LAG * (1 - s))); if (i) { x += Math.cos(a) * ds * w; z += Math.sin(a) * ds * w; } var k = f / (f - z); P.push([x0 + x * k, k, a, s]); if (z > zm) zm = z; }
    var hi = -1e9, lo = 1e9; P.forEach(function (q) { hi = Math.max(hi, q[0]); lo = Math.min(lo, q[0]); });
    var d = .1 * w + .35 * zm, dk = Math.min(.34, zm / w * .8) * alpha, G; g.save(); // soft shadow the lifted sheet leaves on the pages below
    if (dk > .01) {
      if (hi < x0 + w) { g.beginPath(); g.rect(x0, y0, w, h); g.save(); g.clip(); G = g.createLinearGradient(hi, 0, hi + d, 0); G.addColorStop(0, 'rgba(20,16,24,' + dk + ')'); G.addColorStop(1, 'rgba(20,16,24,0)'); g.fillStyle = G; g.fillRect(hi - 2, y0, d + 2, h); g.restore(); }
      if (lo < x0 && !bare) { g.beginPath(); g.rect(x0 - w, y0, w, h); g.clip(); G = g.createLinearGradient(lo, 0, lo - d, 0); G.addColorStop(0, 'rgba(20,16,24,' + dk + ')'); G.addColorStop(1, 'rgba(20,16,24,0)'); g.fillStyle = G; g.fillRect(lo - d, y0, d + 2, h); }
    }
    g.restore(); g.globalAlpha = alpha; var cy = y0 + h / 2, tw = front.width, th = front.height;
    for (i = 0; i < N; i++) {
      var A = P[i], B = P[i + 1], fr = B[0] >= A[0], l = fr ? A : B, r = fr ? B : A, X = Math.round(l[0]), E = Math.round(r[0]), span = r[0] - l[0] || 1;
      for (; X < E; X++) {
        var u = clamp((X + .5 - l[0]) / span), S = l[3] + (r[3] - l[3]) * u, K = l[1] + (r[1] - l[1]) * u, an = l[2] + (r[2] - l[2]) * u, H = h * K, c = Math.abs(Math.cos(an)), dark = fr ? .5 * (1 - c) : .42 * (1 - c), T = Math.min(tw - 1, Math.floor((fr ? S : 1 - S) * tw));
        g.drawImage(fr ? front : back, T, 0, 1, th, X, cy - H / 2, 1, H);
        if (dark > .012) { g.fillStyle = 'rgba(24,18,28,' + dark.toFixed(3) + ')'; g.fillRect(X, cy - H / 2, 1, H); }
        var gl = Math.exp(-Math.pow((an - (fr ? .55 : 2.5)) / .28, 2)) * .2; if (gl > .02) { g.fillStyle = 'rgba(255,255,255,' + gl.toFixed(3) + ')'; g.fillRect(X, cy - H / 2, 1, H); } // light on the curve
      }
    }
    g.globalAlpha = 1;
  }
  function stop() { var b = busy; busy = null; if (b) { b.live = false; b.end(); } }
  function run(ms, draw, end) { // one turn at a time: a new one finishes the last at once
    var me = busy = { live: true, end: end }, t0 = 0;
    (function step(now) { if (!me.live) return; if (!t0) t0 = now; var t = window.__ptT != null ? window.__ptT : Math.min(1, (now - t0) / ms); draw(ease(t)); if (t >= 1) { if (busy === me) stop(); } else requestAnimationFrame(step); })(performance.now());
    return me;
  }

  /* ---- flat viewer ---- */
  function shown(img, host) { // where the picture really is inside the viewer
    var r = img.getBoundingClientRect(), o = host.getBoundingClientRect(), w = img.naturalWidth, h = img.naturalHeight, cover = getComputedStyle(img).objectFit === 'cover', k = Math[cover ? 'max' : 'min'](r.width / w, r.height / h);
    w *= k; h *= k; var x = r.left - o.left - host.clientLeft + (r.width - w) / 2, y = r.top - o.top - host.clientTop + (r.height - h) / 2, L = Math.max(0, x), T = Math.max(0, y);
    return { x: x, y: y, w: w, h: h, L: L, T: T, W: Math.min(host.clientWidth, x + w) - L, H: Math.min(host.clientHeight, y + h) - T };
  }
  function face(img, host) { // a still copy of what the viewer shows right now
    var c = getComputedStyle(host), l = document.createElement('div'), w = document.createElement('div'), m = img.cloneNode(false), full = img.id === 'fsImg';
    l.className = 'pt-leaf'; l.style.background = c.backgroundColor; l.style.backgroundImage = c.backgroundImage; m.removeAttribute('id'); m.alt = ''; m.decoding = 'sync'; w.className = 'pt-in';
    w.style.cssText = full ? 'inset:0' : 'left:' + img.offsetLeft + 'px;top:' + img.offsetTop + 'px;width:' + img.offsetWidth + 'px;height:' + img.offsetHeight + 'px'; w.append(m); l.append(w); return l;
  }
  function skin(img, q, D) { // front and back of a flat page
    var a = canvas(q.W * D, q.H * D), b = canvas(a.width, a.height), g = a.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, a.width, a.height); g.drawImage(img, (q.x - q.L) * D, (q.y - q.T) * D, q.w * D, q.h * D);
    g = b.getContext('2d'); g.fillStyle = '#efedf0'; g.fillRect(0, 0, b.width, b.height); g.globalAlpha = .16; g.translate(b.width, 0); g.scale(-1, 1); g.drawImage(a, 0, 0); return [a, b];
  }
  function flat(dir, img, host) {
    if (!on || !img.naturalWidth || host.querySelector('iframe')) return;
    var D = Math.min(2, devicePixelRatio || 1), was = img.getAttribute('src'), q = shown(img, host), sk = dir > 0 ? skin(img, q, D) : null, old = dir < 0 ? face(img, host) : null;
    setTimeout(function () {
      if (img.getAttribute('src') === was) return;
      var box = document.createElement('div'), c = canvas(host.clientWidth * D, host.clientHeight * D), g = c.getContext('2d'); box.className = 'pt-box'; if (old) box.append(old); box.append(c); host.append(box);
      var draw = function (p) { g.clearRect(0, 0, c.width, c.height); leaf(g, p, q.L * D, q.T * D, q.W * D, q.H * D, sk[0], sk[1], clamp((1 - p) / .3), true); };
      if (sk) draw(0); var me = busy = { live: true, end: function () { box.remove(); } }, late = setTimeout(function () { if (busy === me) stop(); }, 900); // a slow picture never holds the page back
      (img.decode ? img.decode() : Promise.resolve()).then(function () { requestAnimationFrame(function () {
        clearTimeout(late); if (!me.live) return; if (dir < 0) { q = shown(img, host); sk = skin(img, q, D); }
        busy = null; run(FLAT_MS, function (p) { draw(dir < 0 ? 1 - p : p); }, me.end); }); }, function () { clearTimeout(late); if (busy === me) stop(); });
    }, 0);
  }

  /* ---- book viewer ---- */
  var AR = $('bkAr') ? JSON.parse($('bkAr').textContent) : [], X = $('cwData') || $('dpData'), DATA = X ? JSON.parse(X.textContent) : [], pics = {};
  function pic(u) { return pics[u] || (pics[u] = new Promise(function (ok) { var i = new Image(); i.onload = function () { (i.decode ? i.decode() : Promise.resolve()).then(function () { ok(i); }, function () { ok(i); }); }; i.onerror = function () { delete pics[u]; ok(null); }; i.src = u; })); }
  function plan(n) { // one picture is one open spread; a narrow picture is a cover: the front lies on the right, the last on the left. 0 is not a page (an opening render): it stays flat
    var A = AR[n], s = A.filter(Boolean).sort(function (x, y) { return x - y; }); s = s[s.length >> 1];
    return { r: s / 200, S: A.map(function (r, i) { return !r || r > s * .75 ? { both: i } : i === A.length - 1 ? { L: i } : { R: i }; }) };
  }
  var views = [];
  function View(img, host, full) {
    var v = this, c = null, st = null, tok = 0, Z = 1, tx = 0, ty = 0, D = 1; v.img = img; v.host = host;
    var where = v.where = function () { var src = img.getAttribute('src'), r = $('dpRange'), i = +r.value - 1, k = full ? 'full' : 'pages', n = DATA.findIndex(function (d) { return d && d[k] && d[k][i] === src && +r.max === d.pages.length; }); return n < 0 || !AR[n] || !AR[n].length || AR[n].length !== DATA[n].pages.length ? null : { n: n, i: i, k: k }; };
    function geo(pl, s) { // size and place of the open book, in canvas pixels
      var W = c.width, H = c.height, m = Math.min(W, H) * .055 + 8 * D, w = Math.min((W - 2 * m) / 2, (H - 2 * m) * pl.r), h = w / pl.r, off = s.both != null ? 0 : s.L == null ? -w / 2 : w / 2; return { w: w, h: h, x: W / 2, y: (H - h) / 2, off: off };
    }
    function side(P, s, left, w, h) { // one page as a picture
      var i = s.both != null ? s.both : left ? s.L : s.R; if (i == null) return null; var a = canvas(w, h), g = a.getContext('2d'), p = P[i]; g.fillStyle = '#fdfcfb'; g.fillRect(0, 0, a.width, a.height);
      if (p) { var bw = s.both != null ? 2 * a.width : a.width, k = Math.min(bw / p.naturalWidth, a.height / p.naturalHeight), pw = p.naturalWidth * k, ph = p.naturalHeight * k; if (bw - pw < 3 * D) pw = bw; if (a.height - ph < 3 * D) ph = a.height; g.imageSmoothingQuality = 'high'; g.drawImage(p, (bw - pw) / 2 - (s.both != null && !left ? a.width : 0), (a.height - ph) / 2, pw, ph); }
      var G = g.createLinearGradient(left ? a.width : 0, 0, left ? a.width * .8 : a.width * .2, 0); [[0, .2], [.07, .1], [.3, .04], [1, 0]].forEach(function (q) { G.addColorStop(q[0], 'rgba(28,20,32,' + q[1] + ')'); }); g.fillStyle = G; g.fillRect(0, 0, a.width, a.height); // the page dips into the fold
      return a;
    }
    function base(g, o, L, R, done) { // the closed parts of the book: cover, page edges, both pages
      var x = o.x, y = o.y, w = o.w, h = o.h, e = 5 * D, lt = L ? Math.round((2 + 7 * done) * D) : 0, rt = R ? Math.round((2 + 7 * (1 - done)) * D) : 0, x1 = L ? x - w - lt : x, x2 = R ? x + w + rt : x;
      g.save(); g.shadowColor = 'rgba(30,22,36,.42)'; g.shadowBlur = 26 * D; g.shadowOffsetY = 11 * D; g.fillStyle = '#2b272f'; g.beginPath(); g.roundRect(x1 - e, y - e, x2 - x1 + 2 * e, h + 2 * e, 3 * D); g.fill(); g.restore(); // hard cover
      if (L && R) { g.fillStyle = '#17141a'; g.fillRect(x - 5 * D, y - e, 10 * D, h + 2 * e); }
      [[x - w - lt, lt, 1], [x + w, rt, 0]].forEach(function (q) { for (var i = 0; i < q[1]; i++) { var n = q[2] ? q[1] - i : i, sh = Math.floor(i / D) % 2 ? '#f4f1ee' : '#bdb7bf'; g.fillStyle = sh; g.fillRect(q[0] + i, y + n * .35, 1, h - n * .7); } }); // edges of the pages below
      if (L) g.drawImage(L, x - w, y, w, h); if (R) g.drawImage(R, x, y, w, h);
      if (L && R) { g.fillStyle = 'rgba(20,14,24,.22)'; g.fillRect(Math.round(x - D / 2), y, Math.max(1, D), h); }
    }
    function size() { D = Math.min(2, devicePixelRatio || 1); var W = Math.round(host.clientWidth * D), H = Math.round(host.clientHeight * D); if (c.width !== W || c.height !== H) { c.width = W; c.height = H; } }
    function put(paint) { var g = c.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height); g.setTransform(Z, 0, 0, Z, tx * D, ty * D); paint(g); }
    function still() { if (!st || !c) return; size(); var s = st.pl.S[st.k], o = geo(st.pl, s), q = st.pl.S.length, w = o.w * Z, h = o.h * Z; o.x += o.off; var L = side(st.P, s, true, w, h), R = side(st.P, s, false, w, h); put(function (g) { base(g, o, L, R, q > 1 ? st.k / (q - 1) : .5); }); }
    function off() { host.classList.remove('bk-on'); if (c) c.remove(); c = null; st = null; }
    v.live = function () { return !!st && host.classList.contains('bk-on'); };
    v.reset = function () { Z = 1; tx = ty = 0; off(); v.sync(); };
    v.sync = function () {
      offer(); var can = where(), at = can && AR[can.n][can.i] && book && host.clientWidth && !host.querySelector('iframe') && !(full && $('dpFs').hidden) ? can : null, dir = want; if (!at) { tok++; if (st || c) { stop(); off(); } return; }
      var d = DATA[at.n], pl = st && st.n === at.n ? st.pl : plan(at.n), k = at.i, s = pl.S[k], me = ++tok;
      if (st && st.pl === pl && st.k === k) return;
      var need = [s.both, s.L, s.R].filter(function (i) { return i != null; });
      Promise.all(need.map(function (i) { return pic(d[at.k][i]); })).then(function (got) {
        if (me !== tok || !book) return; stop(); var P = {}, was = st, now; need.forEach(function (i, n) { P[i] = got[n]; }); if (full) { Z = 1; tx = ty = 0; $('fsZ').textContent = 'Fit'; }
        if (!c) { c = canvas(1, 1); c.className = 'bk-c'; c.setAttribute('aria-hidden', 'true'); host.append(c); } host.classList.add('bk-on'); now = st = { n: at.n, k: k, pl: pl, P: P }; size();
        if (on && dir && was && was.pl === pl) turn(was, now); else still();
        [k + 1, k - 1].forEach(function (n) { var t = pl.S[n]; if (t) [t.both, t.L, t.R].forEach(function (i) { if (i != null) pic(d[at.k][i]); }); });
      });
    };
    function turn(a, b) {
      var fw = b.k > a.k, lo = fw ? a : b, hi = fw ? b : a, sl = a.pl.S[lo.k], sh = a.pl.S[hi.k], q = Math.max(1, a.pl.S.length - 1), o = geo(a.pl, sl), o2 = geo(a.pl, sh), w = o.w, h = o.h;
      var L = side(lo.P, sl, true, w, h), F = side(lo.P, sl, false, w, h), B = side(hi.P, sh, true, w, h), R = side(hi.P, sh, false, w, h), U = canvas(c.width, c.height), paper = function () { var t = canvas(w, h), g = t.getContext('2d'); g.fillStyle = '#f3f1f2'; g.fillRect(0, 0, t.width, t.height); return t; }; F = F || paper(); B = B || paper();
      var u = { x: o.x + o.off, y: o.y, w: w, h: h }; base(U.getContext('2d'), u, L, R, lo.k / q);
      run(BOOK_MS, function (p) { if (!fw) p = 1 - p; var dx = o.off + (o2.off - o.off) * sm(p); put(function (g) { g.drawImage(U, dx - o.off, 0); if (!L && p > .6) { var e = 5 * D; g.globalAlpha = sm((p - .6) / .4); g.fillStyle = '#2b272f'; g.fillRect(o.x + dx - w - e, o.y - e, w + e, h + 2 * e); g.globalAlpha = 1; } leaf(g, p, o.x + dx, o.y, w, h, F, B, 1, !L); }); }, still);
    }
    v.zoom = function (f, x, y) { var n = f ? Math.min(6, Math.max(1, Z * f)) : 1; if (x == null) { x = host.clientWidth / 2; y = host.clientHeight / 2; } tx = x - (x - tx) * n / Z; ty = y - (y - ty) * n / Z; Z = n; v.pan(0, 0); };
    v.pan = function (x, y) { var W = host.clientWidth, H = host.clientHeight; tx = Math.min(0, Math.max(W - W * Z, tx + x)); ty = Math.min(0, Math.max(H - H * Z, ty + y)); $('fsZ').textContent = Z <= 1.001 ? 'Fit' : Math.round(Z * 100) + '%'; stop(); if (!v.q) v.q = requestAnimationFrame(function () { v.q = 0; still(); }); };
    v.z = function () { return Z; };
    new MutationObserver(function () { v.sync(); }).observe(img, { attributes: true, attributeFilter: ['src'] }); new MutationObserver(function (m) { if (m.some(function (e) { return [].some.call(e.addedNodes, isFrame) || [].some.call(e.removedNodes, isFrame); })) v.reset(); }).observe(host, { childList: true, subtree: true });
    new ResizeObserver(function () { if (c) { stop(); still(); } else v.sync(); }).observe(host); v.sync();
  }
  function offer() { var v = front(), can = !!(v && v.where()); document.querySelectorAll('.bk-seg').forEach(function (g) { if (g.hidden === can) g.hidden = !can; }); } // no Book button unless this document is a real book
  function isFrame(n) { return n.nodeType === 1 && (n.tagName === 'IFRAME' || !!n.querySelector('iframe')); }
  function add() {
    buttons($('dpFsBtn'), 'dp-fsbtn'); buttons($('fsRailBtn') || $('fsClose'), 'dp-wbtn');
    views = views.filter(function (v) { return v.img.isConnected; });
    [['dpImg', 0], ['fsImg', 1]].forEach(function (q) { var i = $(q[0]), h = i && (q[1] ? $('fsStage') : i.closest('.dp-sheet')); if (h && $('dpRange') && !views.some(function (v) { return v.img === i; })) views.push(new View(i, h, !!q[1])); });
    offer();
  }
  add(); new MutationObserver(add).observe(document.body, { childList: true, subtree: true });
  function front() { var fs = $('dpFs'), full = !!fs && !fs.hidden, i = $(full ? 'fsImg' : 'dpImg'); return views.find(function (v) { return v.img === i; }); }

  /* ---- next, previous, keys ---- */
  function turn(dir) {
    var v = front(); if (!v) return; want = dir; setTimeout(function () { want = 0; }, 0);
    if (!v.live()) { stop(); flat(dir, v.img, v.host); } // the book turns by itself when the picture changes
  }
  addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('#dpNext,#dpPrev,#dpFirst,#dpLast,#fsNext,#fsPrev,#fsRail button,#fsIn,#fsOut,#fsFit'), v = front(); if (!t || !v) return;
    if (/^fs(In|Out|Fit)$/.test(t.id)) { if (v.live()) { e.stopImmediatePropagation(); v.zoom(t.id === 'fsIn' ? 1.4 : t.id === 'fsOut' ? 1 / 1.4 : 0); } return; }
    if (t.closest('#fsRail')) { if (want) return; var L = [].slice.call($('fsRail').querySelectorAll('button')); return void turn(L.indexOf(t) < L.findIndex(function (b) { return b.classList.contains('on'); }) ? -1 : 1); }
    turn(/Prev|First/.test(t.id) ? -1 : 1);
  }, true);
  addEventListener('keydown', function (e) {
    var d = { ArrowRight: 1, End: 1, ArrowLeft: -1, Home: -1 }[e.key], fs = $('dpFs'), full = fs && !fs.hidden, el = $('dpView'), v = front(); if (e.target.tagName === 'INPUT' || !v || !(full || (el && el.contains(e.target)))) return;
    if (full && v.live() && /^[+=\-0]$/.test(e.key)) { e.stopImmediatePropagation(); return v.zoom(e.key === '0' ? 0 : e.key === '-' ? 1 / 1.4 : 1.4); }
    if (!d) return; if (e.repeat) return stop(); // key held down: no animation, full speed
    turn(d);
  }, true);

  /* ---- zoom and drag the open book in full screen ---- */
  var F = new Map(), gap = 0; function inBook(e) { var v = front(); return v && v.host.id === 'fsStage' && v.live() && v.host.contains(e.target) ? v : null; }
  function at(v, x, y) { var r = v.host.getBoundingClientRect(); return [x - r.left, y - r.top]; }
  addEventListener('wheel', function (e) { var v = inBook(e); if (!v) return; e.preventDefault(); e.stopImmediatePropagation(); var p = at(v, e.clientX, e.clientY); v.zoom(e.deltaY < 0 ? 1.18 : 1 / 1.18, p[0], p[1]); }, { capture: true, passive: false });
  addEventListener('dblclick', function (e) { var v = inBook(e); if (!v) return; e.stopImmediatePropagation(); var p = at(v, e.clientX, e.clientY); v.zoom(v.z() > 1.01 ? 0 : 2.5, p[0], p[1]); }, true);
  addEventListener('pointerdown', function (e) { if (inBook(e)) F.set(e.pointerId, [e.clientX, e.clientY]); gap = 0; }, true);
  addEventListener('pointermove', function (e) {
    var v = F.has(e.pointerId) && inBook(e); if (!v) return; e.stopImmediatePropagation(); var o = F.get(e.pointerId); F.set(e.pointerId, [e.clientX, e.clientY]);
    if (F.size === 2) { var a = Array.from(F.values()), d = Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]), p = at(v, (a[0][0] + a[1][0]) / 2, (a[0][1] + a[1][1]) / 2); if (gap) v.zoom(d / gap, p[0], p[1]); gap = d; } else if (v.z() > 1.01) v.pan(e.clientX - o[0], e.clientY - o[1]);
  }, true);
  ['pointerup', 'pointercancel'].forEach(function (n) { addEventListener(n, function (e) { F.delete(e.pointerId); gap = 0; }, true); });
})();
