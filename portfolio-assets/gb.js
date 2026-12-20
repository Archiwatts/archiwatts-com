/* Guestbook (I-002) and Photography (I-003). The guestbook reads and writes through the database
   named in gb-config.js; until that file has its settings, the desk says it opens soon. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var phone = window.matchMedia('(max-width:700px)');
  function press(group, btn) { $$('button', group).forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); }); }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* ---------- Guestbook desk ---------- */
  var desk = $('#gb-desk');
  if (desk) {
    var cfg = window.AW_GUESTBOOK || {}, base = (cfg.url || '').replace(/\/+$/, ''), key = cfg.key || '';
    var live = /^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(base) && key.length > 20;
    var FR = ['white', 'cream', 'charcoal', 'kraft'], FI = ['instant', 'warm', 'bw', 'cyanotype', 'clean'];
    var BG = { obsidian: ['#26242a', '#f2f0f4'], rose: ['#f6d3dd', '#1c1b1e'], blueprint: ['#1f4e79', '#f2f0f4'] };
    var cards = [], z = 10;
    function hdr(json) { var h = { apikey: key }; if (/^eyJ/.test(key)) h.Authorization = 'Bearer ' + key; if (json) h['Content-Type'] = 'application/json'; return h; }
    function pub(path) { return base + '/storage/v1/object/public/guestbook/' + path.split('/').map(encodeURIComponent).join('/'); }
    function empty(msg) { desk.innerHTML = '<p class="gb-empty">' + esc(msg) + '</p>'; }
    function render(rows) {
      if (!rows.length) { empty('No prints yet. Be the first to pin one.'); return; }
      desk.innerHTML = rows.map(function (r, i) {
        var no = 'G-' + String(rows.length - i).padStart(3, '0'), fr = FR.indexOf(r.frame) < 0 ? 'white' : r.frame;
        var date = new Date(r.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).replace(',', '').toUpperCase();
        var inner;
        if (r.kind === 'card') { var c = BG[r.card] || BG.obsidian; inner = '<div class="card" style="background:' + c[0] + ';color:' + c[1] + '"><b>' + esc(r.place || 'Greeting card') + '</b>' + esc(r.message) + '</div>'; }
        else inner = '<div class="ph ' + (r.kind === 'photo' && FI.indexOf(r.film) >= 0 ? r.film : 'clean') + '"><img src="' + esc(pub(r.image_path || '')) + '" alt="' + esc(r.caption || 'Guestbook print') + '" loading="lazy"></div>';
        return '<article class="pc ' + fr + '" data-type="' + esc(r.kind) + '" data-no="' + no + '" data-who="' + esc(r.name) + '" data-from="' + esc(r.place || '') + '" data-date="' + date + '" data-back="' + esc(r.note || '') + '" tabindex="0" aria-label="' + esc(r.name) + ', ' + esc(r.caption || '') + '">'
          + (r.kind !== 'card' ? '<span class="tape"></span>' : '') + inner + '<span class="cap">' + esc(r.caption || '') + '</span><span class="who">' + no + ' · ' + esc(r.name) + (r.place ? ' · ' + esc(r.place) : '') + '</span></article>';
      }).join('') + '<span class="gb-stamp">Drag prints around the desk</span>';
      cards = $$('.pc', desk); cards.forEach(wire); scatter();
    }
    function scatter() {
      var w = desk.clientWidth, cols = Math.max(2, Math.floor(w / 250)), rows = Math.ceil(cards.length / cols);
      if (!phone.matches) desk.style.minHeight = Math.max(620, 60 + rows * 320) + 'px';
      var h = desk.clientHeight;
      cards.forEach(function (c, i) {
        var col = i % cols, row = Math.floor(i / cols);
        var x = 30 + col * ((w - 260) / Math.max(1, cols - 1)) + (Math.random() * 40 - 20);
        var y = 40 + row * 320 + (Math.random() * 50 - 10);
        c.style.left = Math.max(10, Math.min(w - 230, x)) + 'px';
        c.style.top = Math.max(16, Math.min(h - 300, y)) + 'px';
        c.style.transform = 'rotate(' + (Math.random() * 14 - 7).toFixed(1) + 'deg)';
        c.style.zIndex = ++z;
      });
    }
    $('#gb-shuffle').addEventListener('click', scatter);
    $$('.gb-seg.view button').forEach(function (b) {
      b.addEventListener('click', function () { press(b.parentNode, b); desk.classList.toggle('grid', b.dataset.v === 'grid'); if (b.dataset.v === 'pile') scatter(); });
    });
    $$('#gb-chips button').forEach(function (b) {
      b.addEventListener('click', function () {
        press(b.parentNode, b);
        cards.forEach(function (c) { c.classList.toggle('hide', b.dataset.f !== 'all' && c.dataset.type !== b.dataset.f); });
      });
    });
    /* drag on a computer; a tap or Enter opens the print */
    function wire(c) {
      var sx, sy, ox, oy, moved, id = null;
      c.addEventListener('pointerdown', function (e) {
        if (phone.matches || desk.classList.contains('grid') || e.button) return;
        id = e.pointerId; c.setPointerCapture(id); moved = false;
        sx = e.clientX; sy = e.clientY; ox = c.offsetLeft; oy = c.offsetTop; c.style.zIndex = ++z;
      });
      c.addEventListener('pointermove', function (e) {
        if (e.pointerId !== id) return;
        var dx = e.clientX - sx, dy = e.clientY - sy;
        if (Math.abs(dx) + Math.abs(dy) > 5) moved = true;
        if (moved) { c.style.left = ox + dx + 'px'; c.style.top = oy + dy + 'px'; }
      });
      c.addEventListener('pointerup', function () { id = null; });
      c.addEventListener('click', function () { if (moved) { moved = false; return; } inspect(c); });
      c.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); inspect(c); } });
    }
    var insp = $('#gb-insp');
    function inspect(c) {
      var copy = c.cloneNode(true); copy.removeAttribute('style'); copy.classList.remove('hide');
      var slot = $('.gb-front', insp); slot.innerHTML = ''; slot.appendChild(copy);
      $('.gb-back p', insp).textContent = c.dataset.back;
      $('.gb-back .meta', insp).textContent = [c.dataset.who, c.dataset.from, c.dataset.date].filter(Boolean).join(' · ');
      $('h2', insp).textContent = c.dataset.no + ' · ' + c.dataset.who;
      insp.showModal();
    }
    $$('.gb-x').forEach(function (x) { x.addEventListener('click', function () { x.closest('dialog').close(); }); });

    var pre = $$('.pc', desk);
    if (!live && pre.length) { cards = pre; cards.forEach(wire); scatter(); }
    else if (!live) empty('The guestbook opens soon.');
    else {
      fetch(base + '/rest/v1/prints?select=kind,frame,film,card,caption,message,name,place,note,image_path,created_at&approved=eq.true&order=created_at.desc&limit=80', { headers: hdr() })
        .then(function (r) { if (!r.ok) throw r; return r.json(); }).then(render)
        .catch(function () { empty('The prints could not load right now. Please try again later.'); });
    }

    /* ---------- Make your polaroid ---------- */
    var st = $('#gb-studio'), prev = $('#gb-prev'), mode = 'photo', film = 'instant', frame = 'white', card = 'obsidian', photo = null;
    $('#gb-make').addEventListener('click', function () { st.showModal(); });
    if (!live) { $('#gb-post').disabled = true; $('#gb-done').hidden = false; $('#gb-done').textContent = 'The guestbook opens soon, so prints can\'t be sent yet.'; }
    $$('#gb-modes button').forEach(function (b) {
      b.addEventListener('click', function () {
        press(b.parentNode, b); mode = b.dataset.m;
        $$('[data-pane]', st).forEach(function (p) { p.hidden = p.dataset.pane !== mode; });
      });
    });
    $$('#gb-films button').forEach(function (b) {
      b.addEventListener('click', function () { press(b.parentNode, b); film = b.dataset.f; $('.ph', prev).className = 'ph ' + film; });
    });
    $$('#gb-frames button').forEach(function (b) {
      b.addEventListener('click', function () { press(b.parentNode, b); frame = b.dataset.fr; prev.className = 'pc ' + frame; });
    });
    /* the photo is redrawn on a canvas, which drops its location and camera data, and shrunk to 1200px */
    $('#gb-file').addEventListener('change', function (e) {
      var f = e.target.files[0]; photo = null; if (!f) return;
      var img = new Image(), u = URL.createObjectURL(f);
      img.onload = function () {
        var s = Math.min(1, 1200 / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement('canvas');
        c.width = Math.round(img.naturalWidth * s); c.height = Math.round(img.naturalHeight * s);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(u);
        c.toBlob(function (b) { photo = b; $('.ph', prev).innerHTML = '<img alt="Your photo" src="' + URL.createObjectURL(b) + '">'; }, 'image/jpeg', 0.85);
      };
      img.onerror = function () { say('That file could not be read. Try a JPG or PNG photo.', true); };
      img.src = u;
    });
    $('#gb-cap').addEventListener('input', function (e) { $('.cap', prev).textContent = e.target.value || 'Your caption'; });
    /* doodle studio: brush, eraser, shapes, colours, size and opacity sliders, undo and redo */
    var cv = $('#gb-pad'), cx = cv.getContext('2d'), PAPER = '#fcfbf7', ink = '#1c1b1e', size = 6, alpha = 1, tool = 'brush', shape = 'line', fill = false, drawing = false, strokes = [], undone = [];
    function clearPad() { cx.globalAlpha = 1; cx.fillStyle = PAPER; cx.fillRect(0, 0, cv.width, cv.height); }
    function draw(s) {
      cx.save(); cx.globalAlpha = s.a; cx.strokeStyle = cx.fillStyle = s.c; cx.lineWidth = s.w; cx.lineCap = cx.lineJoin = 'round'; cx.beginPath();
      var a = s.p[0], b = s.p[s.p.length - 1], x = Math.min(a[0], b[0]), y = Math.min(a[1], b[1]), w = Math.abs(b[0] - a[0]), h = Math.abs(b[1] - a[1]);
      if (s.k === 'line' || s.k === 'arrow') {
        cx.moveTo(a[0], a[1]); cx.lineTo(b[0], b[1]);
        if (s.k === 'arrow') { var ang = Math.atan2(b[1] - a[1], b[0] - a[0]), L = Math.max(14, s.w * 3); cx.moveTo(b[0], b[1]); cx.lineTo(b[0] - L * Math.cos(ang - 0.5), b[1] - L * Math.sin(ang - 0.5)); cx.moveTo(b[0], b[1]); cx.lineTo(b[0] - L * Math.cos(ang + 0.5), b[1] - L * Math.sin(ang + 0.5)); }
        cx.stroke();
      } else if (s.k === 'box' || s.k === 'circle' || s.k === 'tri' || s.k === 'star') {
        if (s.k === 'box') cx.rect(x, y, w, h);
        else if (s.k === 'circle') cx.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2);
        else if (s.k === 'tri') { cx.moveTo(x + w / 2, y); cx.lineTo(x + w, y + h); cx.lineTo(x, y + h); cx.closePath(); }
        else { for (var i = 0; i < 10; i++) { var r = i % 2 ? 0.42 : 1, t = -Math.PI / 2 + i * Math.PI / 5; cx.lineTo(x + w / 2 + Math.cos(t) * w / 2 * r, y + h / 2 + Math.sin(t) * h / 2 * r); } cx.closePath(); }
        if (s.f) cx.fill(); else cx.stroke();
      } else {
        s.p.forEach(function (p, i) { if (i) cx.lineTo(p[0], p[1]); else cx.moveTo(p[0], p[1]); }); if (s.p.length === 1) cx.lineTo(a[0] + 0.1, a[1]); cx.stroke();
      }
      cx.restore();
    }
    function redraw() { clearPad(); strokes.forEach(draw); $('#gb-undo').disabled = !strokes.length; $('#gb-redo').disabled = !undone.length; }
    function pt(e) { var r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height]; }
    cv.addEventListener('pointerdown', function (e) {
      drawing = true; cv.setPointerCapture(e.pointerId); undone = []; closePops();
      var p = pt(e), er = tool === 'eraser';
      strokes.push({ k: tool === 'shape' ? shape : 'pen', c: er ? PAPER : ink, w: er ? size * 2 : size, a: er ? 1 : alpha, f: tool === 'shape' && fill, p: tool === 'shape' ? [p, p] : [p] });
      redraw();
    });
    cv.addEventListener('pointermove', function (e) { if (!drawing) return; var s = strokes[strokes.length - 1]; if (s.k === 'pen') s.p.push(pt(e)); else s.p[1] = pt(e); redraw(); });
    function stop() { drawing = false; }
    cv.addEventListener('pointerup', stop); cv.addEventListener('pointercancel', stop);
    $('#gb-undo').addEventListener('click', function () { if (strokes.length) undone.push(strokes.pop()); redraw(); });
    $('#gb-redo').addEventListener('click', function () { if (undone.length) strokes.push(undone.pop()); redraw(); });
    $('#gb-clear').addEventListener('click', function () { if (strokes.length && !confirm('Clear the whole drawing?')) return; strokes = []; undone = []; redraw(); });
    /* top bar: tools and pop-up panels */
    var dz = $('#gb-dz');
    function closePops(except) { $$('.dz-pop', dz).forEach(function (p) { if (p !== except) p.hidden = true; }); }
    function setTool(t) { tool = t; $$('.dz-tool[data-tool]', dz).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.tool === t ? 'true' : 'false'); }); }
    $$('.dz-tool', dz).forEach(function (b) {
      b.addEventListener('click', function () {
        var pop = b.dataset.pop ? $('#' + b.dataset.pop) : null, wasOpen = pop && !pop.hidden;
        if (b.dataset.tool) setTool(b.dataset.tool);
        closePops(pop); if (pop) pop.hidden = wasOpen;
      });
    });
    $$('#gb-shapes button[data-k]').forEach(function (b) { b.addEventListener('click', function () { press(b.parentNode, b); shape = b.dataset.k; setTool('shape'); $('#gb-shapetool').innerHTML = b.innerHTML; $('#gb-shapes').hidden = true; }); });
    $('#gb-fill').addEventListener('click', function () { fill = !fill; this.setAttribute('aria-pressed', fill ? 'true' : 'false'); });
    var well = $('#gb-well'), pick = $('#gb-pick');
    function useInk(c, btn) { ink = c; well.style.background = c; $$('#gb-inks button').forEach(function (x) { x.setAttribute('aria-pressed', x === btn ? 'true' : 'false'); }); if (tool === 'eraser') setTool('brush'); side(); }
    $$('#gb-inks button').forEach(function (b) { b.addEventListener('click', function () { useInk(b.dataset.c, b); }); });
    pick.addEventListener('input', function () { pick.parentNode.style.background = pick.value; useInk(pick.value, null); });
    document.addEventListener('pointerdown', function (e) { if (!e.target.closest('.dz-pop,.dz-tool')) closePops(); });
    /* side bar: size and opacity */
    function side() { var d = Math.max(3, Math.min(22, Math.round(size * 0.55))); $('#gb-dot').style.cssText = 'width:' + d + 'px;height:' + d + 'px;background:' + ink + ';opacity:' + alpha; $('#gb-sizeval').textContent = size; $('#gb-alphaval').textContent = Math.round(alpha * 100) + '%'; }
    $('#gb-size').addEventListener('input', function (e) { size = +e.target.value; side(); });
    $('#gb-alpha').addEventListener('input', function (e) { alpha = e.target.value / 100; side(); });
    side(); redraw();
    /* card themes */
    $$('#gb-themes button').forEach(function (b) {
      b.addEventListener('click', function () { press(b.parentNode, b); card = b.dataset.t; var t = $('#gb-cardprev'); t.style.background = b.dataset.bg; t.style.color = b.dataset.fg; });
    });
    $('#gb-msg').addEventListener('input', function (e) { $('#gb-cardprev span').textContent = e.target.value || 'Your message'; });

    function say(t, bad) { var d = $('#gb-done'); d.hidden = false; d.textContent = t; d.classList.toggle('gb-err', !!bad); }
    function uid() { return (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2)); }
    function upload(blob) {
      var path = 'prints/' + uid() + '.jpg';
      return fetch(base + '/storage/v1/object/guestbook/' + path, { method: 'POST', headers: Object.assign(hdr(), { 'Content-Type': 'image/jpeg', 'x-upsert': 'false' }), body: blob })
        .then(function (r) { if (!r.ok) throw r; return path; });
    }
    function padBlob() { return new Promise(function (ok) { cv.toBlob(ok, 'image/jpeg', 0.9); }); }
    $('#gb-post').addEventListener('click', function () {
      if (!live) return;
      var btn = this, name = $('#gb-name').value.trim(), place = $('#gb-from').value.trim(), note = $('#gb-note').value.trim(), cap = $('#gb-cap').value.trim(), msg = $('#gb-msg').value.trim();
      if ($('#gb-hp').value) return;
      if (!name) { say('Please add your first name.', true); $('#gb-name').focus(); return; }
      if (mode === 'photo' && !photo) { say('Please choose a photo first.', true); return; }
      if (mode === 'doodle' && !strokes.length) { say('Please draw something on the pad first.', true); return; }
      if (mode === 'card' && !msg) { say('Please write a message for the card.', true); $('#gb-msg').focus(); return; }
      btn.disabled = true; say('Sending your print…');
      var img = mode === 'photo' ? upload(photo) : mode === 'doodle' ? padBlob().then(upload) : Promise.resolve(null);
      img.then(function (path) {
        var row = { kind: mode, frame: frame, film: mode === 'photo' ? film : 'clean', card: mode === 'card' ? card : null, caption: cap || null, message: mode === 'card' ? msg : null, name: name, place: place || null, note: note || null, image_path: path };
        return fetch(base + '/rest/v1/prints', { method: 'POST', headers: Object.assign(hdr(true), { Prefer: 'return=minimal' }), body: JSON.stringify(row) });
      }).then(function (r) {
        if (!r.ok) throw r;
        say('Thank you! Your print goes up once I\'ve read it.');
        $$('.gb-form input, .gb-form textarea', st).forEach(function (i) { if (i.type !== 'button') i.value = ''; });
        photo = null; strokes = []; undone = []; redraw();
        setTimeout(function () { btn.disabled = false; st.close(); $('#gb-done').hidden = true; }, 3000);
      }).catch(function () { btn.disabled = false; say('Your print could not be sent. Please try again in a moment.', true); });
    });
  }

  /* ---------- Photography gallery: highlight photo, year and place filters, running strip ---------- */
  var stage = $('#ph-stage');
  if (stage) {
    var all = $$('.ph-th'), vis = all.slice(), cur = 0, lb = $('#ph-lb'), strip = $('#ph-strip2'), pick = { year: 'all', place: 'all' };
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function set(i) {
      if (!vis.length) return;
      cur = (i + vis.length) % vis.length; var t = vis[cur], img = $('img', stage), bg = $('.ph-bg', stage);
      stage.classList.add('fade');
      setTimeout(function () {
        img.src = t.dataset.full; img.alt = t.dataset.title; bg.style.backgroundImage = 'url("' + t.dataset.full + '")';
        var dl = $('.ph-dotline'); if (dl) dl.textContent = (cur + 1) + ' / ' + vis.length + ' · swipe the photo';
        stage.classList.toggle('h', t.dataset.o === 'h');
        $('.ph-tag b', stage).textContent = t.dataset.no; $('.ph-tag i', stage).textContent = t.dataset.when;
        $('.ph-play', stage).hidden = !t.dataset.video;
        $('#ph-title').textContent = t.dataset.title;
        $('#ph-where').textContent = [t.dataset.when, t.dataset.place].filter(Boolean).join(' · ');
        stage.classList.remove('fade');
      }, reduce ? 0 : 150);
      all.forEach(function (x) { x.classList.toggle('on', x === t); });
      strip.scrollTo({ left: t.offsetLeft - strip.clientWidth / 2 + t.clientWidth / 2, behavior: reduce ? 'auto' : 'smooth' });
    }
    function filter() {
      all.forEach(function (t) { t.classList.toggle('hide', !((pick.year === 'all' || t.dataset.year === pick.year) && (pick.place === 'all' || t.dataset.pk === pick.place))); });
      vis = all.filter(function (t) { return !t.classList.contains('hide'); });
      var none = $('.ph-empty', strip); if (none) none.remove();
      if (!vis.length) { strip.insertAdjacentHTML('beforeend', '<p class="ph-empty">No photos for that year and place.</p>'); return; }
      var h = vis.findIndex(function (t) { return t.dataset.o === 'h'; }); set(h < 0 ? 0 : h);
    }
    [['.ph-yf', 'year'], ['.ph-pf', 'place']].forEach(function (g) {
      $$(g[0] + ' button').forEach(function (b) { b.addEventListener('click', function () { press(b.parentNode, b); pick[g[1]] = b.dataset.f; filter(); }); });
    });
    all.forEach(function (t) { t.addEventListener('click', function () { set(vis.indexOf(t)); hold(); }); });
    $('#ph-hero .prev').addEventListener('click', function () { set(cur - 1); hold(); });
    $('#ph-hero .next').addEventListener('click', function () { set(cur + 1); hold(); });
    $('#ph-run .prev').addEventListener('click', function () { strip.scrollBy({ left: -strip.clientWidth * .8, behavior: 'smooth' }); hold(); });
    $('#ph-run .next').addEventListener('click', function () { strip.scrollBy({ left: strip.clientWidth * .8, behavior: 'smooth' }); hold(); });
    /* the strip runs slowly on its own; it stops while you hover, touch or use it, and for reduced motion */
    var paused = reduce, until = 0;
    function hold() { until = Date.now() + 8000; }
    strip.addEventListener('pointerenter', function () { paused = true; }); strip.addEventListener('pointerleave', function () { paused = reduce; });
    strip.addEventListener('touchstart', hold, { passive: true }); strip.addEventListener('wheel', hold, { passive: true });
    (function run() {
      if (!paused && Date.now() > until && !lb.classList.contains('on')) {
        strip.scrollLeft += 0.4; if (strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 1) strip.scrollLeft = 0;
      }
      requestAnimationFrame(run);
    })();
    /* large view with the name and a short description */
    function show() {
      var t = vis[cur], st = $('.st', lb);
      st.innerHTML = '<span class="ph-bg"></span>' + (t.dataset.video ? '<video controls autoplay muted playsinline loop src="' + t.dataset.video + '"></video>' : '<img alt="' + t.dataset.title + '" src="' + t.dataset.full + '">');
      $('.ph-bg', st).style.backgroundImage = 'url("' + t.dataset.full + '")';
      $('.bar b', lb).textContent = t.dataset.no; $('.bar span', lb).textContent = (cur + 1) + ' / ' + vis.length;
      $('.cap', lb).innerHTML = '<h3></h3><p></p><small></small>';
      $('.cap h3', lb).textContent = t.dataset.title; $('.cap p', lb).textContent = t.dataset.desc;
      $('.cap small', lb).textContent = [t.dataset.when, t.dataset.place].filter(Boolean).join(' · ');
    }
    function open() {
      var t = vis[cur];
      if (phone.matches && window.AWZoom && !t.dataset.video) {
        var pics = vis.filter(function (x) { return !x.dataset.video; });
        window.AWZoom.open(pics.map(function (x) { return { src: x.dataset.full, t: x.dataset.no + ' · ' + x.dataset.title + ' · ' + x.dataset.desc }; }), pics.indexOf(t)); return;
      }
      lb.classList.add('on'); show();
    }
    function close() { lb.classList.remove('on'); $('.st', lb).innerHTML = ''; set(cur); }
    function step(d) { cur = (cur + d + vis.length) % vis.length; show(); }
    stage.addEventListener('click', open);
    $('.ph-x', lb).addEventListener('click', close);
    $('.ph-p', lb).addEventListener('click', function () { step(-1); });
    $('.ph-n', lb).addEventListener('click', function () { step(1); });
    var sx = null; $('.stage', lb).addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    $('.stage', lb).addEventListener('touchend', function (e) { if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1); sx = null; });
    var hx = null; stage.addEventListener('touchstart', function (e) { hx = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener('touchend', function (e) { if (hx === null) return; var dx = e.changedTouches[0].clientX - hx; if (Math.abs(dx) > 40) { e.preventDefault(); set(cur + (dx < 0 ? 1 : -1)); hold(); } hx = null; });
    document.addEventListener('keydown', function (e) {
      if (lb.classList.contains('on')) {
        if (e.key === 'Escape') close();
        if (e.key === 'ArrowRight') step(1);
        if (e.key === 'ArrowLeft') step(-1);
      }
    });
    filter();
  }
})();
