/* ArchiWatts interactive projects: one clean control layer over the existing model tools (first built for Net Zero School).
   Configure per page with window.PROJECT_DOCK = { sheet, name, kicker, story, storyHref, facts: [[label, value] x3], noun,
   layerExact, skipLayers: 'regex', site: [[key, label]], canopy: 'regex', roofs: 'regex', life: ['object name'] }.
   The site's left sheet index stays. A title block sits at the top. A five-button dock (Reset, Tour, Views, Layers, Style) opens
   one panel at a time on the right. Every button drives the tools the page already loads (sketch-style, project-walk,
   project-controls, project-plans, the viewer's section box, nzs-life), so nothing is rebuilt; their old bars and panels are hidden. */
(function () {
  var PHONE = matchMedia('(max-width:900px)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var C = window.PROJECT_DOCK || {}, P = window.PROJECT_PANEL || {}, WALK = window.PROJECT_WALK || {}, PLANS = (window.PROJECT_PLANS || {}).plans || [];
  var NAME = C.name || (window.projectModelInfo || {}).title || document.title.split('|')[0].trim(), NOUN = C.noun || 'the project';
  var skipRe = C.skipLayers ? new RegExp(C.skipLayers, 'i') : null;
  function keepL(l) { return !(skipRe && (skipRe.test(l.re) || skipRe.test(l.n))); }
  var BUILD = (Array.isArray(P.layers) ? P.layers : []).filter(keepL);
  function blistHTML() { return BUILD.map(function (l, i) { return '<li><button type="button" class="nm" data-fly="' + i + '">' + esc(l.n) + '</button><button type="button" class="tg" data-b="' + i + '" aria-pressed="true" aria-label="Show or hide ' + esc(l.n) + '"></button></li>'; }).join(''); }
  var VERS = (C.versions || []).map(function (v) { var a = document.createElement('a'); a.href = v[1]; return [v[0], v[1], a.pathname === location.pathname && a.search === location.search]; });
  var SITE = C.site || (P.context ? [['ctx', 'Surroundings']] : []);
  var LOOKS = Array.isArray(P.styles) ? P.styles.concat(P.styles.some(function (m) { return m[0] === 'massing'; }) ? [] : [['massing', 'Massing']]) : [['realistic', 'Realistic'], ['watercolor', 'Watercolor'], ['massing', 'Massing'], ['diagram', 'Diagram']];
  var SHEET = C.sheet || (function () { var A = window.AW, l = A && A.models ? A.models() : [], h = location.pathname; for (var i = 0; i < l.length; i++) if (h.slice(-l[i].href.length) === l[i].href) return l[i].sheet.no; return 'A-001'; })();

  /* ---------- markup ---------- */
  var DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function stamp() { var d = new Date(), h = d.getHours(); return { date: DAYS[d.getDay()] + ' ' + pad(d.getMonth() + 1) + '.' + pad(d.getDate()) + '.' + d.getFullYear(), time: ((h % 12) || 12) + ':' + pad(d.getMinutes()) + ' ' + (h < 12 ? 'AM' : 'PM') }; }
  var ARROW = '<svg class="aw-north" viewBox="0 0 40 40" aria-hidden="true"><g class="aw-n-rot"><circle cx="20" cy="20" r="15" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="20" cy="20" r="12.6" fill="none" stroke="var(--aw-pink,#e0557c)" stroke-width="1.2"/><rect x="18.4" y="1.5" width="3.2" height="18.5" fill="currentColor"/></g></svg>';
  var cell = function (cls, k, v, key) { return '<div class="' + cls + '"><span class="aw-tb-k">' + k + '</span><span class="aw-tb-v"' + (key ? ' data-tb="' + key + '"' : '') + '>' + v + '</span></div>'; };
  var st0 = stamp();
  /* the site's standard title block across the top (Sheet | Firm | Project | Date | Time | Scale | north arrow), with the project's own header under it */
  var title = document.createElement('header'); title.className = 'nd-band';
  title.innerHTML = '<div class="aw-titleblock aw-tb-top nd-tb" aria-label="Sheet header">' +
    cell('aw-tb-no', 'Sheet', esc(SHEET)) + cell('aw-tb-firm', 'Firm', 'ArchiWatts') + cell('aw-tb-proj', 'Project', esc(NAME)) +
    cell('aw-tb-rev', 'Date', st0.date, 'date') + cell('aw-tb-time', 'Time', st0.time, 'time') + cell('aw-tb-scale', 'Scale', 'NTS', 'scale') +
    '<div class="aw-tb-n" title="North arrow: points to north as you turn the model" role="img" aria-label="North arrow">' + ARROW + '</div></div>' +
    '<div class="nd-info"><div class="nd-lead"><span class="nd-k">' + esc(C.kicker || 'Interactive model') + '</span><h1>' + esc(NAME) + '</h1>' +
    '<p>' + esc(C.story || P.snapshot || '') + (C.storyHref || P.story ? ' <a href="' + esc(C.storyHref || P.story) + '"' + (/^https?:/.test(C.storyHref || '') ? ' target="_blank" rel="noopener"' : '') + '>Read the story ' + (/^https?:/.test(C.storyHref || '') ? '↗' : '→') + '</a>' : '') + '</p></div>' +
    (C.facts || []).slice(0, 3).map(function (f) { if (VERS.length > 1 && /^(Studies|Version)$/.test(f[0])) return '<div class="nd-cell nd-ver"><span class="nd-k">Version</span><span class="aw-ver">' + VERS.map(function (v) { return '<a href="' + esc(v[1]) + '"' + (v[2] ? ' aria-current="page"' : '') + '>' + esc(v[0]) + '</a>'; }).join('') + '</span></div>'; return '<div class="nd-cell"><span class="nd-k">' + esc(f[0]) + '</span><strong>' + esc(f[1]) + '</strong></div>'; }).join('') +
    '<button class="nd-fold" type="button" aria-expanded="true" aria-label="Hide the project notes" title="Hide the project notes">⌃</button></div>';
  var hint = document.createElement('div'); hint.className = 'nd-hint';
  hint.innerHTML = '<span>' + (PHONE ? 'Drag to <b>turn</b> · Pinch to <b>zoom</b> · Two fingers to <b>move</b>' : 'Drag to <b>turn</b> · Scroll to <b>zoom</b> · Right-drag to <b>move</b>') + '</span><button type="button" data-help>New here? Show me how</button>';
  var BTN = [['help', '?', 'Help'], ['more', '≡', 'More'], ['reset', '⟲', 'Reset'], ['tour', '▶', 'Guided tour', 'Tour'], ['walk', '⌨', 'Walking tour', 'Walk'], ['views', '◫', 'Views'], ['cuts', '✂', 'Sections', 'Cuts'], ['layers', '▦', 'Layers'], ['style', '◐', 'Style']];
  var dock = document.createElement('nav'); dock.className = 'nd-dock'; dock.setAttribute('aria-label', 'Model controls');
  dock.innerHTML = '<div class="nd-walkbar" hidden><span class="nd-wk">' + (PHONE ? 'Use the joystick to walk · drag to look' : 'W A S D or the arrows to walk · drag to look') + '</span>' +
    (PHONE ? '' : '<div class="nd-pad"><button type="button" data-key="KeyA" aria-label="Step left">◀</button><button type="button" data-key="KeyW" aria-label="Walk forward">▲</button><button type="button" data-key="KeyS" aria-label="Walk back">▼</button><button type="button" data-key="KeyD" aria-label="Step right">▶</button></div>') +
    '<button type="button" class="nd-wb" data-run aria-pressed="false"><span>»</span>Run</button><button type="button" class="nd-wb" data-wstart><span>⌂</span>Start over</button><button type="button" class="nd-wb nd-exit" data-wexit><span>×</span>Exit walk</button></div>' +
    '<div class="nd-btns">' + BTN.map(function (b) {
      var a = /^(help|reset|walk)$/.test(b[0]) ? 'data-a="' + b[0] + '"' : 'data-o="' + b[0] + '"';
      return '<button type="button" ' + a + (b[0] === 'help' || b[0] === 'reset' ? '' : ' aria-pressed="false"') + ' title="' + b[2] + '"><span>' + b[1] + '</span><i class="nd-l' + (b[3] ? ' nd-hs' : '') + '">' + b[2] + '</i>' + (b[3] ? '<i class="nd-s">' + b[3] + '</i>' : '') + '</button>';
    }).join('') + '</div>';
  function sheet(k, name, body) { return '<section class="nd-sheet" data-p="' + k + '" aria-label="' + name + '"><div class="nd-sh"><b>' + name + '</b><button type="button" data-x aria-label="Close">×</button></div><div class="nd-sb">' + body + '</div></section>'; }
  var stops = (WALK.fly || []).filter(function (k) { return k[3]; });
  function stopChips() { return stops.map(function (s, i) { return '<button type="button" data-stop-i="' + i + '"><i>' + (i + 1) + '</i>' + esc(s[3]) + '</button>'; }).join(''); }
  var sheets = document.createElement('div'); sheets.className = 'nd-sheets';
  sheets.innerHTML =
    sheet('tour', 'Guided tour',
      '<p class="nd-note nd-first">Sit back and the camera takes you through ' + esc(NOUN) + '. Pause any time to look around.</p>' +
      '<span class="nd-k">Pick a tour</span><div class="nd-two"><button type="button" data-tour="walk"><b>Walk-through</b><small>At eye level, room to room</small></button><button type="button" data-tour="fly"><b>Fly-through</b><small>Aerial, over the campus</small></button></div>' +
      '<div class="nd-player" hidden><div class="nd-prow"><button type="button" data-pp aria-label="Pause">❚❚</button><button type="button" data-stop aria-label="Stop the tour">■</button><div class="nd-now"><small data-mode></small><strong data-lab>Starting…</strong></div><button type="button" data-spd>1x</button></div><div class="nd-line" data-line><i data-fill></i></div><p class="nd-note">Pause to look around. Click the line to jump.</p></div>' +
      '<span class="nd-k">Jump to a place</span><div class="nd-chips" data-stops>' + stopChips() + '</div>' +
      '<p class="nd-note">Want to walk on your own instead? Use <b>Walking tour</b> in the bar below.</p>') +
    sheet('more', 'More projects',
      '<p class="nd-note nd-first">Browse the other interactive models. Each one opens with these same controls.</p><ul class="nd-more" data-more></ul>') +
    sheet('views', 'Views',
      (VERS.length > 1 ? '<span class="nd-k">Versions</span><div class="nd-chips nd-vers">' + VERS.map(function (v) { return '<a href="' + esc(v[1]) + '"' + (v[2] ? ' aria-current="page"' : '') + '>' + esc(v[0]) + '</a>'; }).join('') + '</div>' : '') +
      '<span class="nd-k">Camera</span><div class="nd-chips" data-cam>' + [['3d', '3D'], ['top', 'Plan'], ['n', 'North'], ['s', 'South'], ['e', 'East'], ['w', 'West']].map(function (v, i) { return '<button type="button" data-v="' + v[0] + '" aria-pressed="' + (i === 0) + '">' + v[1] + '</button>'; }).join('') + '</div>' +
      '<p class="nd-note">Plan and the four elevations are flat, true orthographic drawings. Drag in one to turn it into an axonometric; 3D brings the normal lens back.</p>' +
      (PLANS.length ? '<span class="nd-k">Floor plans</span><div class="nd-chips" data-plans>' + PLANS.map(function (p, i) { return '<button type="button" data-pl="' + i + '">' + esc(p.name) + '</button>'; }).join('') + '</div>' : '') +
      '<span class="nd-k" data-expk>' + (C.partsWord || 'Buildings') + '</span><div class="nd-chips" data-exp><button type="button" data-e="0" aria-pressed="true">Together</button><button type="button" data-e="1">Pulled apart</button></div>') +
    sheet('cuts', 'Sections',
      '<p class="nd-note nd-first">Slice through the model to see inside. Pick a section line from the drawings, or drag your own box.</p>' +
      '<span class="nd-k">Cut through the model</span><div class="nd-chips" data-cuts><button type="button" data-c="none" aria-pressed="true">No cut</button><button type="button" data-c="box">Section box</button></div><div class="nd-box" data-boxhost hidden></div>') +
    sheet('layers', 'Layers',
      '<span class="nd-k">' + (C.partsWord || 'Buildings') + ' · tap a name to fly there</span><ul class="nd-list" data-blist>' + blistHTML() + '</ul>' +
      (SITE.length ? '<span class="nd-k">Site</span>' : '') + '<ul class="nd-list">' + SITE.map(function (s) { return '<li><span class="nm">' + s[1] + '</span><button type="button" class="tg" data-s="' + s[0] + '" aria-pressed="true" aria-label="Show or hide ' + s[1] + '"></button></li>'; }).join('') + '</ul>' +
      '<div class="nd-chips" style="margin-top:12px"><button type="button" data-all>Show all</button></div>') +
    sheet('style', 'Style',
      '<span class="nd-k">Look</span><div class="nd-chips" data-looks>' + LOOKS.map(function (m) { return '<button type="button" data-m="' + m[0] + '" aria-pressed="' + (m[0] === (P.mode || LOOKS[0][0])) + '">' + m[1] + '</button>'; }).join('') + '</div>' +
      '<span class="nd-k">View</span><div class="nd-chips" data-see><button type="button" data-sv="full" aria-pressed="true">Full view</button><button type="button" data-sv="see">See-through</button></div><p class="nd-note">See-through lifts the roofs off so you can look into every building.</p>' +
      '<div class="nd-stat" data-stat></div>');

  /* More: every other 3D model in the site index, in sheet order */
  (function () {
    var AW = window.AW, host = $('[data-more]', sheets); if (!host) return;
    var list = AW && AW.models ? AW.models() : [], root = AW && AW.ROOT || '', here = location.pathname;
    host.innerHTML = list.map(function (m) {
      var cur = here.slice(-m.href.length) === m.href;
      return '<li><a href="' + esc(root + m.href) + '"' + (cur ? ' aria-current="page"' : '') + '><span class="nd-mno">' + esc(m.sheet.no) + '</span><span class="nd-mt">' + esc(m.name) + '</span><span class="nd-mgo">' + (cur ? 'You are here' : 'Open ›') + '</span></a></li>';
    }).join('') || '<li class="nd-note">No other models yet.</li>';
  })();

  /* ---------- help: a step-by-step walk past every control ---------- */
  var HELP = [
    [null, 'Welcome to the 3D model', PHONE ? 'This is the live model of ' + NAME + '. Drag to turn it, pinch to zoom, and drag with two fingers to move. Here is what every button does.' : 'This is the live model of ' + NAME + '. Drag to turn it, scroll to zoom, and right-drag to move it. Here is what every button does.'],
    [PHONE ? '.mm-project' : '#portfolio-rail', 'Sheet index', 'The same menu as the rest of the site. Open A-001 Interactive projects to jump to any other 3D model.'],
    ['.nd-band', 'Title block', 'Sheet, date and time, like a drawing set. The north arrow turns with your view. The arrow at the right end hides the project notes.'],
    ['[data-o="more"]', 'More', 'Browse the other interactive projects. Each one opens with these same controls.'],
    ['[data-a="reset"]', 'Reset', 'Brings you back to the view of the whole ' + NOUN.replace(/^the /, '') + '. The R key does the same.'],
    ['[data-o="tour"]', 'Guided tour', 'Sit back and the camera walks or flies you through ' + NOUN + ', stop by stop. Pause any time, or jump straight to a place.'],
    ['[data-a="walk"]', 'Walking tour', PHONE ? 'Walk ' + NOUN + ' yourself at eye level with the joystick. Drag to look around. Exit walk takes you back.' : 'Walk ' + NOUN + ' yourself at eye level. W A S D or the arrow keys to walk, Shift or Run to go faster, drag to look. Esc or Exit walk takes you back.'],
    ['[data-o="views"]', 'Views', 'Jump to the plan and the four elevations as flat drawings, show a floor plan, or pull the buildings apart.'],
    ['[data-o="cuts"]', 'Sections', 'Cut through the model with the drawing set\'s section lines, or drag a section box to look inside.'],
    ['[data-o="layers"]', 'Layers', 'Turn each part of the model on or off. Tap a name to fly there.'],
    ['[data-o="style"]', 'Style', 'Change the look: realistic, watercolor, massing or diagram. See-through lifts the roofs off.'],
    ['[data-a="help"]', 'Help', 'Come back here any time for this walk-through.']
  ];
  var coach = document.createElement('div'); coach.className = 'nd-coach'; coach.hidden = true;
  coach.innerHTML = '<div class="nd-ring"></div><div class="nd-tip" role="dialog" aria-live="polite" aria-label="How to use the model"><small data-hn></small><b data-ht></b><p data-hp></p><div class="nd-hrow"><button type="button" data-hskip>Close</button><span></span><button type="button" data-hback>Back</button><button type="button" data-hnext>Next</button></div></div>';
  var hi = 0;
  function helpShow(i) {
    hi = Math.max(0, Math.min(HELP.length - 1, i)); var h = HELP[hi], ring = $('.nd-ring', coach), tip = $('.nd-tip', coach);
    open(null); coach.hidden = false; document.body.classList.add('nd-helping');
    $('[data-hn]', coach).textContent = (hi + 1) + ' of ' + HELP.length; $('[data-ht]', coach).textContent = h[1]; $('[data-hp]', coach).textContent = h[2];
    $('[data-hback]', coach).disabled = hi === 0; $('[data-hnext]', coach).textContent = hi === HELP.length - 1 ? 'Done' : 'Next';
    var el = h[0] && $(h[0]); if (el && el.closest('.nd-btns') && el.scrollIntoView) el.scrollIntoView({ block: 'nearest', inline: 'center' }); var r = el && el.getBoundingClientRect();
    if (!r || !r.width) { ring.style.display = 'none'; tip.style.left = '50%'; tip.style.top = '50%'; tip.style.transform = 'translate(-50%,-50%)'; return; }
    ring.style.display = ''; ring.style.left = (r.left - 6) + 'px'; ring.style.top = (r.top - 6) + 'px'; ring.style.width = (r.width + 12) + 'px'; ring.style.height = (r.height + 12) + 'px';
    // the tip always stays fully on screen: centered on the control, pushed in from either edge
    var tw = Math.min(320, innerWidth - 24), x = r.left + r.width / 2 - tw / 2;
    if (innerWidth > 600 && r.width < 260 && r.height > innerHeight * .5 && r.left + r.width + tw + 24 < innerWidth) x = r.left + r.width + 18;
    x = Math.min(Math.max(12, x), innerWidth - tw - 12);
    var below = r.bottom + 16, above = r.top - 16; tip.style.transform = ''; tip.style.left = x + 'px';
    if (r.height > innerHeight * .5) { tip.style.top = '30%'; } else if (below + 170 < innerHeight) tip.style.top = below + 'px'; else { tip.style.top = 'auto'; tip.style.bottom = (innerHeight - above) + 'px'; return; }
    tip.style.bottom = 'auto';
  }
  function helpEnd() { coach.hidden = true; document.body.classList.remove('nd-helping'); try { localStorage.setItem('nd-helped', '1'); } catch (e) { } }
  coach.addEventListener('click', function (e) {
    if (e.target.closest('[data-hnext]')) { if (hi === HELP.length - 1) helpEnd(); else helpShow(hi + 1); }
    else if (e.target.closest('[data-hback]')) helpShow(hi - 1); else if (e.target.closest('[data-hskip]')) helpEnd();
  });
  addEventListener('keydown', function (e) { if (coach.hidden) return; if (e.key === 'ArrowRight' || e.key === 'Enter') { e.preventDefault(); $('[data-hnext]', coach).click(); } if (e.key === 'ArrowLeft') helpShow(hi - 1); if (e.key === 'Escape') helpEnd(); }, true);
  addEventListener('resize', function () { if (!coach.hidden) helpShow(hi); });

  function mount() {
    document.body.append(title, hint, sheets, dock, coach);
    // panels open under the title block, whatever its height
    var fit = function () { document.documentElement.style.setProperty('--nd-top', (title.getBoundingClientRect().bottom + 10) + 'px'); };
    fit(); if (window.ResizeObserver) new ResizeObserver(fit).observe(title); addEventListener('resize', fit);
    var tick = function () { var n = stamp(); $('[data-tb="date"]', title).textContent = n.date; $('[data-tb="time"]', title).textContent = n.time; };
    setTimeout(function () { tick(); setInterval(tick, 60000); }, (60 - new Date().getSeconds()) * 1000);
    var helped = false; try { helped = !!localStorage.getItem('nd-helped'); } catch (e) { }
    if (helped) $('[data-help]', hint).remove();
  }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);

  /* ---------- panels ---------- */
  function open(k) {
    $$('.nd-sheet').forEach(function (s) { s.classList.toggle('on', s.dataset.p === k); });
    $$('.nd-dock [data-o]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.o === k)); });
    document.body.classList.toggle('nd-open', !!k);
  }
  function press(group, el) { $$('button', group).forEach(function (b) { if (b.hasAttribute('aria-pressed')) b.setAttribute('aria-pressed', String(b === el)); }); }
  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target : e.target.parentElement;
    var b = t.closest('.nd-dock [data-o]'); if (b) open(b.getAttribute('aria-pressed') === 'true' ? null : b.dataset.o);
    if (t.closest('.nd-sheet [data-x]')) open(null);
    if (t.closest('[data-a="help"],[data-help]')) { hint.classList.add('gone'); helpShow(0); }
    var f = t.closest('.nd-fold');
    if (f) { var on = title.classList.toggle('folded'); f.setAttribute('aria-expanded', String(!on)); f.setAttribute('aria-label', on ? 'Show the project notes' : 'Hide the project notes'); f.title = f.getAttribute('aria-label'); f.textContent = on ? '⌄' : '⌃'; }
  });
  if (PHONE) { title.classList.add('folded'); var fb0 = $('.nd-fold', title); fb0.textContent = '⌄'; fb0.setAttribute('aria-expanded', 'false'); }
  /* phone: one bar, edge to edge, right under the site's top bar. The sheet number and north arrow move into it,
     and tapping the name opens or closes the project's story */
  if (PHONE) {
    title.classList.add('nd-ph');
    var info0 = $('.nd-info', title), lead0 = $('.nd-lead', title), na0 = $('.aw-tb-n', title), sn0 = document.createElement('span');
    sn0.className = 'nd-sno'; sn0.textContent = SHEET; lead0.insertBefore(sn0, lead0.firstChild); if (na0) info0.appendChild(na0);
    lead0.addEventListener('click', function (e) { if (e.target.closest('a')) return; $('.nd-fold', title).click(); });
    var topFit = function () { var bar = document.querySelector('#mobile-model-chrome .mm-top'), r = bar && bar.getBoundingClientRect(); title.style.top = (r && r.height ? Math.round(r.bottom) : 0) + 'px'; };
    topFit(); addEventListener('resize', topFit); setTimeout(topFit, 600); setTimeout(topFit, 2000);
  }
  setTimeout(function () { hint.classList.add('gone'); }, 12000);

  /* ---------- wire to the model once it is up ---------- */
  var tries = 0;
  (function wait() {
    if (C.walkApi && window[C.walkApi] && !window.projectWalk) { window.projectWalk = window[C.walkApi]; if (!window.projectWalk.onChange) window.projectWalk.onChange = function () { }; }
    var ok = window.newProjectViewer && window.newProjectViewer.ready && window.daylightContext && window.daylightContext.scene && (window.projectWalk || tries > 60) && (Array.isArray(P.layers) || !P.layers || tries > 60) && (!C.controlsApi || window[C.controlsApi] || tries > 60);
    if (ok) { try { wire(); } catch (e) { console.warn('dock wiring failed', e); } } else if (tries++ < 800) setTimeout(wait, 150);
  })();

  function wire() {
    var PC = window.projectControls || (C.controlsApi && window[C.controlsApi]) || null, ELV = PC && PC.elevations || {};
    if (!window.projectWalk) { window.projectWalk = { state: function () { return {}; }, stop: function () { }, onChange: function () { }, start: function () { }, startFly: function () { }, pause: function () { }, setSpeed: function () { }, seek: function () { } }; $('[data-o="tour"]').hidden = true; }
    if (!stops.length && window.projectWalk.fly) { stops = (window.projectWalk.fly || []).filter(function (k) { return k[3]; }); $('[data-stops]').innerHTML = stopChips(); }
    if (!stops.length) $('[data-stops]').previousElementSibling.hidden = true;
    $$('[data-cam] [data-v]').forEach(function (b) { if (/^[nsew]$/.test(b.dataset.v) && !ELV[b.dataset.v]) b.hidden = true; });
    if (PC && PC.sections) { var boxB = $('[data-c="box"]'); PC.sections.forEach(function (sc, i) { var b = document.createElement('button'); b.type = 'button'; b.dataset.c = i; b.textContent = sc[0]; boxB.parentNode.insertBefore(b, boxB); }); }
    var V = window.newProjectViewer, ctx = window.daylightContext, cam = ctx.camera, ctl = ctx.controls, scene = ctx.scene, THREE = cam.position.constructor;
    var redraw = function () { ctl.dispatchEvent({ type: 'change' }); };
    document.body.classList.add('nd-ready');
    ['pointerdown', 'wheel', 'touchstart'].forEach(function (ev) { ctx.renderer.domElement.addEventListener(ev, function () { hint.classList.add('gone'); }, { passive: true, once: true }); });

    /* lens: normal, or flat (a long lens from far away, which reads as a true orthographic drawing) */
    var lens0 = { fov: cam.fov, near: cam.near, far: cam.far }, flat = false, FLAT = 1.2;
    function setFlat(on) {
      if (on === flat) return; var d0 = cam.position.distanceTo(ctl.target), dir = cam.position.clone().sub(ctl.target).normalize();
      var k = on ? Math.tan(lens0.fov * Math.PI / 360) / Math.tan(FLAT * Math.PI / 360) : Math.tan(FLAT * Math.PI / 360) / Math.tan(lens0.fov * Math.PI / 360);
      flat = on; cam.fov = on ? FLAT : lens0.fov; var d = d0 * k; cam.position.copy(ctl.target).addScaledVector(dir, d); fitDepth(); ctl.update && ctl.update(); redraw();
    }
    // the flat lens sits far away, past the viewer's normal zoom-out limit: lift the limit while flat so pinch and scroll zoom keep working
    /* the flat lens looks from far away, so its depth range is fitted tightly round the model along the view: a loose range on a far
       camera runs out of depth precision (worst on phones) and surfaces a few centimetres apart flicker and stripe through each other */
    var sbx = null, sbt = 0;
    function sceneBox() {
      var now = Date.now(); if (sbx && now - sbt < 1500) return sbx; sbt = now;
      var mn = [Infinity, Infinity, Infinity], mx = [-Infinity, -Infinity, -Infinity], v = new THREE(), lim = 4000;
      scene.traverse(function (o) {
        if (!o.visible || !(o.isMesh || o.isPoints || o.isLineSegments) || !o.geometry || (o.userData && o.userData.skEdge)) return;
        var g = o.geometry; if (!g.attributes || !g.attributes.position) return; if (!g.boundingBox) g.computeBoundingBox(); var b = g.boundingBox; if (!b || !isFinite(b.min.x) || !isFinite(b.max.x)) return;
        for (var i = 0; i < 8; i++) { v.set(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).applyMatrix4(o.matrixWorld);
          mn[0] = Math.min(mn[0], v.x); mn[1] = Math.min(mn[1], v.y); mn[2] = Math.min(mn[2], v.z); mx[0] = Math.max(mx[0], v.x); mx[1] = Math.max(mx[1], v.y); mx[2] = Math.max(mx[2], v.z); }
      });
      if (!isFinite(mn[0])) return sbx = null;
      if (mid) for (var k = 0; k < 3; k++) { mn[k] = Math.max(mn[k], mid[k] - lim); mx[k] = Math.min(mx[k], mid[k] + lim); }
      return sbx = [mn, mx];
    }
    function axisRange() {
      var b = sceneBox(); if (!b) return null; var dx = ctl.target.x - cam.position.x, dy = ctl.target.y - cam.position.y, dz = ctl.target.z - cam.position.z, l = Math.hypot(dx, dy, dz); if (!(l > 0)) return null;
      dx /= l; dy /= l; dz /= l; var lo = Infinity, hi = -Infinity;
      for (var i = 0; i < 8; i++) { var s = ((i & 1 ? b[1][0] : b[0][0]) - cam.position.x) * dx + ((i & 2 ? b[1][1] : b[0][1]) - cam.position.y) * dy + ((i & 4 ? b[1][2] : b[0][2]) - cam.position.z) * dz; lo = Math.min(lo, s); hi = Math.max(hi, s); }
      var pad = Math.max(4, (hi - lo) * .03), n = Math.max(1, lo - pad), f = hi + pad; return f > n + 1 ? [n, f] : null;
    }
    var md0 = null;
    function fitDepth() { if (flat) { if (md0 === null) md0 = ctl.maxDistance; ctl.maxDistance = Infinity; } else if (md0 !== null) { ctl.maxDistance = md0; md0 = null; }
      var d = cam.position.distanceTo(ctl.target); if (flat) { var ab = axisRange(); if (ab) { cam.near = ab[0]; cam.far = ab[1]; } else { cam.near = Math.max(1, d * .25); cam.far = d + 2500; } } else { cam.near = lens0.near; cam.far = Math.max(lens0.far, d + 800); } cam.updateProjectionMatrix(); }
    ctl.addEventListener('change', function () { if (flat) fitDepth(); });

    /* stop whatever is moving the camera before a new move */
    function stopTours() {
      var s = window.projectWalk.state && window.projectWalk.state(); if (s && s.playing) window.projectWalk.stop(false);
      if (window.projectTour && window.projectTour.running && window.projectTour.running()) window.projectTour.stop();
      if (V.mode && V.mode() === 'walk') walkOff();
    }
    var anim = null;
    function fly(pos, tgt, ms) {
      stopTours(); var p0 = cam.position.clone(), t0 = ctl.target.clone(), p1 = new THREE(pos[0], pos[1], pos[2]), t1 = new THREE(tgt[0], tgt[1], tgt[2]), st = performance.now(); ms = ms || 1200;
      cancelAnimationFrame(anim);
      (function step(n) { var k = Math.min(1, (n - st) / ms); k = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; cam.position.lerpVectors(p0, p1, k); ctl.target.lerpVectors(t0, t1, k); if (flat) fitDepth(); ctl.update && ctl.update(); redraw(); if (k < 1) anim = requestAnimationFrame(step); })(st);
    }
    ctx.renderer.domElement.addEventListener('pointerdown', function () { cancelAnimationFrame(anim); });

    /* ---------- cuts ---------- */
    var sec = V.section, boxHost = $('[data-boxhost]');
    if (sec && sec.element && boxHost) { boxHost.appendChild(sec.element); sec.element.open = true; var sum = $('summary', sec.element); if (sum) sum.hidden = true; var chk = $('.model-setting', sec.element); if (chk) chk.hidden = true; }
    function clearCuts() {
      if (PC && PC.cut) PC.cut(null);
      if (window.projectPlans) window.projectPlans.show(null); else if (PC && PC.showPlan) PC.showPlan(null);
      if (sec && sec.enable) sec.enable(false); if (boxHost) boxHost.hidden = true;
      ctx.renderer.clippingPlanes = []; press($('[data-cuts]'), $('[data-c="none"]')); press($('[data-plans]') || document.createElement('div'), null); redraw();
    }

    /* ---------- views ---------- */
    var fb = (window.projectModelInfo || {}).focusBounds; if (!fb) { var bb = null; ctx.scene.traverse(function (o) { if (!o.isMesh || !o.geometry || !o.visible) return; var g = o.geometry; if (!g.boundingBox) g.computeBoundingBox(); var b = g.boundingBox.clone().applyMatrix4(o.matrixWorld); bb = bb ? bb.union(b) : b; }); fb = bb ? { min: bb.min.toArray(), max: bb.max.toArray() } : { min: [-50, 0, -50], max: [50, 20, 50] }; }
    var mid = [0, 1, 2].map(function (i) { return (fb.min[i] + fb.max[i]) / 2; });
    var whole = C.overview || stops.filter(function (s) { return /whole/i.test(s[3]); })[0] || (C.layerExact && WALK.fly && WALK.fly[WALK.fly.length - 1]);
    function overview() { setFlat(false); if (whole) fly(whole[1], whole[2]); else V.fit && V.fit(); press($('[data-cam]'), $('[data-v="3d"]')); }
    function view(v) {
      if (v === '3d') { clearCuts(); return overview(); }
      stopTours(); press($('[data-cam]'), $('[data-v="' + v + '"]'));
      if (v === 'top') {
        clearCuts(); setFlat(true); var span = Math.max(fb.max[0] - fb.min[0], fb.max[2] - fb.min[2]) * (PHONE ? 1.1 : .8), d = span / Math.tan(FLAT * Math.PI / 360) / 2 / Math.min(1, cam.aspect || 1);
        fly([mid[0], mid[1] + d, mid[2] + d * 1e-4], mid, 900); return;
      }
      // elevation: the page's own elevation planes cut away whatever stands in front; then the flat lens squares it up
      if (PC && PC.elevation) { if (sec && sec.enable) sec.enable(false); if (boxHost) boxHost.hidden = true; window.projectControls.elevation(v); }
      var e = ELV[v]; if (!e) return; var c0 = e.ctr, half = Math.tan(FLAT * Math.PI / 360), aspect = cam.aspect || 1.5;
      var dist = Math.max((e.w * .55) / (half * aspect), (e.h * .7) / half);
      cam.fov = FLAT; flat = true; cam.position.set(c0[0] + e.dir[0] * dist, c0[1], c0[2] + e.dir[2] * dist); ctl.target.set(c0[0], c0[1], c0[2]); fitDepth(); ctl.update && ctl.update(); redraw();
      press($('[data-cuts]'), $('[data-c="none"]'));
    }
    $('[data-cam]').addEventListener('click', function (e) { var b = e.target.closest('[data-v]'); if (b) view(b.dataset.v); });
    $('[data-cuts]').addEventListener('click', function (e) {
      var b = e.target.closest('[data-c]'); if (!b) return; var c = b.dataset.c; stopTours();
      if (c === 'none') { clearCuts(); return; }
      clearCuts(); press($('[data-cuts]'), b); setFlat(false); press($('[data-cam]'), $('[data-v="3d"]'));
      if (c === 'box') { if (sec && sec.enable) { boxHost.hidden = false; sec.enable(true); } return; }
      if (PC) PC.cut(+c);
    });
    var plansEl = $('[data-plans]');
    if (plansEl) plansEl.addEventListener('click', function (e) {
      var b = e.target.closest('[data-pl]'); if (!b) return; stopTours(); var i = +b.dataset.pl, was = b.getAttribute('aria-pressed') === 'true';
      clearCuts(); if (was) { overview(); return; }
      press(plansEl, b); setFlat(true); if (window.projectPlans) window.projectPlans.show(i); else if (PC && PC.showPlan) PC.showPlan(i); fitDepth(); press($('[data-cam]'), $('[data-v="top"]'));
    });

    if (!BUILD.length && Array.isArray(P.layers)) { BUILD = P.layers.filter(keepL); $('[data-blist]').innerHTML = blistHTML(); }
    /* ---------- pulled apart ---------- */
    var groups = BUILD.map(function (l) { return { l: l, re: C.layerExact ? new RegExp('^' + l.re + '_') : new RegExp(l.re, 'i'), meshes: [] }; });
    var NEVER = /$^/, canopyRe = C.canopy ? new RegExp(C.canopy) : NEVER;
    var roofRe = C.roofs ? new RegExp(C.roofs) : NEVER, LIFE = C.life || [];
    function nameOf(o) { for (var p = o; p; p = p.parent) if (p.name && p.name !== 'Scene' && !/^(root|scene)$/i.test(p.name)) return p.name; return ''; }
    function hit(re, o) { if (C.layerExact) return re.test(nameOf(o)); for (var p = o; p; p = p.parent) if (p.name && re.test(p.name)) return true; return false; }
    function collect() {
      groups.forEach(function (g) { g.meshes = []; g.canopy = []; });
      var canopies = [], roofs = [], roofMats = new Set();
      scene.traverse(function (o) {
        if (!o.isMesh && !o.isLineSegments) return; var n = nameOf(o); if (!n) return;
        if (roofRe.test(n)) { roofs.push(o); [].concat(o.material || []).forEach(function (m) { if (m && !(o.userData && o.userData.skEdge)) roofMats.add(m); }); }
        if (canopyRe.test(n)) { canopies.push(o); groups.forEach(function (g) { if (hit(g.re, o)) g.canopy.push(o); }); return; }
        groups.forEach(function (g) { if (hit(g.re, o)) g.meshes.push(o); });
      });
      return { canopies: canopies, roofs: roofs, roofMats: roofMats };
    }
    var SET = collect(); setTimeout(function () { SET = collect(); }, 4000);
    if (groups.filter(function (g) { return g.meshes.length; }).length < 2) { $('[data-exp]').hidden = true; $('[data-expk]').hidden = true; }
    if (!groups.length) { $('[data-blist]').previousElementSibling.hidden = true; } // sketch lines and replaced roofs arrive a little later
    var apart = 0, orig = new Map();
    function centerOf(g) {
      if (g.center) return g.center; var mn = [Infinity, Infinity, Infinity], mx = [-Infinity, -Infinity, -Infinity];
      g.meshes.forEach(function (o) { if (o.userData && o.userData.skEdge) return; var gm = o.geometry; if (!gm) return; if (!gm.boundingBox) gm.computeBoundingBox(); var bb = gm.boundingBox; if (!bb) return; o.updateMatrixWorld(true);
        [[bb.min.x, bb.min.y, bb.min.z], [bb.max.x, bb.max.y, bb.max.z]].forEach(function (p) { var v = new THREE(p[0], p[1], p[2]).applyMatrix4(o.matrixWorld); mn[0] = Math.min(mn[0], v.x); mn[1] = Math.min(mn[1], v.y); mn[2] = Math.min(mn[2], v.z); mx[0] = Math.max(mx[0], v.x); mx[1] = Math.max(mx[1], v.y); mx[2] = Math.max(mx[2], v.z); }); });
      return g.center = { c: [(mn[0] + mx[0]) / 2, (mn[1] + mx[1]) / 2, (mn[2] + mx[2]) / 2], min: mn, max: mx };
    }
    function moveTo(t) {
      groups.forEach(function (g) {
        var c = centerOf(g); if (!isFinite(c.c[0])) return; var d = new THREE((c.c[0] - mid[0]) * .55 * t, 22 * t, (c.c[2] - mid[2]) * .55 * t);
        g.meshes.concat(g.canopy).forEach(function (o) {
          if (!orig.has(o)) orig.set(o, o.position.clone()); var p0 = orig.get(o);
          if (!o.parent) return; o.parent.updateMatrixWorld(true);
          var inv = o.parent.matrixWorld.clone().invert(), a = new THREE(0, 0, 0).applyMatrix4(inv), b2 = d.clone().applyMatrix4(inv);
          o.position.copy(p0).add(b2.sub(a)); o.updateMatrix(); o.updateMatrixWorld(true);
        });
      });
      LIFE.forEach(function (n) { var o = scene.getObjectByName(n); if (o) o.visible = t > 0 ? false : siteOn.life; });
      redraw();
    }
    $('[data-exp]').addEventListener('click', function (e) {
      var b = e.target.closest('[data-e]'); if (!b) return; press($('[data-exp]'), b); var to = +b.dataset.e, from = apart, st = performance.now(); apart = to;
      if (to) { clearCuts(); overview(); }
      (function step(n) { var k = Math.min(1, (n - st) / 800); k = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; moveTo(from + (to - from) * k); if (k < 1) requestAnimationFrame(step); })(st);
    });

    /* ---------- layers ---------- */
    var siteOn = { canopy: true, ctx: true, life: true, roofs: true }, bOn = BUILD.map(function () { return true; }), seeThrough = false;
    function applyVis() {
      groups.forEach(function (g, i) { g.meshes.forEach(function (o) { o.visible = bOn[i] && !(seeThrough && roofRe.test(nameOf(o))) && (siteOn.roofs || !roofRe.test(nameOf(o))) && edgeOk(o); }); });
      SET.canopies.forEach(function (o) { o.visible = siteOn.canopy && edgeOk(o); });
      SET.roofs.forEach(function (o) { if (canopyRe.test(nameOf(o))) return; var g = groups.filter(function (g) { return hit(g.re, o); })[0]; var on = siteOn.roofs && !seeThrough && (!g || bOn[groups.indexOf(g)]); o.visible = on && edgeOk(o); });
      var sel = document.getElementById('pp-context'); if (sel && sel.value !== (siteOn.ctx ? 'solid' : 'hidden')) { sel.value = siteOn.ctx ? 'solid' : 'hidden'; sel.dispatchEvent(new Event('change')); }
      LIFE.forEach(function (n) { var o = scene.getObjectByName(n); if (o) o.visible = siteOn.life && !apart; });
      redraw();
    }
    // a sketch outline only shows where the current look draws outlines
    function edgeOk(o) { if (!(o.userData && o.userData.skEdge)) return true; var m = window.sketchStyle && window.sketchStyle.mode(); return m && m !== 'realistic'; }
    $('[data-blist]').addEventListener('click', function (e) {
      var t = e.target.closest('[data-b]');
      if (t) { var i = +t.dataset.b; bOn[i] = !bOn[i]; t.setAttribute('aria-pressed', String(bOn[i])); applyVis(); return; }
      var f = e.target.closest('[data-fly]'); if (!f) return; var g = groups[+f.dataset.fly], k = +f.dataset.fly;
      if (!bOn[k]) { bOn[k] = true; $('[data-b="' + k + '"]').setAttribute('aria-pressed', 'true'); applyVis(); }
      var c = centerOf(g); if (!isFinite(c.c[0])) return; var r = Math.max(c.max[0] - c.min[0], c.max[2] - c.min[2], 20) * .85 + 15;
      var dir = cam.position.clone().sub(ctl.target); dir.y = 0; if (dir.lengthSq() < 1) dir.set(.6, 0, .8); dir.normalize();
      setFlat(false); press($('[data-cam]'), $('[data-v="3d"]'));
      fly([c.c[0] + dir.x * r, c.c[1] + r * .7, c.c[2] + dir.z * r], c.c); if (PHONE) open(null);
    });
    $$('[data-s]').forEach(function (t) { t.addEventListener('click', function () { var k = t.dataset.s; siteOn[k] = !siteOn[k]; t.setAttribute('aria-pressed', String(siteOn[k])); applyVis(); }); });
    $('[data-all]').addEventListener('click', function () { bOn = bOn.map(function () { return true; }); Object.keys(siteOn).forEach(function (k) { siteOn[k] = true; }); $$('.nd-list .tg').forEach(function (x) { x.setAttribute('aria-pressed', 'true'); }); applyVis(); });

    /* ---------- style ---------- */
    $('[data-looks]').addEventListener('click', function (e) { var b = e.target.closest('[data-m]'); if (!b || !window.sketchStyle) return; press($('[data-looks]'), b); window.sketchStyle.setMode(b.dataset.m); setTimeout(applyVis, 60); });
    // Full view: roofs drawn from both sides, so they read from above as well as below; See-through lifts them off
    function setRoofSides() { SET.roofMats.forEach(function (m) { m.side = 2; m.needsUpdate = true; }); redraw(); }
    setRoofSides(); setTimeout(function () { setRoofSides(); applyVis(); }, 4200);
    $('[data-see]').addEventListener('click', function (e) { var b = e.target.closest('[data-sv]'); if (!b) return; press($('[data-see]'), b); seeThrough = b.dataset.sv === 'see'; applyVis(); });
    var stat = $('[data-stat]'), info = window.projectModelInfo || {};
    function showStat(fps) { stat.textContent = (/light\.|phone/.test(info.glb || '') ? 'Phone model' : 'Full-detail model') + ' · ' + Math.round((info.triangles || 0) / 1000) + 'k triangles' + (fps ? ' · ' + fps + ' frames a second' : ''); }
    showStat(); var fr = 0, t0 = performance.now(); ctl.addEventListener('change', function () { fr++; var n = performance.now(); if (n - t0 > 1000) { if (fr > 5 && $('.nd-sheet[data-p="style"]').classList.contains('on')) showStat(Math.round(fr * 1000 / (n - t0))); fr = 0; t0 = n; } });

    /* ---------- tour ---------- */
    var W = window.projectWalk, player = $('.nd-player'), line = $('[data-line]'), fill = $('[data-fill]'), poll = 0;
    function drawMarks() { $$('.nd-mk', line).forEach(function (x) { x.remove(); }); var s = W.state(); (s.markers || []).forEach(function (m) { var i = document.createElement('button'); i.type = 'button'; i.className = 'nd-mk'; i.title = m.label; i.style.left = (100 * m.t / (s.total || 1)) + '%'; i.addEventListener('click', function (ev) { ev.stopPropagation(); W.seek(m.t); }); line.appendChild(i); }); }
    function syncPlayer() {
      var s = W.state(); var on = s.playing || s.preparing; player.hidden = !on; $$('[data-tour]').forEach(function (b) { b.classList.toggle('on', on && ((s.mode === 'fly') === (b.dataset.tour === 'fly'))); });
      if (!on) { clearInterval(poll); poll = 0; return; }
      $('[data-mode]').textContent = s.mode === 'fly' ? 'FLY-THROUGH' : 'WALK-THROUGH';
      var lab = '', ms = s.markers || []; ms.forEach(function (m) { if (s.t >= m.t - .01) lab = m.label; }); $('[data-lab]').textContent = s.preparing ? 'Finding the way…' : (lab || 'Starting');
      fill.style.width = (100 * s.t / (s.total || 1)) + '%'; $('[data-pp]').textContent = s.paused ? '▶' : '❚❚'; $('[data-pp]').setAttribute('aria-label', s.paused ? 'Play' : 'Pause'); $('[data-spd]').textContent = (s.speed || 1) + 'x';
      if ($$('.nd-mk', line).length !== ms.length) drawMarks();
    }
    W.onChange(function () { syncPlayer(); if (!poll) poll = setInterval(syncPlayer, 250); });
    $$('[data-tour]').forEach(function (b) { b.addEventListener('click', function () { clearCuts(); setFlat(false); if (apart) $('[data-e="0"]').click(); var s = W.state(); if (s.playing) W.stop(false); if (b.dataset.tour === 'fly') W.startFly(); else W.start(); syncPlayer(); if (!poll) poll = setInterval(syncPlayer, 250); }); });
    $('[data-pp]').addEventListener('click', function () { W.pause(); syncPlayer(); });
    $('[data-stop]').addEventListener('click', function () { W.stop(false); syncPlayer(); });
    $('[data-spd]').addEventListener('click', function () { var s = W.state(); W.setSpeed((s.speed || 1) === 1 ? 2 : 1); syncPlayer(); });
    line.addEventListener('click', function (e) { var r = line.getBoundingClientRect(), s = W.state(); W.seek((e.clientX - r.left) / r.width * (s.total || 0)); syncPlayer(); });
    $('[data-stops]').addEventListener('click', function (e) { var b = e.target.closest('[data-stop-i]'); if (!b) return; var s = stops[+b.dataset.stopI]; clearCuts(); setFlat(false); press($('[data-stops]'), b); press($('[data-cam]'), $('[data-v="3d"]')); fly(s[1], s[2], 1600); });
    /* ---------- walking tour: the bar grows walking controls while you walk ---------- */
    var walkBtn = $('[data-a="walk"]'), walkbar = $('.nd-walkbar'), held = {};
    function key(code, down) { if (!!held[code] === down) return; held[code] = down; dispatchEvent(new KeyboardEvent(down ? 'keydown' : 'keyup', { code: code, key: code, bubbles: true })); }
    function setFree(on) {
      walkBtn.setAttribute('aria-pressed', String(on)); walkbar.hidden = !on; document.body.classList.toggle('nd-walking', on);
      if (!on) { Object.keys(held).forEach(function (c) { key(c, false); }); $('[data-run]').setAttribute('aria-pressed', 'false'); }
    }
    function walkOn() {
      var s = W.state(); if (s.playing) W.stop(false); clearCuts(); setFlat(false); if (apart) $('[data-e="0"]').click(); open(null);
      var b = document.getElementById('walk-button'); if (b) b.click(); setFree(true);
    }
    function walkOff() { var b = document.getElementById('orbit-button'); setFree(false); if (b) b.click(); }
    walkBtn.addEventListener('click', function () { if (walkBtn.getAttribute('aria-pressed') === 'true') walkOff(); else walkOn(); });
    $('[data-wexit]').addEventListener('click', walkOff);
    $('[data-wstart]').addEventListener('click', function () { var b = document.getElementById('walk-button'); if (b) b.click(); });
    $('[data-run]').addEventListener('click', function () { var r = this, on = r.getAttribute('aria-pressed') !== 'true'; r.setAttribute('aria-pressed', String(on)); key('ShiftLeft', on); });
    $$('[data-key]').forEach(function (b) {
      var c = b.dataset.key, down = function (e) { e.preventDefault(); b.classList.add('on'); key(c, true); }, up = function () { b.classList.remove('on'); key(c, false); };
      b.addEventListener('pointerdown', down); ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { b.addEventListener(ev, up); });
    });
    // Esc inside the viewer also leaves walking: keep the bar in step with the viewer's own mode
    setInterval(function () { var w = V.mode && V.mode() === 'walk'; if (!w && walkBtn.getAttribute('aria-pressed') === 'true') setFree(false); }, 400);

    /* ---------- north arrow: points to north as the view turns ---------- */
    var EL = (window.projectControls.elevations || {}).n, north = EL ? [EL.dir[0], EL.dir[2]] : [0, -1], arrow = $('.nd-band .aw-n-rot'), lastA = null;
    function turnArrow() {
      var fx = ctl.target.x - cam.position.x, fz = ctl.target.z - cam.position.z;
      if (V.mode && V.mode() === 'walk') { var d = new THREE(0, 0, -1).applyQuaternion(cam.quaternion); fx = d.x; fz = d.z; }
      if (Math.abs(fx) + Math.abs(fz) < 1e-6) return;
      var a = Math.round(Math.atan2(north[0] * -fz + north[1] * fx, north[0] * fx + north[1] * fz) * 180 / Math.PI);
      if (a !== lastA) { lastA = a; arrow.style.transform = 'rotate(' + a + 'deg)'; }
    }
    ctl.addEventListener('change', turnArrow); setInterval(turnArrow, 300); turnArrow();
    // the elevation and section name the page shows at the top of the screen: move it above the bar
    $$('body > div').forEach(function (d) { if (d.style.position === 'fixed' && d.style.top === '18px' && d.style.left === '50%') d.classList.add('nd-elabel'); });

    /* ---------- key plan: where you are, shown during the guided tour and the walking tour ---------- */
    var KP = PLANS.map(function (pl) { return pl; }), kpEl = document.createElement('figure'); kpEl.className = 'nd-key'; kpEl.hidden = true;
    kpEl.innerHTML = '<figcaption><span class="nd-k">Key plan</span><b data-kl></b><button type="button" data-kmin aria-label="Make the key plan smaller">–</button></figcaption><svg data-ks role="img" aria-label="Key plan: the pink dot is you, the cone is where you look"></svg>';
    document.body.appendChild(kpEl);
    var ks = $('[data-ks]', kpEl), cur = -1, NS = 'http://www.w3.org/2000/svg', youG, cone, dot, marks;
    function el(n, a) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); return e; }
    function size(i, cb) { var im = new Image(); im.onload = function () { cb(im.naturalWidth, im.naturalHeight); }; im.src = KP[i].img; }
    var dims = [];
    function usePlan(i) {
      if (i === cur || !KP[i]) return; cur = i; var pl = KP[i];
      var draw = function (w, h) {
        dims[i] = [w, h]; var H = Math.round(1000 * h / w); ks.setAttribute('viewBox', '0 0 1000 ' + H); ks.textContent = '';
        ks.appendChild(el('image', { href: pl.img, x: 0, y: 0, width: 1000, height: H }));
        marks = el('g', { class: 'nd-kmarks' }); ks.appendChild(marks);
        (WALK.fly || []).forEach(function (f, n) { var q = toPlan(f[1][0], f[1][2]); if (!q) return; var g = el('g', { transform: 'translate(' + q[0] + ',' + q[1] + ')' }); g.appendChild(el('circle', { r: 26 })); var t = el('text', { y: 9 }); t.textContent = n + 1; g.appendChild(t); marks.appendChild(g); });
        youG = el('g', {}); cone = el('path', { class: 'nd-kcone' }); dot = el('circle', { class: 'nd-kdot', r: 22 }); youG.appendChild(cone); youG.appendChild(dot); ks.appendChild(youG);
        $('[data-kl]', kpEl).textContent = pl.name; place();
      };
      if (dims[i]) draw(dims[i][0], dims[i][1]); else size(i, draw);
    }
    function toPlan(x, z) {
      var pl = KP[cur], d = dims[cur]; if (!pl || !d) return null; var H = 1000 * d[1] / d[0];
      var u = (x - pl.tl[0]) / (pl.tr[0] - pl.tl[0]), v = (z - pl.tl[1]) / (pl.bl[1] - pl.tl[1]);
      if (u < -.02 || u > 1.02 || v < -.02 || v > 1.02) return null; return [u * 1000, v * H];
    }
    var fwd = new THREE(0, 0, -1);
    function place() {
      if (!youG) return; var q = toPlan(cam.position.x, cam.position.z);
      youG.style.display = q ? '' : 'none'; if (!q) return;
      var d = fwd.set(0, 0, -1).applyQuaternion(cam.quaternion), pl = KP[cur], sx = 1000 / (pl.tr[0] - pl.tl[0]), sz = (1000 * dims[cur][1] / dims[cur][0]) / (pl.bl[1] - pl.tl[1]);
      var a = Math.atan2(d.z * sz, d.x * sx), r = 150, w = .5;
      cone.setAttribute('d', 'M0 0 L' + (Math.cos(a - w) * r).toFixed(1) + ' ' + (Math.sin(a - w) * r).toFixed(1) + ' A' + r + ' ' + r + ' 0 0 1 ' + (Math.cos(a + w) * r).toFixed(1) + ' ' + (Math.sin(a + w) * r).toFixed(1) + ' Z');
      youG.setAttribute('transform', 'translate(' + q[0].toFixed(1) + ',' + q[1].toFixed(1) + ')');
    }
    // which floor: the upper plan once the eye is above the upper floor
    function pickPlan() { var y = cam.position.y, best = 0; for (var i = 1; i < KP.length; i++) if (y > KP[i].floor + .5 && KP[i].floor >= KP[best].floor && (C.layerExact ? y < KP[i].floor + 6 : true)) best = i; return best; }
    function keyTick() {
      var s = W.state(), on = !!(s.playing || s.preparing) || document.body.classList.contains('nd-walking');
      kpEl.hidden = !on || !KP.length; document.body.classList.toggle('nd-keyon', !kpEl.hidden); if (kpEl.hidden) return;
      usePlan(pickPlan()); marks && marks.style && (marks.style.display = s.mode === 'fly' || s.playing ? '' : 'none'); place();
    }
    setInterval(keyTick, 120);
    $('[data-kmin]', kpEl).addEventListener('click', function () { var m = kpEl.classList.toggle('min'); this.textContent = m ? '+' : '–'; this.setAttribute('aria-label', m ? 'Make the key plan bigger' : 'Make the key plan smaller'); });

    /* ---------- reset ---------- */
    function reset() { if (!coach.hidden) return; stopTours(); clearCuts(); if (apart) $('[data-e="0"]').click(); $$('[data-stops] button').forEach(function (x) { x.removeAttribute('aria-pressed'); }); overview(); }
    $('[data-a="reset"]').addEventListener('click', reset);
    addEventListener('keydown', function (e) { if (/input|textarea|select/i.test(e.target.tagName)) return; if ((e.key === 'r' || e.key === 'R') && !(V.mode && V.mode() === 'walk')) reset(); if (e.key === 'Escape') open(null); });

    applyVis();
  }
})();
