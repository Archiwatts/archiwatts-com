/* A Moment in Monument: the shared project layout (title block, bottom button bar, sheets, Help, More) around the wall's own
   viewer. The wall's original buttons stay in the page, hidden; the dock moves its control rows into sheets and clicks the
   hidden buttons for views, so every handler the wall script set keeps working. Needs aw-nav.js, project-dock.css. */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var C = window.PROJECT_DOCK || {}, NAME = C.name || 'A Moment in Monument';
  var PHONE = !!(window.matchMedia && (matchMedia('(pointer:coarse)').matches || matchMedia('(max-width:900px)').matches));
  var AW = window.AW, here = location.pathname, SHEET = C.sheet || 'A-101';
  if (AW && AW.models) AW.models().forEach(function (m) { if (here.slice(-m.href.length) === m.href) SHEET = m.sheet.no; });

  var DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function stamp() { var d = new Date(), h = d.getHours(); return { date: DAYS[d.getDay()] + ' ' + pad(d.getMonth() + 1) + '.' + pad(d.getDate()) + '.' + d.getFullYear(), time: ((h % 12) || 12) + ':' + pad(d.getMinutes()) + ' ' + (h < 12 ? 'AM' : 'PM') }; }
  var cell = function (cls, k, v, key) { return '<div class="' + cls + '"><span class="aw-tb-k">' + k + '</span><span class="aw-tb-v"' + (key ? ' data-tb="' + key + '"' : '') + '>' + v + '</span></div>'; };
  var ARROW = '<svg class="aw-north" viewBox="0 0 40 40" aria-hidden="true"><g class="aw-n-rot"><circle cx="20" cy="20" r="15" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="20" cy="20" r="12.6" fill="none" stroke="var(--aw-pink,#e0557c)" stroke-width="1.2"/><rect x="18.4" y="1.5" width="3.2" height="18.5" fill="currentColor"/></g></svg>';
  var st = stamp();

  var band = document.createElement('header'); band.className = 'nd-band';
  band.innerHTML = '<div class="aw-titleblock aw-tb-top nd-tb" aria-label="Sheet header">' +
    cell('aw-tb-no', 'Sheet', esc(SHEET)) + cell('aw-tb-firm', 'Firm', 'ArchiWatts') + cell('aw-tb-proj', 'Project', esc(NAME)) +
    cell('aw-tb-rev', 'Date', st.date, 'date') + cell('aw-tb-time', 'Time', st.time, 'time') + cell('aw-tb-scale', 'Scale', 'NTS') +
    '<div class="aw-tb-n" role="img" aria-label="North arrow">' + ARROW + '</div></div>' +
    '<div class="nd-info"><div class="nd-lead"><span class="nd-k">' + esc(C.kicker || 'Interactive model') + '</span><h1>' + esc(NAME) + '</h1>' +
    '<p>' + esc(C.story || '') + (C.storyHref ? ' <a href="' + esc(C.storyHref) + '" target="_blank" rel="noopener">Read the story ↗</a>' : '') + '</p></div>' +
    (C.facts || []).slice(0, 3).map(function (f) { return '<div class="nd-cell"><span class="nd-k">' + esc(f[0]) + '</span><strong>' + esc(f[1]) + '</strong></div>'; }).join('') +
    '<button class="nd-fold" type="button" aria-expanded="true" aria-label="Hide the project notes" title="Hide the project notes">⌃</button></div>';

  var BTN = [['help', '?', 'Help'], ['more', '≡', 'More'], ['reset', '⟲', 'Reset'], ['walk', '⌨', 'Walk'], ['views', '◫', 'Views'], ['tubes', '⦀', 'Tubes'], ['figs', '♙', 'Figures']];
  var dock = document.createElement('nav'); dock.className = 'nd-dock wd-dock'; dock.setAttribute('aria-label', 'Model controls');
  dock.innerHTML = '<div class="nd-walkbar" hidden><span class="nd-wk">' + (PHONE ? 'Use the joystick to walk · drag to look' : 'W A S D or the arrows to walk · drag to look') + '</span><button type="button" class="nd-wb nd-exit" data-wexit><span>×</span>Exit walk</button></div>' +
    '<div class="nd-btns">' + BTN.map(function (b) {
      var a = /^(reset|walk)$/.test(b[0]) ? 'data-a="' + b[0] + '"' : 'data-o="' + b[0] + '"';
      return '<button type="button" ' + a + (b[0] === 'reset' ? '' : ' aria-pressed="false"') + ' title="' + b[2] + '"><span>' + b[1] + '</span>' + b[2] + '</button>';
    }).join('') + '</div>';

  function sheet(k, name, body) { return '<section class="nd-sheet" data-p="' + k + '" aria-label="' + name + '"><div class="nd-sh"><b>' + name + '</b><button type="button" data-x aria-label="Close">×</button></div><div class="nd-sb">' + body + '</div></section>'; }
  function chips(list) { return '<div class="nd-chips">' + list.map(function (v) { return '<button type="button" data-click="' + v[0] + '">' + v[1] + '</button>'; }).join('') + '</div>'; }
  var HELP = [
    ['Turn and zoom', PHONE ? 'One finger turns the view. Pinch to zoom.' : 'Left-drag turns the view. Scroll to zoom.'],
    ['Tubes', PHONE ? 'Open Tubes, then drag over the wall to push or pull the tubes you touch.' : 'Right-drag over the wall to push or pull tubes. Open Tubes to switch between push and pull, or reset them all.'],
    ['Figures', PHONE ? 'Open Figures, tap a figure on the wall, then drag it closer or farther.' : 'Shift and right-drag moves a figure. Open Figures to add people, change poses, and turn, lean or size them.'],
    ['Views', 'Jump to the overview, each wall, the plan, the Wall 3 elevations or the render view.'],
    ['Walk', PHONE ? 'Walk puts you at eye level. Use the joystick to move.' : 'Walk puts you at eye level. Use W A S D or the arrows to move.'],
    ['More', 'Opens the other interactive projects. Each one uses these same controls.'],
    ['Reset', 'Puts the tubes and figures back the way they started.']
  ];
  var sheets = document.createElement('div'); sheets.className = 'nd-sheets';
  sheets.innerHTML =
    sheet('help', 'Help', '<p class="nd-note nd-first">' + esc(C.story || '') + '</p><ul class="wd-help">' + HELP.map(function (h) { return '<li><b>' + h[0] + '</b><span>' + h[1] + '</span></li>'; }).join('') + '</ul>') +
    sheet('more', 'More projects', '<p class="nd-note nd-first">Browse the other interactive models.</p><ul class="nd-more" data-more></ul>') +
    sheet('views', 'Views',
      '<span class="nd-k">Camera</span>' + chips([['v0', 'Overview'], ['v1', 'Wall 1'], ['v2', 'Wall 2'], ['v3', 'Wall 3']]) +
      '<span class="nd-k">Drawings</span>' + chips([['vp', 'Plan'], ['ve3o', 'Wall 3 outside'], ['ve3i', 'Wall 3 inside']]) +
      '<span class="nd-k">Look</span>' + chips([['vr', 'Render'], ['vo', 'Model']])) +
    sheet('tubes', 'Tubes', '<p class="nd-note nd-first">' + (PHONE ? 'Drag over the wall to push or pull the tubes you touch.' : 'Right-drag over the wall to push or pull the tubes.') + '</p><div class="wd-host" data-host="tubes"></div>') +
    sheet('figs', 'Figures', '<p class="nd-note nd-first">' + (PHONE ? 'Tap a figure on the wall to pick it, then drag it closer or farther.' : 'Press figures into the wall. Shift and right-drag moves the one you picked.') + '</p><div class="wd-host" data-host="figs"></div>');

  document.body.appendChild(band); document.body.appendChild(sheets); document.body.appendChild(dock);
  document.body.classList.add('wd-on');

  /* move the wall's own control rows into the sheets, so their handlers stay */
  var ctls = Array.prototype.slice.call(document.querySelectorAll('.building-panel .ctl'));
  var tubesHost = sheets.querySelector('[data-host=tubes]'), figsHost = sheets.querySelector('[data-host=figs]');
  ctls.forEach(function (c) { (c.querySelector('#bpush') ? tubesHost : figsHost).appendChild(c); });

  /* More */
  (function () {
    var host = sheets.querySelector('[data-more]'), list = AW && AW.models ? AW.models() : [], root = AW && AW.ROOT || '../../';
    host.innerHTML = list.map(function (m) {
      var cur = here.slice(-m.href.length) === m.href;
      return '<li><a href="' + esc(root + m.href) + '"' + (cur ? ' aria-current="page"' : '') + '><span class="nd-mno">' + esc(m.sheet.no) + '</span><span class="nd-mt">' + esc(m.name) + '</span><span class="nd-mgo">' + (cur ? 'You are here' : 'Open ›') + '</span></a></li>';
    }).join('');
  })();

  /* sheets open one at a time */
  var open = null;
  function mode(m) { var b = $('md-' + m); if (b) b.click(); }
  function show(k) {
    open = open === k ? null : k;
    sheets.querySelectorAll('.nd-sheet').forEach(function (s) { s.classList.toggle('on', s.dataset.p === open); });
    dock.querySelectorAll('[data-o]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.o === open)); });
    if (open === 'tubes') mode('tubes'); else if (open === 'figs') mode('figs'); else if (!walking) mode('orbit');
  }
  dock.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.o) show(b.dataset.o);
    else if (b.dataset.a === 'reset') { var r = $('reset'); if (r) r.click(); var v = $('v0'); if (v) v.click(); }
    else if (b.dataset.a === 'walk') setWalk(!walking);
    else if (b.hasAttribute('data-wexit')) setWalk(false);
  });
  sheets.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-x')) { show(open); return; }
    var id = b.dataset.click; if (!id) return;
    if (walking && id !== 'vw') setWalk(false);
    var t = $(id); if (t) t.click();
    b.parentNode.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
  });

  var walking = false;
  function setWalk(on) {
    walking = on;
    var t = $(on ? 'vw' : 'vo'); if (t) t.click();
    mode(on ? 'walk' : 'orbit');
    dock.querySelector('.nd-walkbar').hidden = !on;
    dock.querySelector('[data-a=walk]').setAttribute('aria-pressed', String(on));
    if (on && open) show(open);
  }

  var fb = band.querySelector('.nd-fold');
  function fold(f) { band.classList.toggle('folded', f); fb.textContent = f ? '⌄' : '⌃'; fb.setAttribute('aria-expanded', String(!f)); fb.setAttribute('aria-label', f ? 'Show the project notes' : 'Hide the project notes'); }
  fb.addEventListener('click', function () { fold(!band.classList.contains('folded')); });
  if (PHONE) fold(true);

  /* clock and north arrow */
  setInterval(function () { var s = stamp(); band.querySelector('[data-tb=date]').textContent = s.date; band.querySelector('[data-tb=time]').textContent = s.time; }, 30000);
  var rot = band.querySelector('.aw-n-rot');
  (function loop() {
    var d = window.daylightContext, c = d && d.controls;
    if (c && c.getAzimuthalAngle) rot.setAttribute('transform', 'rotate(' + (c.getAzimuthalAngle() * 180 / Math.PI).toFixed(1) + ' 20 20)');
    requestAnimationFrame(loop);
  })();
})();
