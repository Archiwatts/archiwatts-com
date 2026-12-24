// The website's own navigation in Hidden Gems City: the same side rail as the 3D project pages (portfolio-assets/site-rail.js and
// site-rail.css: logo tile, Architecture with its categories and the 3D projects, Graphic Design, Art, About & Contact), and on
// phones the same chrome as the 3D project pages (portfolio-assets/mobile-nav-c.css): the top bar with the "Menu" pill whose list is
// the site navigation, and the bottom tab bar with a slide-up sheet. In the city the tabs are Orbit, Walk, Projects (fly to a project)
// and Controls (view, ride, figure, help, unstick, city map, graphics, time of day, season, cut). On phones the game's own button
// row and project panel are replaced by these, and every game panel is placed between the two bars so nothing covers anything else.
// Phone layout = any touch device (pointer: coarse: phones, tablets, big phones held sideways) or any window 900 px wide or less.
// On a computer the rail folds away to a logo tab while you are on foot (tap the tab to open it), and is full in orbit.
(function () {
  if (/[?&]embed=1\b/.test(location.search)) return;   // inside the site's game window (game/window.html): the page around it has the nav
  var ROOT = new URL('../', document.currentScript ? document.currentScript.src : location.href).href, V = '?v=13';
  var COARSE = matchMedia('(pointer:coarse)').matches;
  var PH = '(max-width:900px),(pointer:coarse)';                                                   // the phone layout
  var LAND = '(max-width:900px) and (max-height:500px),(pointer:coarse) and (max-height:500px)';   // a phone held sideways
  var DESK = '(min-width:901px) and (pointer:fine)';                                               // a computer: the side rail
  var link = function (href) { var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; document.head.appendChild(l); };
  // the shared stylesheets switch to the phone chrome at 900 px; on a touch device they are read here and given the touch condition too
  // (the files themselves are shared with every other page and stay as they are)
  var css = function (href) {
    if (!COARSE) return link(href);
    fetch(href).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); }).then(function (t) {
      t = t.replace(/@media\s*\(max-width:\s*900px\)((?:\s*and\s*\([^)]*\))*)/g, function (m, more) { return '@media (max-width:900px)' + more + ',(pointer:coarse)' + more; })
           .replace(/@media\s*\(min-width:\s*901px\)/g, '@media ' + DESK);
      var s = document.createElement('style'); s.textContent = t; document.head.appendChild(s);
    }).catch(function () { link(href); });
  };
  link('https://fonts.googleapis.com/css2?family=Jost:wght@400;500;600;700&family=Roboto+Mono:wght@400;500&display=swap');
  css(ROOT + 'portfolio-assets/mobile-nav-c.css');
  css(ROOT + 'portfolio-assets/aw-system.css?v=ln3');   // the sheet index's look (the rail and the phone "Sheets" list), as on the 3D pages
  css(ROOT + 'portfolio-assets/site-rail.css' + V);
  var BAR = 'calc(78px + env(safe-area-inset-bottom,0px))';   // height of the bottom tab bar
  var CH = 'var(--cmpw)*.1154';                                 // height of the compass ribbon (1040 x 120 canvas)
  var st = document.createElement('style');
  st.textContent = '#portfolio-rail{position:fixed;left:0;top:0;bottom:0;z-index:70;box-sizing:border-box}' +
    '#aw-rail-tab{display:none;position:fixed;left:12px;top:12px;z-index:72;width:44px;height:56px;padding:6px;box-sizing:border-box;place-items:center;background:#26242a;border:1px solid #4d4953;border-radius:8px;cursor:pointer}' +
    '#aw-rail-tab svg{width:100%;height:100%;display:block}' +
    '@media ' + DESK + '{body.has-rail #list,body.has-rail #ghObj,body.has-rail #ghBars,body.has-rail #ghCall,body.has-rail #ghTravel{margin-left:var(--sr-w)}' +
    // on foot the rail folds to a logo tab; the tab opens it over the city, a click outside folds it again
    '#portfolio-rail{transition:transform .22s ease,visibility .22s}' +
    'body.rail-min:not(.rail-open) #portfolio-rail{transform:translateX(-100%);visibility:hidden}' +
    'body.rail-min #aw-rail-tab{display:grid}body.rail-open #aw-rail-tab{left:calc(var(--sr-w) + 8px)}' +
    'body.has-rail.rail-min :is(#ghObj,#ghBars,#ghCall,#ghTravel){margin-left:60px}}' +
    '@media ' + PH + '{#portfolio-rail,body #portfolio-rail.aw-rail,#aw-rail-tab{display:none!important}' +
    'body.has-rail{--mmb:' + BAR + ';--gtop:68px;--cmpw:min(720px,calc(100vw - 40px))}' +
    'body.has-rail #gh{top:var(--gtop)}' +
    // the game's own button row and project panel live in the bottom bar and its sheet on phones
    'body.has-rail #modes,body.has-rail #gmOrbit{display:none!important}' +
    // stacked under the compass: the objective chip (hud.js), then the "You found" bar, then the trick combo
    'body.has-rail #found,body.has-rail #leave,body.has-rail #load.chip{top:calc(var(--gtop) + 62px + ' + CH + ')!important;bottom:auto!important;max-width:calc(100vw - 24px);z-index:5}' +
    'body.has-rail #found{left:12px!important;right:12px!important;transform:none!important;justify-content:space-between;box-sizing:border-box}body.has-rail #found button{white-space:nowrap}' +
    'body.has-rail #gmCombo{top:calc(var(--gtop) + 136px + ' + CH + ')!important}' +
    'body.has-rail #card{top:auto!important;bottom:calc(var(--mmb) + 10px)!important;left:12px!important;right:12px!important;width:auto!important;z-index:5}' +
    'body.has-rail #hud.side{top:calc(var(--gtop) + 8px)!important;bottom:calc(var(--mmb) + 8px)!important;left:8px!important;right:8px!important;width:auto!important}' +
    'body.has-rail #hud.bottom{bottom:calc(var(--mmb) + 8px)!important}' +
    'body.has-rail #welcome{bottom:calc(var(--mmb) + 12px)!important;z-index:5;max-height:calc(100dvh - var(--gtop) - var(--mmb) - 32px);overflow:auto;box-sizing:border-box}' +
    'body.has-rail:has(#welcome:not([hidden])) :is(#gmTouch,#found,#ghNext){display:none!important}' +
    'body.has-rail:has(#hud:not([hidden])) :is(#found,#gmTouch,#ghReticle,#gmSpeed,#ghNext){display:none!important}' +   // a project file is open: nothing on top of it
    'body.has-rail #gmSpeed{left:12px!important;transform:none!important;bottom:calc(var(--mmb) + 8px)!important}' +
    // help and the figure chooser: between the two bars, with nothing of the run on top of them
    'body.has-rail #gmHelp{top:calc(var(--gtop) + 8px);bottom:auto;transform:translateX(-50%);max-height:calc(100dvh - var(--gtop) - var(--mmb) - 16px)}' +
    'body.has-rail:has(#gmHelp:not([hidden])) :is(#found,#ghNext,#gmTouch,#gmCombo),body.has-rail:has(#gmPick:not([hidden])) :is(#found,#ghNext,#gmTouch){display:none!important}' +
    // touch controls: stacked on the right above the tab bar (thumb reach), the move stick on the left
    'body.has-rail #gmTouch #gmZone{bottom:var(--mmb);height:50vh}' +
    'body.has-rail #gmTouch #gmJump{right:16px;bottom:calc(var(--mmb) + 18px);width:80px!important;height:80px!important}' +
    'body.has-rail #gmTouch #gmLow{right:108px;bottom:calc(var(--mmb) + 10px);width:60px;height:60px}' +
    'body.has-rail #gmTouch #gmCam{right:24px;bottom:calc(var(--mmb) + 114px);width:56px;height:56px}' +
    'body.has-rail #gmTouch #gmRide{right:96px;bottom:calc(var(--mmb) + 92px);width:56px;height:56px}' +
    'body.has-rail #gmTouch #gmTrick{right:100px;bottom:calc(var(--mmb) + 160px);width:60px;height:60px}' +   // above Ride: clear of the move stick
    // the sheet: the city's project list and the game controls, in the site's dark sheet style
    '#mobile-model-chrome .mm-content{padding:6px 16px 18px}' +
    '#mobile-model-chrome .mm-pane[hidden]{display:none!important}' +
    '#mobile-model-chrome #list{position:static!important;display:block!important;width:auto!important;max-height:none!important;background:none!important;border:0!important;padding:0!important;overflow:visible!important;margin:0!important}' +
    '#mobile-model-chrome #list h2{font:700 11px Jost,system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#e6a6bd;margin:14px 0 6px}' +
    '#mobile-model-chrome #list button{display:flex;align-items:center;width:100%;min-height:46px;margin:0 0 6px;padding:0 14px;font:500 14px Jost,system-ui,sans-serif;text-align:left;border:1.5px solid #696571!important;border-radius:10px;background:#292b30!important;color:#f2f0f3!important}' +
    '#mobile-model-chrome #list button.on{background:#f2f0f3!important;color:#1c1b1e!important}' +
    '#mobile-model-chrome .mm-acts{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0}' +
    '#mobile-model-chrome .mm-acts button{min-height:46px;border:1.5px solid #696571;border-radius:10px;background:#292b30;color:#f2f0f3;font:600 13px Jost,system-ui,sans-serif}' +
    '#mobile-model-chrome #ghTools{position:static!important;display:grid!important;gap:12px;background:#2e2c33!important;border:1px solid #4d4953;border-radius:14px;padding:14px!important;clip-path:none!important;font:600 12px Jost,system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#f2f0f3}' +
    '#mobile-model-chrome #ghTools label{display:grid!important;grid-template-columns:72px 1fr 52px!important;align-items:center;gap:10px;min-height:44px}' +
    '#mobile-model-chrome #ghTools select{min-height:44px;font:600 13px Jost,system-ui,sans-serif!important;border-radius:8px}' +
    '#mobile-model-chrome #ghTools input{min-height:36px}' +
    '#mobile-model-chrome .mm-note{margin:10px 2px 0;font:400 12px/1.45 Jost,system-ui,sans-serif;color:#c9c4d0}' +
    '}' +
    // a phone held sideways: tuned for running. Short bars; the objective chip top left, "You found" top right, the combo under the
    // compass in the middle; the buttons sit low on the right beside the (centred) tab bar, the stick takes the left
    '@media ' + LAND + '{' +
    'body.has-rail{--mmb:calc(56px + env(safe-area-inset-bottom,0px));--gtop:55px;--cmpw:40vw}' +
    'body.has-rail #ghNext{left:12px!important;transform:none!important;top:8px!important;max-width:calc(30vw - 20px);white-space:normal!important;font-size:13px}' +
    'body.has-rail #found{top:calc(var(--gtop) + 8px)!important;left:auto!important;right:12px!important;max-width:calc(30vw - 20px)!important;flex-wrap:wrap;gap:6px;padding:8px 10px;font-size:13px}' +
    'body.has-rail #leave,body.has-rail #load.chip{top:calc(var(--gtop) + 16px + ' + CH + ')!important}' +
    'body.has-rail #gmCombo{top:calc(var(--gtop) + 14px + ' + CH + ')!important;max-width:36vw}' +
    'body.has-rail #hud.side{top:calc(var(--gtop) + 6px)!important}' +
    'body.has-rail #gmSpeed{left:50%!important;transform:translateX(-50%)!important;bottom:calc(var(--mmb) + 4px)!important}' +
    'body.has-rail #gmTouch #gmZone{bottom:0;width:42vw;height:calc(100vh - var(--gtop) - 24px)}' +
    'body.has-rail #gmTouch #gmJump{right:18px;bottom:18px;width:76px!important;height:76px!important}' +
    'body.has-rail #gmTouch #gmLow{right:106px;bottom:12px;width:58px;height:58px}' +
    'body.has-rail #gmTouch #gmCam{right:24px;bottom:112px;width:52px;height:52px}' +
    'body.has-rail #gmTouch #gmRide{right:98px;bottom:96px;width:52px;height:52px}' +
    'body.has-rail #gmTouch #gmTrick{right:168px;bottom:64px;width:58px;height:58px}' +
    '}';
  document.head.appendChild(st);
  var phone = matchMedia(PH);
  var put = function () {
    fetch(ROOT + 'game/brand/site-logo.svg').then(function (r) { return r.text(); }).then(function (logo) {
      var rail = document.createElement('aside'); rail.id = 'portfolio-rail';
      rail.innerHTML = '<a href="' + ROOT + 'index.html#arch" aria-label="Home">' + logo + '</a>';
      var tab = document.createElement('button'); tab.id = 'aw-rail-tab'; tab.type = 'button'; tab.setAttribute('aria-label', 'Site menu'); tab.setAttribute('aria-expanded', 'false'); tab.innerHTML = logo;
      var chrome = document.createElement('div'); chrome.id = 'mobile-model-chrome';
      chrome.innerHTML = '<header class="mm-top"><a class="mm-logo" href="' + ROOT + 'index.html#home" aria-label="ArchiWatts welcome page">' + logo + '</a>' +
        '<button class="mm-project" type="button" aria-expanded="false" aria-controls="mm-projects"><span><small>Explore</small><strong>Hidden Gems City</strong></span><span aria-hidden="true">⌄</span></button></header>' +
        '<nav id="mm-projects" class="mm-projects" aria-label="Site" hidden></nav>' +
        '<button class="mm-backdrop" type="button" aria-label="Close" hidden></button>' +
        '<section class="mm-sheet" id="mm-sheet-panel" role="dialog" aria-modal="true" aria-label="City" hidden><header class="mm-sheet-head"><span class="mm-grip" aria-hidden="true"></span><strong class="mm-title">Projects in the city</strong><button class="mm-close" type="button" aria-label="Close">×</button></header>' +
        '<div class="mm-content"><div class="mm-pane" data-pane="projects"><p class="mm-note">Tap a project to fly to it.</p></div>' +
        '<div class="mm-pane" data-pane="controls" hidden><div class="mm-acts"><button type="button" data-proxy="mView">View</button><button type="button" data-proxy="mRide">Ride</button><button type="button" data-proxy="figure">Choose figure</button><button type="button" data-proxy="help">How to play</button>' +
        '<button type="button" data-proxy="map">City map</button><button type="button" data-proxy="unstick">Unstick</button></div></div></div></section>' +
        '<nav class="mm-bottom" aria-label="City controls"><button type="button" data-mm="orbit" aria-pressed="true"><span aria-hidden="true">◉</span>Orbit</button><button type="button" data-mm="walk" aria-pressed="false"><span aria-hidden="true">↟</span>Walk</button>' +
        '<button type="button" data-mm="projects" aria-expanded="false" aria-controls="mm-sheet-panel"><span aria-hidden="true">◇</span>Projects</button><button type="button" data-mm="controls" aria-expanded="false" aria-controls="mm-sheet-panel"><span aria-hidden="true">☰</span>Controls</button></nav>';
      document.body.appendChild(rail); document.body.appendChild(tab); document.body.appendChild(chrome); document.body.classList.add('has-rail');
      var q = function (s) { return chrome.querySelector(s); }, $ = function (id) { return document.getElementById(id); };
      var btn = q('.mm-project'), list = q('.mm-projects'), sheet = q('.mm-sheet'), back = q('.mm-backdrop'), open = '';
      var moved = [];   // [element, placeholder]: the game's project list and graphics panel move into the sheet on phones, back on wider screens
      var adopt = function () {
        if (!phone.matches) return;
        [['list', 'projects'], ['ghTools', 'controls']].forEach(function (p) { var el = $(p[0]); if (!el || chrome.contains(el)) return; var mark = document.createComment(p[0]); el.before(mark);
          var pane = q('[data-pane=' + p[1] + ']'); pane.appendChild(el); moved.push([el, mark]); });
      };
      var release = function () { moved.forEach(function (m) { m[1].after(m[0]); m[1].remove(); }); moved = []; };
      var setSheet = function (kind) {
        open = kind || ''; sheet.hidden = back.hidden = !open; list.hidden = true; btn.setAttribute('aria-expanded', 'false');
        chrome.querySelectorAll('.mm-pane').forEach(function (p) { p.hidden = p.dataset.pane !== open; });
        q('.mm-title').textContent = open === 'controls' ? 'Controls' : 'Projects in the city';
        if (open === 'controls') chrome.querySelectorAll('[data-proxy]').forEach(function (b) { var src = $(b.dataset.proxy); if (src) b.textContent = src.textContent; });
        sync();
      };
      // the rail on a computer: folded to the logo tab while on foot
      var setOpen = function (o) { document.body.classList.toggle('rail-open', o); tab.setAttribute('aria-expanded', String(o)); };
      tab.addEventListener('click', function () { setOpen(!document.body.classList.contains('rail-open')); });
      document.addEventListener('pointerdown', function (e) { if (document.body.classList.contains('rail-open') && !rail.contains(e.target) && !tab.contains(e.target)) setOpen(false); }, true);
      var sync = function () {
        var W = window.__world, mode = W && W.mode ? W.mode : 'orbit';
        q('[data-mm=orbit]').setAttribute('aria-pressed', String(mode === 'orbit' && !open)); q('[data-mm=walk]').setAttribute('aria-pressed', String(mode === 'walk' && !open));
        q('[data-mm=projects]').setAttribute('aria-expanded', String(open === 'projects')); q('[data-mm=controls]').setAttribute('aria-expanded', String(open === 'controls'));
        var min = !phone.matches && mode === 'walk';
        if (min !== document.body.classList.contains('rail-min')) { document.body.classList.toggle('rail-min', min); if (!min) setOpen(false); }
      };
      btn.addEventListener('click', function () { var show = list.hidden; setSheet(''); list.hidden = !show; btn.setAttribute('aria-expanded', String(show)); });
      q('.mm-close').onclick = back.onclick = function () { setSheet(''); };
      q('[data-mm=orbit]').onclick = function () { setSheet(''); var b = $('mOrbit'); if (b) b.click(); };
      q('[data-mm=walk]').onclick = function () { setSheet(''); var b = $('mWalk'); if (b) b.click(); };
      q('[data-mm=projects]').onclick = function () { adopt(); setSheet(open === 'projects' ? '' : 'projects'); };
      q('[data-mm=controls]').onclick = function () { adopt(); setSheet(open === 'controls' ? '' : 'controls'); };
      chrome.querySelectorAll('[data-proxy]').forEach(function (b) { b.onclick = function () {
        var k = b.dataset.proxy, W = window.__world;
        if (k === 'figure') { setSheet(''); var p = $('gmPick'); if (p) p.hidden = false; return; }
        if (k === 'help') { setSheet(''); var h = $('gmHelp'); if (h) h.hidden = false; return; }
        if (k === 'map') { setSheet(''); if (W && W.openMap) W.openMap(); return; }
        if (k === 'unstick') { setSheet(''); if (W && W.mode !== 'walk') { var w = $('mWalk'); if (w) w.click(); } else if (W && W.game) W.game.respawn('Back to your last footing.'); return; }   // stuck on a roof or in a corner: back to the last safe footing
        var src = $(k); if (src) { src.click(); b.textContent = src.textContent; } }; });
      chrome.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('#list button')) setTimeout(function () { setSheet(''); }, 0); });   // a project was picked: the camera flies there
      var down; q('.mm-sheet-head').addEventListener('pointerdown', function (e) { down = e.clientY; });
      q('.mm-sheet-head').addEventListener('pointerup', function (e) { if (down !== undefined && e.clientY - down > 40) setSheet(''); down = undefined; });   // swipe the sheet down to close it
      [rail, tab, chrome].forEach(function (el) { ['keydown', 'pointerdown', 'wheel'].forEach(function (t) { el.addEventListener(t, function (e) { e.stopPropagation(); }); }); });   // the navigation never steers the game
      phone.addEventListener('change', function () { if (phone.matches) adopt(); else { setSheet(''); release(); } sync(); });
      window.__siteBar = { open: function (kind) { if (!phone.matches) return false; adopt(); setSheet(kind); return true; } };   // the objective chip (hud.js) opens the project list
      adopt(); setInterval(function () { adopt(); sync(); }, 400);   // the graphics panel arrives with the HUD, a moment after the page
      // builds the links exactly as on every other page: aw-nav.js (the sheet index, window.AW) first, then site-rail.js fills the rail and the phone list
      var add = function (src, then) { var s = document.createElement('script'); s.src = src; if (then) s.onload = s.onerror = then; document.body.appendChild(s); };
      add(ROOT + 'portfolio-assets/aw-nav.js?v=ln3', function () { add(ROOT + 'portfolio-assets/site-rail.js?v=ln1'); });
    });
  };
  if (document.body) put(); else document.addEventListener('DOMContentLoaded', put);
})();
