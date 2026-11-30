/* ArchiWatts sheet index: the one navigation for every page.
   The site reads as a drawing set. Every page is a sheet with a number (A-101 Hive), and the menu is the sheet index.
   - SHEETS below is the single list of pages. Static pages carry the same markup pre-rendered (tools/build-nav.py in the
     scratchpad reads this list), so the nav never rebuilds itself after load; this script only wires the phone menu.
   - The 3D pages (site-rail.js, mobile-nav-c.js) and the home page (home.js) build their nav from AW.links() at run time.
   Hrefs are relative to the site root. Keep the JSON between the SHEETS markers valid: the build script parses it. */
(function () {
  var SHEETS = /*SHEETS*/[
    {"no": "A-000", "t": "Architecture", "href": "index.html#arch", "kids": [
      {"no": "A-001", "t": "Interactive projects", "href": "interactive/index.html"},
      {"no": "A-002", "t": "New collections", "href": "latest-additions.html"},
      {"no": "A-100", "t": "Studies & Experiments", "href": "index.html#arch/studies", "kids": [
        {"no": "A-101", "t": "Hive", "href": "Hive/story.html", "models": [["Hive", "Hive/Hive.html"]]},
        {"no": "A-102", "t": "Phalanstery", "href": "Phalanstery/story.html", "models": [["Phalanstery", "Phalanstery/Phalanstery.html"]]},
        {"no": "A-103", "t": "Tranquil River", "href": "Tranquil-River/story.html", "models": [["Tranquil River", "Tranquil-River/Tranquil-River.html"]]},
        {"no": "A-104", "t": "Net Zero School", "href": "Net-Zero-School/story.html", "models": [["Net Zero School", "Net-Zero-School/Net-Zero-School.html"]]},
        {"no": "A-105", "t": "North Beach Youth Center", "href": "projects/north-beach-youth-center/index.html", "models": [["North Beach Youth Center", "interactive/north-beach-youth-center/index.html"]]},
        {"no": "A-106", "t": "Venice Apartments", "href": "projects/venice-redesign/index.html", "models": [["Venice Apartments", "interactive/venice-apartments/index.html"]]},
        {"no": "A-107", "t": "Allure Waterways", "href": "projects/allure-of-the-sea/index.html", "models": [["Allure Waterways", "interactive/allure-waterways/index.html"]]},
        {"no": "A-108", "t": "Museum of Emotions", "href": "projects/museum-of-emotions/index.html", "models": [["Museum of Emotions", "interactive/museum-of-emotions/index.html"]]},
        {"no": "A-109", "t": "Wheels on Water", "href": "projects/wheels-on-water/index.html", "models": [["Wheels on Water", "interactive/wheels-on-water/index.html"]]},
        {"no": "A-110", "t": "A Moment in Monument", "href": "projects/winter-station-2027/index.html", "models": [["A Moment in Monument", "interactive/winter-station-2027/index.html"]]},
        {"no": "A-111", "t": "London Vertical Farm", "href": "London-Vertical-Farm/story.html", "models": [["London Vertical Farm 1", "interactive/london-vertical-farm-v1/index.html"], ["London Vertical Farm 2", "interactive/london-vertical-farm-v2/index.html"]]},
        {"no": "A-112", "t": "Computational Design Studies", "href": "projects/computational-design-studies/index.html"},
        {"no": "A-113", "t": "Early Studies", "href": "Early-Studies/index.html"}
      ]},
      {"no": "A-200", "t": "Drafting", "href": "galleries/drafting.html", "kids": [
        {"no": "A-201", "t": "Cantilever Barn", "href": "projects/cantilever-barn/index.html", "models": [["Cantilever Barn", "interactive/east-tennessee-cantilever-barn/index.html"]]},
        {"no": "A-202", "t": "UBC Tallwood House", "href": "galleries/drafting.html#project-ubc-tallwood-house"},
        {"no": "A-203", "t": "Redfox Commons", "href": "galleries/drafting.html#project-redfox-commons"}
      ]},
      {"no": "A-300", "t": "Consulting Work", "href": "galleries/practice.html", "kids": [
        {"no": "A-301", "t": "Design360", "href": "galleries/practice.html#project-design360"}
      ]},
      {"no": "A-400", "t": "Renders", "href": "galleries/renders.html"},
      {"no": "A-500", "t": "Models & Fabrication", "href": "galleries/fabrication.html", "kids": [
        {"no": "A-501", "t": "Table X", "href": "galleries/fabrication.html#project-table-x"},
        {"no": "A-502", "t": "Standing Desk", "href": "galleries/fabrication.html#project-standing-desk"}
      ]},
      {"no": "A-600", "t": "Architectural Portfolio", "href": "galleries/portfolio.html"}
    ]},
    {"no": "C-001", "t": "Hidden Gems City", "href": "game/index.html", "tag": "New"},
    {"no": "G-001", "t": "Graphic Design", "href": "graphic-design/index.html", "kids": [
      {"no": "G-101", "t": "Husk of a Star", "href": "graphic-design/artist-book.html"}
    ]},
    {"no": "X-001", "t": "Art", "href": "https://archiwatts-art.me/", "ext": true},
    {"no": "I-001", "t": "About & Contact", "href": "index.html#about"}
  ]/*END*/;

  var me = document.currentScript;
  var ROOT = me && me.src ? me.src.replace(/portfolio-assets\/aw-nav\.js.*$/, '') : '';

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function walk(list, fn, parents) { parents = parents || []; list.forEach(function (s) { fn(s, parents); if (s.kids) walk(s.kids, fn, parents.concat([s])); }); }
  function all() { var out = []; walk(SHEETS, function (s, p) { out.push({ s: s, parents: p }); }); return out; }
  function models() { var out = []; walk(SHEETS, function (s) { (s.models || []).forEach(function (m) { out.push({ name: m[0], href: m[1], sheet: s }); }); }); return out; }
  function byNo(no) { var hit = null; walk(SHEETS, function (s, p) { if (s.no === no) hit = { s: s, parents: p }; }); return hit; }

  /* where am I: the page path relative to the site root ("Hive/story.html"), matched to a sheet or a 3D model */
  function relPath() {
    var root = ROOT ? new URL(ROOT, location.href).pathname : '/';
    var p = decodeURI(location.pathname.replace(/\\/g, '/'));
    if (p.indexOf(decodeURI(root)) === 0) p = p.slice(decodeURI(root).length);
    if (p === '' || /\/$/.test(p)) p += 'index.html';
    return p;
  }
  function locate(rel) {
    rel = rel || relPath();
    var cur = null, model = null;
    walk(SHEETS, function (s) { if (!cur && s.href.indexOf('#') < 0 && s.href === rel) cur = s.no; });
    models().forEach(function (m) { if (!model && m.href === rel) { model = m.href; cur = m.sheet.no; } });
    return { no: cur, model: model };
  }

  /* the sheet index as <ul class="aw-links">. o.root: path prefix to the site root; o.no: the current sheet;
     o.model: the current 3D model href (the model page is marked inside its project's sheet); o.home: on the home page
     (index.html#x becomes #x, with data-r / data-c for its router). The output must match build-nav.py's render(). */
  function links(o) {
    o = o || {};
    var root = o.root != null ? o.root : ROOT, here = o.no ? byNo(o.no) : null;
    var path = {}; if (here) { here.parents.forEach(function (p) { path[p.no] = 1; }); path[here.s.no] = 1; }
    function href(s) {
      if (s.ext) return s.href;
      if (o.home && s.href.indexOf('index.html#') === 0) return s.href.slice(10);
      return root + s.href;
    }
    function item(s, depth) {
      var isHere = here && here.s.no === s.no && !o.model, onPath = !!path[s.no];
      var attrs = '', h = href(s);
      if (o.home && h === '#arch') attrs += ' data-r="arch"';
      if (o.home && h === '#about') attrs += ' data-r="about"';
      if (o.home && /^#arch\//.test(h)) attrs += ' data-c="' + h.slice(6) + '"';
      if (s.ext) attrs += ' rel="noopener"';
      if (isHere) attrs += ' aria-current="page"';
      var cls = 'aw-l' + depth + (onPath ? ' aw-path' : '') + (s.kids ? ' aw-has' : '');
      var html = '<li class="' + cls + '"><a href="' + esc(h) + '"' + attrs + '><span class="aw-no">' + esc(s.no) + '</span><span class="aw-t">' + esc(s.t) + (s.ext ? ' ↗' : '') + '</span>' + (s.tag ? '<em class="aw-tag">' + esc(s.tag) + '</em>' : '') + '</a>';
      if (o.model && here && here.s.no === s.no) html += modelBlock(s, root);
      if (s.kids) html += '<ul class="aw-sub">' + s.kids.map(function (k) { return item(k, depth + 1); }).join('') + '</ul>';
      return html + '</li>';
    }
    function modelBlock(s) {
      var list = models(), i = -1; list.forEach(function (m, k) { if (m.href === o.model) i = k; });
      if (i < 0) return '';
      var prev = list[(i + list.length - 1) % list.length], next = list[(i + 1) % list.length];
      return '<div class="aw-model"><a class="aw-model-now" href="' + esc(root + list[i].href) + '" aria-current="page"><span class="aw-no">3D</span><span class="aw-t">' + esc(list[i].name) + '</span></a>' +
        '<div class="aw-step"><span class="aw-count">' + (i + 1) + ' / ' + list.length + '</span>' +
        '<a href="' + esc(root + prev.href) + '" rel="prev" aria-label="Previous 3D model: ' + esc(prev.name) + '" title="' + esc(prev.name) + '">‹ Prev</a>' +
        '<a href="' + esc(root + next.href) + '" rel="next" aria-label="Next 3D model: ' + esc(next.name) + '" title="' + esc(next.name) + '">Next ›</a></div></div>';
    }
    return '<ul class="aw-links">' + SHEETS.map(function (s) { return item(s, 1); }).join('') + '</ul>';
  }

  /* every 3D model as a list (the project switcher on the 3D pages' phone menu) */
  function modelList(o) {
    o = o || {}; var root = o.root != null ? o.root : ROOT;
    return '<ul class="aw-models" aria-label="3D models">' + models().map(function (m) {
      return '<li><a href="' + esc(root + m.href) + '"' + (m.href === o.model ? ' aria-current="page"' : '') + '><span class="aw-no">' + esc(m.sheet.no) + '</span><span class="aw-t">' + esc(m.name) + '</span></a></li>';
    }).join('') + '</ul>';
  }

  /* phone menu: the rail's "Sheets" button opens the index as a sheet below the top bar */
  function setOpen(rail, open) {
    rail.classList.toggle('aw-open', open);
    document.documentElement.classList.toggle('aw-lock', open);
    var b = rail.querySelector('.aw-menu'); if (b) { b.setAttribute('aria-expanded', String(open)); b.textContent = open ? 'Close' : 'Sheets'; }
  }
  function close() { document.querySelectorAll('.aw-rail.aw-open').forEach(function (r) { setOpen(r, false); }); }
  function wire() {
    document.querySelectorAll('.aw-rail').forEach(function (rail) {
      if (rail.dataset.awWired) return; rail.dataset.awWired = '1';
      var b = rail.querySelector('.aw-menu');
      if (b) b.addEventListener('click', function () { setOpen(rail, !rail.classList.contains('aw-open')); });
      rail.addEventListener('click', function (e) { if (e.target.closest('.aw-index a')) setOpen(rail, false); });
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return; var open = document.querySelector('.aw-rail.aw-open'); if (!open) return;
    setOpen(open, false); var b = open.querySelector('.aw-menu'); if (b) b.focus();
  });
  var mq = window.matchMedia ? matchMedia('(max-width:900px)') : null;
  if (mq && mq.addEventListener) mq.addEventListener('change', function () { if (!mq.matches) close(); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire); else wire();

  window.AW = { SHEETS: SHEETS, ROOT: ROOT, links: links, modelList: modelList, models: models, locate: locate, byNo: byNo, all: all, wire: wire, close: close, setOpen: setOpen, esc: esc };
})();
