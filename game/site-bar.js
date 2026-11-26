// The website's own navigation in Hidden Gems City: the same side rail as the 3D project pages (portfolio-assets/site-rail.js and
// site-rail.css: logo tile, Architecture with its categories and the 3D projects, Graphic Design, Art, About & Contact), and on
// phones the same chrome as the 3D project pages (portfolio-assets/mobile-nav-c.css): the top bar with the "Menu" pill whose list is
// the site navigation, and the bottom tab bar with a slide-up sheet. In the city the tabs are Orbit, Walk, Projects (fly to a project)
// and Controls (view, ride, figure, graphics, time of day, season, cut). On phones the game's own button row and project panel are
// replaced by these, and every game panel is placed between the two bars so nothing covers anything else.
(function () {
  var ROOT = new URL('../', document.currentScript ? document.currentScript.src : location.href).href, V = '?v=13';
  var css = function (href) { var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; document.head.appendChild(l); };
  css('https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;700&display=swap');
  css(ROOT + 'portfolio-assets/mobile-nav-c.css');
  css(ROOT + 'portfolio-assets/site-rail.css' + V);
  var BAR = 'calc(78px + env(safe-area-inset-bottom,0px))';   // height of the bottom tab bar
  var st = document.createElement('style');
  st.textContent = '#portfolio-rail{position:fixed;left:0;top:0;bottom:0;z-index:70;box-sizing:border-box}' +
    '@media (min-width:901px){body.has-rail #list,body.has-rail #ghObj,body.has-rail #ghBars,body.has-rail #ghCall,body.has-rail #ghTravel{margin-left:var(--sr-w)}}' +
    '@media (max-width:900px){#portfolio-rail{display:none!important}' +
    'body.has-rail{--mmb:' + BAR + '}' +
    'body.has-rail #gh{top:68px}' +
    // the game's own button row and project panel live in the bottom bar and its sheet on phones
    'body.has-rail #modes,body.has-rail #gmOrbit{display:none!important}' +
    'body.has-rail #found,body.has-rail #leave,body.has-rail #load.chip{top:124px!important;bottom:auto!important;max-width:calc(100vw - 24px);z-index:5}' +
    'body.has-rail #found{left:12px!important;right:12px!important;transform:none!important;justify-content:space-between;box-sizing:border-box}body.has-rail #found button{white-space:nowrap}' +
    'body.has-rail #card{top:auto!important;bottom:calc(var(--mmb) + 10px)!important;left:12px!important;right:12px!important;width:auto!important;z-index:5}' +
    'body.has-rail #hud.side{top:76px!important;bottom:calc(var(--mmb) + 8px)!important;left:8px!important;right:8px!important;width:auto!important}' +
    'body.has-rail #hud.bottom{bottom:calc(var(--mmb) + 8px)!important}' +
    'body.has-rail #welcome{bottom:calc(var(--mmb) + 12px)!important;z-index:5;max-height:calc(100dvh - 76px - var(--mmb) - 24px);overflow:auto;box-sizing:border-box}' +
    'body.has-rail:has(#welcome:not([hidden])) #gmTouch{display:none!important}' +
    'body.has-rail:has(#hud:not([hidden])) :is(#found,#gmTouch,#ghReticle,#gmSpeed){display:none!important}' +   // a project file is open: nothing on top of it
    'body.has-rail #gmSpeed{left:12px!important;transform:none!important;bottom:calc(var(--mmb) + 8px)!important}' +
    // touch controls: stacked on the right above the tab bar, the move stick on the left
    'body.has-rail #gmTouch #gmZone{bottom:var(--mmb);height:50vh}' +
    'body.has-rail #gmTouch #gmJump{right:16px;bottom:calc(var(--mmb) + 18px);width:80px!important;height:80px!important}' +
    'body.has-rail #gmTouch #gmLow{right:108px;bottom:calc(var(--mmb) + 10px);width:60px;height:60px}' +
    'body.has-rail #gmTouch #gmCam{right:24px;bottom:calc(var(--mmb) + 114px);width:56px;height:56px}' +
    'body.has-rail #gmTouch #gmRide{right:96px;bottom:calc(var(--mmb) + 92px);width:56px;height:56px}' +
    'body.has-rail #gmTouch #gmTrick{right:180px;bottom:calc(var(--mmb) + 20px)}' +
    // the sheet: the city's project list and the game controls, in the site's dark sheet style
    '#mobile-model-chrome .mm-content{padding:6px 16px 18px}' +
    '#mobile-model-chrome .mm-pane[hidden]{display:none!important}' +
    '#mobile-model-chrome #list{position:static!important;display:block!important;width:auto!important;max-height:none!important;background:none!important;border:0!important;padding:0!important;overflow:visible!important;margin:0!important}' +
    '#mobile-model-chrome #list h2{font:700 11px Archivo,system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#e6a6bd;margin:14px 0 6px}' +
    '#mobile-model-chrome #list button{display:flex;align-items:center;width:100%;min-height:46px;margin:0 0 6px;padding:0 14px;font:500 14px Archivo,system-ui,sans-serif;text-align:left;border:1.5px solid #696571!important;border-radius:10px;background:#292b30!important;color:#f2f0f3!important}' +
    '#mobile-model-chrome #list button.on{background:#f2f0f3!important;color:#1c1b1e!important}' +
    '#mobile-model-chrome .mm-acts{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0}' +
    '#mobile-model-chrome .mm-acts button{min-height:46px;border:1.5px solid #696571;border-radius:10px;background:#292b30;color:#f2f0f3;font:600 13px Archivo,system-ui,sans-serif}' +
    '#mobile-model-chrome #ghTools{position:static!important;display:grid!important;gap:12px;background:#2e2c33!important;border:1px solid #4d4953;border-radius:14px;padding:14px!important;clip-path:none!important;font:600 12px Archivo,system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#f2f0f3}' +
    '#mobile-model-chrome #ghTools label{display:grid!important;grid-template-columns:72px 1fr 52px!important;align-items:center;gap:10px;min-height:40px}' +
    '#mobile-model-chrome #ghTools select{min-height:40px;font:600 13px Archivo,system-ui,sans-serif!important;border-radius:8px}' +
    '#mobile-model-chrome #ghTools input{min-height:32px}' +
    '#mobile-model-chrome .mm-note{margin:10px 2px 0;font:400 12px/1.45 Archivo,system-ui,sans-serif;color:#c9c4d0}' +
    '}';
  document.head.appendChild(st);
  var phone = matchMedia('(max-width:900px)');
  var put = function () {
    fetch(ROOT + 'game/brand/site-logo.svg').then(function (r) { return r.text(); }).then(function (logo) {
      var rail = document.createElement('aside'); rail.id = 'portfolio-rail';
      rail.innerHTML = '<a href="' + ROOT + 'index.html#arch" aria-label="Home">' + logo + '</a>';
      var chrome = document.createElement('div'); chrome.id = 'mobile-model-chrome';
      chrome.innerHTML = '<header class="mm-top"><a class="mm-logo" href="' + ROOT + 'index.html#home" aria-label="ArchiWatts welcome page">' + logo + '</a>' +
        '<button class="mm-project" type="button" aria-expanded="false" aria-controls="mm-projects"><span><small>Explore</small><strong>Hidden Gems City</strong></span><span aria-hidden="true">⌄</span></button></header>' +
        '<nav id="mm-projects" class="mm-projects" aria-label="Site" hidden></nav>' +
        '<button class="mm-backdrop" type="button" aria-label="Close" hidden></button>' +
        '<section class="mm-sheet" id="mm-sheet-panel" role="dialog" aria-modal="true" aria-label="City" hidden><header class="mm-sheet-head"><span class="mm-grip" aria-hidden="true"></span><strong class="mm-title">Projects in the city</strong><button class="mm-close" type="button" aria-label="Close">×</button></header>' +
        '<div class="mm-content"><div class="mm-pane" data-pane="projects"><p class="mm-note">Tap a project to fly to it.</p></div>' +
        '<div class="mm-pane" data-pane="controls" hidden><div class="mm-acts"><button type="button" data-proxy="mView">View</button><button type="button" data-proxy="mRide">Ride</button><button type="button" data-proxy="figure">Choose figure</button><button type="button" data-proxy="help">How to play</button></div></div></div></section>' +
        '<nav class="mm-bottom" aria-label="City controls"><button type="button" data-mm="orbit" aria-pressed="true"><span aria-hidden="true">◉</span>Orbit</button><button type="button" data-mm="walk" aria-pressed="false"><span aria-hidden="true">↟</span>Walk</button>' +
        '<button type="button" data-mm="projects" aria-expanded="false" aria-controls="mm-sheet-panel"><span aria-hidden="true">◇</span>Projects</button><button type="button" data-mm="controls" aria-expanded="false" aria-controls="mm-sheet-panel"><span aria-hidden="true">☰</span>Controls</button></nav>';
      document.body.appendChild(rail); document.body.appendChild(chrome); document.body.classList.add('has-rail');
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
      var sync = function () {
        var W = window.__world, mode = W && W.mode ? W.mode : 'orbit';
        q('[data-mm=orbit]').setAttribute('aria-pressed', String(mode === 'orbit' && !open)); q('[data-mm=walk]').setAttribute('aria-pressed', String(mode === 'walk' && !open));
        q('[data-mm=projects]').setAttribute('aria-expanded', String(open === 'projects')); q('[data-mm=controls]').setAttribute('aria-expanded', String(open === 'controls'));
      };
      btn.addEventListener('click', function () { var show = list.hidden; setSheet(''); list.hidden = !show; btn.setAttribute('aria-expanded', String(show)); });
      q('.mm-close').onclick = back.onclick = function () { setSheet(''); };
      q('[data-mm=orbit]').onclick = function () { setSheet(''); var b = $('mOrbit'); if (b) b.click(); };
      q('[data-mm=walk]').onclick = function () { setSheet(''); var b = $('mWalk'); if (b) b.click(); };
      q('[data-mm=projects]').onclick = function () { adopt(); setSheet(open === 'projects' ? '' : 'projects'); };
      q('[data-mm=controls]').onclick = function () { adopt(); setSheet(open === 'controls' ? '' : 'controls'); };
      chrome.querySelectorAll('[data-proxy]').forEach(function (b) { b.onclick = function () {
        var k = b.dataset.proxy;
        if (k === 'figure') { setSheet(''); var p = $('gmPick'); if (p) p.hidden = false; return; }
        if (k === 'help') { setSheet(''); var h = $('gmHelp'); if (h) h.hidden = false; return; }
        var src = $(k); if (src) { src.click(); b.textContent = src.textContent; } }; });
      chrome.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('#list button')) setTimeout(function () { setSheet(''); }, 0); });   // a project was picked: the camera flies there
      var down; q('.mm-sheet-head').addEventListener('pointerdown', function (e) { down = e.clientY; });
      q('.mm-sheet-head').addEventListener('pointerup', function (e) { if (down !== undefined && e.clientY - down > 40) setSheet(''); down = undefined; });   // swipe the sheet down to close it
      [rail, chrome].forEach(function (el) { ['keydown', 'pointerdown', 'wheel'].forEach(function (t) { el.addEventListener(t, function (e) { e.stopPropagation(); }); }); });   // the navigation never steers the game
      phone.addEventListener('change', function () { if (phone.matches) adopt(); else { setSheet(''); release(); } });
      adopt(); setInterval(function () { adopt(); sync(); }, 400);   // the graphics panel arrives with the HUD, a moment after the page
      var s = document.createElement('script'); s.src = ROOT + 'portfolio-assets/site-rail.js?v=8'; document.body.appendChild(s);   // builds the links exactly as on every other page
    });
  };
  if (document.body) put(); else document.addEventListener('DOMContentLoaded', put);
})();
