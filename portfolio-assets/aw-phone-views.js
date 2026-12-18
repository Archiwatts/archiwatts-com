/* Phones and touch screens: one full-screen picture viewer for the image pop-ups, the Drawings panel on 3D pages, the
   Phalanstery views gallery and the Artist Book. It fills the screen, swipes between pictures, pinches and double-taps to
   zoom, and drags to look around. Computers keep each page's own viewer. */
(function () {
  var PHONE = matchMedia('(max-width:820px), (pointer:coarse)');
  function phone() { return PHONE.matches; }

  var box, img, cnt, cap, list = [], at = 0, s = 1, tx = 0, ty = 0;
  function build() {
    if (box) return;
    box = document.createElement('div'); box.id = 'awz'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Picture viewer');
    box.innerHTML = '<div class="awz-bar"><span class="awz-n"></span><span class="awz-cap"></span><button type="button" class="awz-x" aria-label="Close">×</button></div>' +
      '<div class="awz-stage"><img alt=""></div>' +
      '<div class="awz-foot"><button type="button" class="awz-p" aria-label="Previous">‹</button><span class="awz-hint">Swipe · pinch to zoom</span><button type="button" class="awz-nx" aria-label="Next">›</button></div>';
    document.body.appendChild(box);
    img = box.querySelector('img'); cnt = box.querySelector('.awz-n'); cap = box.querySelector('.awz-cap');
    box.querySelector('.awz-x').onclick = close;
    box.querySelector('.awz-p').onclick = function () { go(at - 1); };
    box.querySelector('.awz-nx').onclick = function () { go(at + 1); };
    addEventListener('keydown', function (e) {
      if (!box.classList.contains('open')) return;
      if (e.key === 'Escape') { e.stopPropagation(); close(); } else if (e.key === 'ArrowRight') go(at + 1); else if (e.key === 'ArrowLeft') go(at - 1);
    }, true);
    gestures(box.querySelector('.awz-stage'));
  }
  function apply() { img.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + s + ')'; box.classList.toggle('zoomed', s > 1.01); }
  function reset() { s = 1; tx = 0; ty = 0; apply(); }
  function go(i) {
    if (!list.length) return;
    at = (i + list.length) % list.length; var it = list[at];
    reset(); img.src = it.src; img.alt = it.t || '';
    cnt.textContent = list.length > 1 ? (at + 1) + ' / ' + list.length : '';
    cap.textContent = it.t || '';
    box.querySelector('.awz-foot').style.display = list.length > 1 ? '' : 'none';
    var n = list[(at + 1) % list.length]; if (n && list.length > 1) { var pre = new Image(); pre.src = n.src; }
  }
  function open(items, i) {
    build(); list = items.filter(function (x) { return x && x.src; }); if (!list.length) return;
    box.classList.add('open'); document.documentElement.classList.add('awz-lock'); go(i || 0);
    var h = box.querySelector('.awz-hint'); h.style.opacity = '1'; setTimeout(function () { h.style.opacity = '0'; }, 2500);
  }
  function close() { box.classList.remove('open'); document.documentElement.classList.remove('awz-lock'); img.removeAttribute('src'); }
  window.AWZoom = { open: open, close: close };

  function gestures(stage) {
    var pts = {}, startDist = 0, startS = 1, startMid = null, startT = null, down = null, lastTap = 0;
    function n() { return Object.keys(pts).length; }
    function two() { var k = Object.keys(pts); return [pts[k[0]], pts[k[1]]]; }
    stage.addEventListener('pointerdown', function (e) {
      stage.setPointerCapture && stage.setPointerCapture(e.pointerId);
      pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      if (n() === 1) down = { x: e.clientX, y: e.clientY, tx: tx, ty: ty, t: Date.now(), multi: false };
      if (n() === 2) { var p = two(); startDist = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) || 1; startS = s; startMid = { x: (p[0].x + p[1].x) / 2, y: (p[0].y + p[1].y) / 2 }; startT = { x: tx, y: ty }; if (down) down.multi = true; }
    });
    stage.addEventListener('pointermove', function (e) {
      if (!pts[e.pointerId]) return; pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      if (n() === 2) {
        var p = two(), d = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y), mid = { x: (p[0].x + p[1].x) / 2, y: (p[0].y + p[1].y) / 2 };
        s = Math.min(6, Math.max(1, startS * d / startDist));
        tx = startT.x + (mid.x - startMid.x); ty = startT.y + (mid.y - startMid.y); if (s <= 1.01) { tx = 0; ty = 0; }
        apply();
      } else if (n() === 1 && down && s > 1.01) { tx = down.tx + (e.clientX - down.x); ty = down.ty + (e.clientY - down.y); apply(); }
    });
    function up(e) {
      if (!pts[e.pointerId]) return; delete pts[e.pointerId];
      if (n() > 0) { var k = Object.keys(pts)[0]; down = { x: pts[k].x, y: pts[k].y, tx: tx, ty: ty, t: Date.now(), multi: true }; return; }
      if (!down) return;
      var dx = e.clientX - down.x, dy = e.clientY - down.y, dt = Date.now() - down.t;
      if (!down.multi && s <= 1.01 && dt < 800) {
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) go(at + (dx < 0 ? 1 : -1));
        else if (dy > 110 && Math.abs(dy) > Math.abs(dx) * 1.4) close();
      }
      if (!down.multi && Math.abs(dx) < 10 && Math.abs(dy) < 10 && dt < 300) {
        var now = Date.now();
        if (now - lastTap < 320) { if (s > 1.01) reset(); else { var r = stage.getBoundingClientRect(); s = 2.5; tx = (r.width / 2 - (e.clientX - r.left)) * 1.5; ty = (r.height / 2 - (e.clientY - r.top)) * 1.5; apply(); } lastTap = 0; }
        else lastTap = now;
      }
      down = null;
    }
    stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
  }

  function srcOf(el) { return el.getAttribute('src') || el.currentSrc || el.src; }
  /* Phones: take the tap before each page's own viewer does. */
  document.addEventListener('click', function (e) {
    if (!phone() || !e.target.closest) return;
    var t = e.target, hit, items, i;
    /* image pop-ups on project, additions, quote and walkthrough pages */
    if ((hit = t.closest('.image-open')) && hit.querySelector('img')) {
      var all = [].slice.call(document.querySelectorAll('.image-open')).filter(function (b) { return b.querySelector('img'); });
      items = all.map(function (b) { var m = b.querySelector('img'); return { src: srcOf(m), t: m.alt }; });
      i = all.indexOf(hit);
    }
    /* the Drawings panel on 3D model pages */
    else if ((hit = t.closest('#dw .grid figure'))) {
      var figs = [].slice.call(document.querySelectorAll('#dw .grid figure'));
      items = figs.map(function (f) { var m = f.querySelector('img'), c = f.querySelector('figcaption'); return { src: srcOf(m), t: c ? c.textContent : m.alt }; });
      i = figs.indexOf(hit);
    }
    /* Artist Book pages */
    else if ((hit = t.closest('.paper-book .book-leaf, .paper-book .book-sheet')) && !t.closest('#book-page-dialog') && !t.closest('button')) {
      var book = hit.closest('.paper-book'), pages = [];
      try { pages = JSON.parse(book.dataset.pages || '[]'); } catch (x) {}
      items = pages.map(function (p, k) { return typeof p === 'string' ? { src: p, t: 'Page ' + (k + 1) } : { src: p.src || p.image || p.url, t: p.alt || p.t || ('Page ' + (k + 1)) }; });
      var shown = hit.querySelector('img') || (t.tagName === 'IMG' ? t : null), want = shown ? srcOf(shown) : '';
      i = 0; items.forEach(function (it, k) { if (want && it.src && (want === it.src || want.split('/').pop() === String(it.src).split('/').pop())) i = k; });
    }
    /* the Phalanstery views gallery: tap the open view to zoom it */
    else if ((hit = t.closest('#gallery-image'))) {
      items = [{ src: srcOf(hit), t: (document.getElementById('gallery-caption') || {}).textContent || '' }]; i = 0;
    }
    if (!items || !items.length) return;
    e.preventDefault(); e.stopImmediatePropagation(); open(items, Math.max(0, i));
  }, true);

  /* Phalanstery views gallery: swipe the open view to step through */
  document.addEventListener('DOMContentLoaded', function () {
    var st = document.querySelector('#gallery-dialog .image-stage'); if (!st) return; var x0 = null, y0 = 0, t0 = 0;
    st.addEventListener('touchstart', function (e) { if (e.touches.length === 1) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; t0 = Date.now(); } else x0 = null; }, { passive: true });
    st.addEventListener('touchend', function (e) {
      if (x0 === null) return; var c = e.changedTouches[0], dx = c.clientX - x0, dy = c.clientY - y0; x0 = null;
      if (Date.now() - t0 < 800 && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) { var b = document.getElementById(dx < 0 ? 'next-view' : 'previous-view'); if (b) b.click(); }
    }, { passive: true });
  });

  /* Artist Book: short button labels on phones so the controls fit one row */
  function shorten() {
    if (!phone()) return;
    document.querySelectorAll('.paper-book .book-controls button').forEach(function (b) {
      if (b.dataset.awShort) return;
      var m = { first: '⇤', prev: '‹', next: '›', last: '⇥', expand: '⤢' }, k = Object.keys(m).filter(function (k) { return b.hasAttribute('data-' + k); })[0];
      if (!k) return; b.dataset.awShort = '1'; if (!b.getAttribute('aria-label')) b.setAttribute('aria-label', b.textContent.trim()); b.title = b.getAttribute('aria-label'); b.textContent = m[k];
    });
  }
  function boot() { if (!document.querySelector('[data-paper-book], .paper-book')) return; shorten(); new MutationObserver(shorten).observe(document.body, { childList: true, subtree: true }); }
  if (document.body) boot(); else document.addEventListener('DOMContentLoaded', boot);
})();
