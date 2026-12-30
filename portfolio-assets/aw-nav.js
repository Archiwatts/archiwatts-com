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
      {"no": "A-100", "t": "Project Stories", "href": "index.html#arch/stories", "kids": [
        {"no": "A-101", "t": "A Moment in Monument", "href": "projects/winter-station-2027/index.html", "models": [["A Moment in Monument", "interactive/winter-station-2027/index.html"]]},
        {"no": "A-102", "t": "Net Zero School", "href": "Net-Zero-School/story.html", "models": [["Net Zero School", "Net-Zero-School/Net-Zero-School.html"]]},
        {"no": "A-103", "t": "Hive", "href": "Hive/story.html", "models": [["Hive", "Hive/Hive.html"]]},
        {"no": "A-104", "t": "Tranquil River", "href": "Tranquil-River/story.html", "models": [["Tranquil River", "Tranquil-River/Tranquil-River.html"]]},
        {"no": "A-105", "t": "Venice Apartments", "href": "projects/venice-redesign/index.html", "models": [["Venice Apartments", "interactive/venice-apartments/index.html"]]},
        {"no": "A-106", "t": "North Beach Youth Center", "href": "projects/north-beach-youth-center/index.html", "models": [["North Beach Youth Center", "interactive/north-beach-youth-center/index.html"]]},
        {"no": "A-107", "t": "Museum of Emotions", "href": "projects/museum-of-emotions/index.html", "models": [["Museum of Emotions · v.1", "interactive/museum-of-emotions/index.html"], ["Museum of Emotions · v.2", "interactive/museum-of-emotions/study-2.html"], ["Museum of Emotions · v.3", "interactive/museum-of-emotions/study-3.html"]]},
        {"no": "A-108", "t": "London Vertical Farm", "href": "London-Vertical-Farm/story.html", "models": [["London Vertical Farm · v.1", "interactive/london-vertical-farm-v1/index.html"], ["London Vertical Farm · v.2", "interactive/london-vertical-farm-v2/index.html"]]},
        {"no": "A-109", "t": "Allure Waterways", "href": "projects/allure-of-the-sea/index.html", "models": [["Allure Waterways", "interactive/allure-waterways/index.html"]]},
        {"no": "A-110", "t": "Wheels on Water", "href": "projects/wheels-on-water/index.html", "models": [["Wheels on Water", "interactive/wheels-on-water/index.html"]]},
        {"no": "A-111", "t": "Phalanstery", "href": "Phalanstery/story.html", "models": [["Phalanstery", "Phalanstery/Phalanstery.html"]]},
        {"no": "A-112", "t": "Computational Design Studies", "href": "projects/computational-design-studies/index.html"},
        {"no": "A-113", "t": "Early Studies", "href": "Early-Studies/index.html"}
      ]},
      {"no": "A-200", "t": "Drafting", "href": "galleries/drafting.html", "kids": [
        {"no": "A-201", "t": "Twin Gable House", "href": "galleries/drafting.html#project-house-01"},
        {"no": "A-202", "t": "Open Court Villa", "href": "galleries/drafting.html#project-house-02"},
        {"no": "A-203", "t": "Three Roofs House", "href": "galleries/drafting.html#project-house-03"},
        {"no": "A-204", "t": "Pool Terrace House", "href": "galleries/drafting.html#project-house-04"},
        {"no": "A-205", "t": "Tower Condo", "href": "galleries/drafting.html#project-house-05"},
        {"no": "A-206", "t": "Palmetto Series", "href": "galleries/drafting.html#project-house-06"},
        {"no": "A-207", "t": "Construction Details", "href": "galleries/drafting.html#project-construction-details"},
        {"no": "A-208", "t": "Cantilever Barn", "href": "galleries/drafting.html#project-cantilever-barn", "models": [["Cantilever Barn", "interactive/east-tennessee-cantilever-barn/index.html"]]},
        {"no": "A-209", "t": "UBC Tallwood House", "href": "galleries/drafting.html#project-ubc-tallwood-house"},
        {"no": "A-210", "t": "Redfox Commons", "href": "galleries/drafting.html#project-redfox-commons"}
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
    {"no": "S-001", "t": "Services", "href": "services/index.html", "tag": "Hire", "kids": [
      {"no": "S-101", "t": "Floor plans", "href": "services/index.html#floor-plans"},
      {"no": "S-102", "t": "As-built drawings", "href": "services/index.html#as-builts"},
      {"no": "S-103", "t": "Renderings", "href": "services/index.html#renderings"},
      {"no": "S-104", "t": "3D walkthroughs", "href": "services/walkthrough.html"},
      {"no": "S-105", "t": "Space planning", "href": "services/index.html#space-planning"},
      {"no": "S-106", "t": "Revit & 3D modeling", "href": "services/index.html#modeling"},
      {"no": "S-107", "t": "Interactive 3D for the web", "href": "services/index.html#web-3d"},
      {"no": "S-108", "t": "Presentation boards", "href": "services/index.html#boards"}
    ]},
    {"no": "C-001", "t": "Hidden Gems City", "href": "game/window.html", "tag": "New"},
    {"no": "C-002", "t": "Liminal Spaces", "href": "liminal-spaces/index.html", "tag": "New"},
    {"no": "G-001", "t": "Graphic Design", "href": "graphic-design/index.html", "kids": [
      {"no": "G-101", "t": "Husk of a Star", "href": "graphic-design/artist-book.html"}
    ]},
    {"no": "X-001", "t": "Art", "href": "https://archiwatts-art.me/", "ext": true},
    {"no": "I-001", "t": "About & Contact", "href": "index.html#about", "kids": [{"no": "I-002", "t": "Guestbook", "href": "guest-book/index.html"}, {"no": "I-003", "t": "Photography", "href": "photography/index.html"}]}
  ]/*END*/;
  /* versions of one project ("X · v.1", "X · v.2") share one line in the menu; the version buttons are on the pages (owner, 2026-12-24) */
  function oneLine(l) {
    var out = [], by = {};
    l.forEach(function (m) { var n = m.name.replace(/ · v\.\d+$/, ''); if (n !== m.name && by[n]) { by[n].hrefs.push(m.href); return; } m = { name: n, href: m.href, hrefs: [m.href], sheet: m.sheet }; by[n] = m; out.push(m); });
    return out;
  }
  /* A-001 Interactive projects: its list is every 3D model in the index, in sheet order (owner, 2026-12-14) */
  (function () {
    var hub = null, list = [];
    (function w(l) { l.forEach(function (s) { if (s.no === 'A-001') hub = s; oneLine((s.models || []).map(function (m) { return { name: m[0], href: m[1] }; })).forEach(function (m) { list.push({ no: s.no, t: m.name, href: m.href, m3d: 1, hrefs: m.hrefs }); }); if (s.kids) w(s.kids); }); })(SHEETS);
    if (hub && !hub.kids) hub.kids = list;
  })();

  var me = document.currentScript;
  var ROOT = me && me.src ? me.src.replace(/portfolio-assets\/aw-nav(-mockup)?\.js.*$/, '') : '';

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
      var isHere = s.m3d ? s.hrefs.indexOf(o.model) > -1 : (here && here.s.no === s.no && !o.model && !s.m3d), onPath = s.m3d ? isHere : (o.model && depth > 1 ? s.no === 'A-001' : !!path[s.no]); // a 3D page opens Interactive projects only
      var attrs = '', h = s.m3d && isHere ? root + o.model : href(s);
      if (o.home && h === '#arch') attrs += ' data-r="arch"';
      if (o.home && h === '#about') attrs += ' data-r="about"';
      if (o.home && /^#arch\//.test(h)) attrs += ' data-c="' + h.slice(6) + '"';
      if (s.ext) attrs += ' rel="noopener"';
      if (isHere) attrs += ' aria-current="page"';
      var cls = 'aw-l' + depth + (onPath ? ' aw-path' : '') + (s.kids ? ' aw-has' : '');
      var html = '<li class="' + cls + '"><a href="' + esc(h) + '"' + attrs + '><span class="aw-no">' + esc(s.no) + '</span><span class="aw-t">' + esc(s.t) + (s.ext ? ' ↗' : '') + '</span>' + (s.tag ? '<em class="aw-tag">' + esc(s.tag) + '</em>' : '') + '</a>';
      if (o.model && here && here.s.no === s.no && !s.m3d) html += modelBlock(s, root);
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

  /* the pinned "work with me" block under the sheet index: email first, Fiverr second */
  var EMAIL = 'hello@archiwatts.com', FIVERR = 'https://www.fiverr.com/archiwatts';
  function mailto(subject) {
    return 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject || 'Project inquiry') + '&body=' +
      encodeURIComponent('Hi Brandon,\n\nWhat I need:\nWhere (city / property type):\nWhat I have (sketch, PDF, photos, scan, model):\nDeadline:\n\nThanks,\n');
  }
  function cta(o) {
    o = o || {}; var root = o.root != null ? o.root : ROOT;
    return '<div class="aw-cta"><p class="aw-cta-h">Work with me</p>' +
      '<a class="aw-cta-main" href="' + esc(root + 'services/quote.html') + '">Request a quote</a>' +
      '<a class="aw-cta-alt" href="' + esc(FIVERR) + '" rel="noopener" target="_blank">Order on Fiverr<span aria-hidden="true"> ↗</span><span class="aw-sr"> (opens in a new tab)</span></a>' +
      '<a class="aw-cta-more" href="' + esc(root + 'services/index.html') + '">See all services</a></div>';
  }

  /* the Follow box above "work with me": his social accounts (owner, 2026-12-15) */
  var SOCIAL = [
    ['Instagram', 'https://www.instagram.com/archiwatts/', '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>'],
    ['YouTube', 'https://www.youtube.com/@archicentral3886', '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3z" fill="currentColor"/>'],
    ['LinkedIn', 'https://www.linkedin.com/in/archiwatts/', '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.5M12 17v-4a2 2 0 014 0v4M12 10v7"/>'],
    ['Twitch', 'https://www.twitch.tv/archiwatts', '<path d="M4 3h16v11l-4 4h-4l-3 3v-3H5z"/><path d="M11 8v4M15 8v4"/>']
  ];
  function social() {
    return '<div class="aw-soc"><p class="aw-soc-h">Follow</p><div class="aw-soc-icons">' + SOCIAL.map(function (s) {
      return '<a href="' + esc(s[1]) + '" rel="noopener" target="_blank" aria-label="' + s[0] + ' (opens in a new tab)" title="' + s[0] + '">' +
        '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + s[2] + '</svg></a>';
    }).join('') + '</div></div>';
  }

  /* every 3D model as a list (the project switcher on the 3D pages' phone menu) */
  function modelList(o) {
    o = o || {}; var root = o.root != null ? o.root : ROOT;
    return '<ul class="aw-models" aria-label="3D models">' + oneLine(models()).map(function (m) {
      return '<li><a href="' + esc(root + m.href) + '"' + (m.hrefs.indexOf(o.model) > -1 ? ' aria-current="page"' : '') + '><span class="aw-no">' + esc(m.sheet.no) + '</span><span class="aw-t">' + esc(m.name) + '</span></a></li>';
    }).join('') + '</ul>';
  }

  /* phone menu: the rail's "Sheets" button opens the index as a sheet below the top bar */
  function setOpen(rail, open) {
    rail.classList.toggle('aw-open', open);
    document.documentElement.classList.toggle('aw-lock', open);
    var b = rail.querySelector('.aw-menu'); if (b) { b.setAttribute('aria-expanded', String(open)); b.textContent = open ? 'Close' : 'Sheets'; }
  }
  function close() { document.querySelectorAll('.aw-rail.aw-open').forEach(function (r) { setOpen(r, false); }); }
  /* open / closed branches: the branch you are in starts open; a chevron button beside every parent opens or closes its list */
  var togN = 0;
  function toggles(nav) {
    nav.querySelectorAll('li.aw-has').forEach(function (li) {
      if (li.querySelector(':scope>.aw-tog')) return;
      var sub = li.querySelector(':scope>.aw-sub'), a = li.querySelector(':scope>a'); if (!sub || !a) return;
      if (!sub.id) sub.id = 'aw-sub-' + (++togN);
      var open = li.classList.contains('aw-path'), name = (a.querySelector('.aw-t') || a).textContent.trim();
      var b = document.createElement('button'); b.type = 'button'; b.className = 'aw-tog';
      b.setAttribute('aria-controls', sub.id); b.setAttribute('aria-label', name + ': show its sheets');
      function set(v) { b.setAttribute('aria-expanded', String(v)); li.classList.toggle('aw-show', v); li.classList.toggle('aw-shut', !v); }
      li.awSet = set;
      set(open);
      b.addEventListener('click', function (e) {
        e.stopPropagation(); var v = b.getAttribute('aria-expanded') !== 'true';
        if (v) [].forEach.call(li.parentNode.children, function (o) { if (o !== li && o.awSet) o.awSet(false); }); // one open at a time (owner, 2026-12-24)
        set(v);
      });
      a.insertAdjacentElement('afterend', b);
    });
  }
  function wire() {
    document.querySelectorAll('.aw-rail').forEach(function (rail) {
      if (rail.dataset.awWired) return; rail.dataset.awWired = '1';
      // the logo opens the logo reveal welcome page; phones skip that page and land on Home (owner, 2026-12-22)
      var mark = rail.querySelector('.aw-mark'); if (mark) { mark.href = ROOT + 'index.html#welcome'; mark.setAttribute('aria-label', 'ArchiWatts welcome page'); }
      var nav = rail.querySelector('.aw-index');
      if (nav) {
        // pages carry a baked copy of the index; rebuild it from SHEETS so order and numbers always match (owner, 2026-12-08)
        var baked = nav.querySelector('ul.aw-links'); if (baked && !document.querySelector('main section.view')) { var here = locate(); baked.outerHTML = links({ no: here.no, model: here.model }); }
        if (!nav.querySelector('.aw-cta')) nav.insertAdjacentHTML('beforeend', cta());
        var ctaBox = nav.querySelector('.aw-cta'); if (ctaBox && !nav.querySelector('.aw-soc')) ctaBox.insertAdjacentHTML('beforebegin', social());
        // pages saved with the older sidebar: send the quote button to the form and the city to its window
        nav.querySelectorAll('a.aw-cta-main').forEach(function (a) { a.href = ROOT + 'services/quote.html'; a.textContent = 'Request a quote'; });
        // the Cantilever Barn sheet opens its drawing set in the drafting viewer (owner, 2026-12-08)
        nav.querySelectorAll('a[href$="projects/cantilever-barn/index.html"]').forEach(function (a) { a.setAttribute('href', ROOT + 'galleries/drafting.html#project-cantilever-barn'); });
        nav.querySelectorAll('a[href$="game/index.html"]').forEach(function (a) { a.setAttribute('href', a.getAttribute('href').replace(/game\/index\.html$/, 'game/window.html')); });
        toggles(nav);
        // pages that fill the index after load (the home page): add the chevrons to the new items too
        if (window.MutationObserver) new MutationObserver(function () { toggles(nav); }).observe(nav, { childList: true, subtree: true });
      }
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

  window.AW = { SHEETS: SHEETS, ROOT: ROOT, links: links, cta: cta, mailto: mailto, modelList: modelList, models: models, locate: locate, byNo: byNo, all: all, wire: wire, close: close, setOpen: setOpen, esc: esc };
})();


/* sheet header: a title block across the top of every page, mirroring the footer title block (owner, 2026-12-05).
   Sheet number and title are copied from the footer and kept in sync (the home page changes them per view).
   Date and time are the visitor's own, kept live; the north arrow points up or down with the scroll (owner, 2026-12-07). */
(function () {
  var DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function stamp() {
    var d = new Date(), h = d.getHours(), ap = h < 12 ? 'AM' : 'PM';
    return { date: DAYS[d.getDay()] + ' ' + pad(d.getMonth() + 1) + '.' + pad(d.getDate()) + '.' + d.getFullYear(),
             time: ((h % 12) || 12) + ':' + pad(d.getMinutes()) + ' ' + ap };
  }
  // north arrow, AW standard style 1: black outer circle, coral inner ring, heavy shaft to the centre (no N label, owner 2026-12-07)
  var ARROW = '<svg class="aw-north" viewBox="0 0 40 40" aria-hidden="true"><g class="aw-n-rot">' +
    '<circle cx="20" cy="20" r="15" fill="none" stroke="currentColor" stroke-width="2"/>' +
    '<circle cx="20" cy="20" r="12.6" fill="none" stroke="var(--aw-pink,#e0557c)" stroke-width="1.2"/>' +
    '<rect x="18.4" y="1.5" width="3.2" height="18.5" fill="currentColor"/></g></svg>';
  function build() {
    var foot = document.querySelector('.aw-titleblock:not(.aw-tb-top)'), main = document.querySelector('main');
    if (!foot || !main || document.querySelector('.aw-tb-top')) return;
    var s = stamp();
    var cell = function (cls, k, v, key) { return '<div class="' + cls + '"><span class="aw-tb-k">' + k + '</span><span class="aw-tb-v"' + (key ? ' data-tb="' + key + '"' : '') + '>' + v + '</span></div>'; };
    var top = document.createElement('header');
    top.className = 'aw-titleblock aw-tb-top'; top.setAttribute('aria-label', 'Sheet header');
    top.innerHTML = cell('aw-tb-no', 'Sheet', '', 'no') + cell('aw-tb-firm', 'Firm', 'ArchiWatts') + cell('aw-tb-proj', 'Project', '', 't') +
      cell('aw-tb-rev', 'Date', s.date, 'date') + cell('aw-tb-time', 'Time', s.time, 'time') + cell('aw-tb-scale', 'Scale', 'NTS') +
      '<div class="aw-tb-n" title="North arrow: follows your scroll" role="img" aria-label="North arrow">' + ARROW + '</div>';
    var get = function (sel) { var el = foot.querySelector(sel); return el ? el.textContent.trim() : ''; };
    var sync = function () {
      top.querySelector('[data-tb="t"]').textContent = get('.aw-tb-title .aw-tb-v');
      top.querySelector('[data-tb="no"]').textContent = get('.aw-tb-no .aw-tb-v');
    };
    sync();
    if (window.MutationObserver) new MutationObserver(sync).observe(foot, { subtree: true, childList: true, characterData: true });
    main.insertBefore(top, main.firstChild);
    // live date and time: updated on the minute
    var tick = function () { var n = stamp(); [].forEach.call(document.querySelectorAll('[data-tb="date"]'), function (e) { e.textContent = n.date; }); [].forEach.call(document.querySelectorAll('[data-tb="time"]'), function (e) { e.textContent = n.time; }); };
    setTimeout(function () { tick(); setInterval(tick, 60000); }, (60 - new Date().getSeconds()) * 1000);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) tick(); });
    // north arrow: up when scrolling up, down when scrolling down
    var lastY = window.scrollY, spin = 0;
    window.addEventListener('scroll', function () {
      var y = window.scrollY, dy = y - lastY; if (Math.abs(dy) < 4) return; lastY = y;
      var want = dy > 0 ? 180 : 0; if (want !== spin) { spin = want; [].forEach.call(document.querySelectorAll('.aw-n-rot'), function (a) { a.style.transform = 'rotate(' + spin + 'deg)'; }); }
    }, { passive: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();

/* Page header block (owner, 2026-12-07): the bordered header from Services on every page. Big title on the left,
   two info cells and the sheet no. on the right. Built from each page's own eyebrow + h1, so page files stay as they are. */
(function () {
  var INFO = {
    'vHome': ['CS', 'Brandon A. Hernandez · Cover sheet', [['Explore', '3D models & drawings'], ['Based', 'Miami, FL']]],
    'vAbout': ['I-001', 'About & Contact · Miami, FL', [['Practice', 'Architecture, graphics, art'], ['Based', 'Miami, FL · English & Español']]],
    'vArch': ['A-000', 'Architecture · A-001 to A-600', [['Interactive', '5 projects in 3D'], ['Also', 'Drafting, renders, fabrication']]],
    'A-010': [0, 0, [['Years', 'First two years of study'], ['Work', 'Design and representation']]],
    'A-200': [0, 0, [['Sets', '10 drawing sets'], ['Software', 'Revit · AutoCAD']]],
    'A-300': [0, 0, [['Scope', 'Design consulting'], ['Projects', 'Design360']]],
    'A-400': [0, 0, [['Projects', 'Studio, capstone and client work'], ['Format', 'Stills · enlarge any image']]],
    'A-500': [0, 0, [['Scope', 'Furniture and fabrication'], ['Projects', 'Table X · Standing Desk']]],
    'A-600': [0, 0, [['Format', 'Bound books by year'], ['Years', '2020 · 2024']]],
    'G-001': [0, 0, [['Scope', 'Brand, publication, artist book'], ['Tools', 'Illustrator · InDesign · Photoshop']]]
  };
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function sheetNo() { var e = document.querySelector('.aw-titleblock:not(.aw-tb-top) .aw-tb-no .aw-tb-v'); return e ? e.textContent.trim() : ''; }
  function make(scope, key) {
    var h1 = scope.querySelector('h1'); if (!h1 || h1.classList.contains('aw-nohead') || h1.closest('.cd-head') || scope.querySelector('.cd-head') || h1.closest('.model-title')) return;
    var eb = h1.previousElementSibling; if (eb && !/eyebrow|addition-tag/.test(eb.className)) eb = null;
    var no = sheetNo(), cfg = INFO[key] || INFO[no] || [0, 0, null];
    if (cfg[0]) no = cfg[0];
    var path = eb ? eb.textContent.trim().split(/\s*\/\s*/) : [];
    var kick = cfg[1] || (path.length ? path.join(' · ') : 'ArchiWatts');
    var cells = cfg[2] || [['Section', path[path.length - 1] || 'Architecture'], ['Drawn by', 'ArchiWatts · Miami, FL']];
    var hd = document.createElement('header'); hd.className = 'cd-head aw-head';
    hd.innerHTML = '<div><span class="cd-k">' + esc(kick) + '</span></div>' + cells.map(function (c) { return '<div><span class="cd-k">' + esc(c[0]) + '</span><strong>' + esc(c[1]) + '</strong></div>'; }).join('') +
      '<div class="cd-no"><span class="cd-k">Sheet</span><strong>' + esc(no) + '</strong></div>';
    // project pages with a side image (pp-hero): the header spans the full width above the hero
    var hero = h1.closest('.pp-hero'), anchor = hero || h1;
    anchor.parentNode.insertBefore(hd, hero ? hero : (eb || h1));
    var who = h1.nextElementSibling && /rs-who/.test(h1.nextElementSibling.className) ? h1.nextElementSibling : null;
    var SHORT = { 'Architecture, graphics, and art.': 'Architecture, graphics, art', 'New work & project collections': 'New work', 'East Tennessee Cantilever Barn': 'Cantilever Barn',
      'Computational Design Studies': 'Computational Studies', 'Early Studies & Experiments': 'Early Studies', 'Walk through the homes': 'Home walkthrough' };
    var full = h1.textContent.trim(); if (SHORT[full]) { h1.textContent = SHORT[full]; h1.title = full; }
    hd.firstChild.appendChild(h1); if (who) hd.firstChild.appendChild(who);
    if (eb) eb.remove();
  }
  function run() {
    var views = document.querySelectorAll('main section.view');
    if (views.length) { ['vHome', 'vArch', 'vAbout'].forEach(function (id) { var v = document.getElementById(id); if (v) make(v, id); }); return; }
    var main = document.querySelector('main'); if (main) make(main, '');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();

/* keep every header title on one line: step the size down if it would overflow (owner, 2026-12-07) */
(function () {
  function fit() {
    [].forEach.call(document.querySelectorAll('.cd-head h1'), function (h) {
      h.style.removeProperty('font-size'); if (!h.offsetParent) return;
      var px = parseFloat(getComputedStyle(h).fontSize);
      while (h.scrollWidth > h.clientWidth + 1 && px > 16) { px -= 1; h.style.setProperty('font-size', px + 'px', 'important'); }
    });
  }
  var t; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(fit, 120); });
  window.addEventListener('hashchange', function () { setTimeout(fit, 60); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(fit, 0); }); else setTimeout(fit, 0);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
})(); /* site-wide footer copyright and scope notice */ (function () { var NOTICE = '© 2026 Brandon Hernandez / ArchiWatts (Estados De-Dade County L.L.C.). Architectural visualization, 3D modeling, and non-permitted drafting/BIM support only; not licensed architectural services or signed-and-sealed instruments of service.'; function addFooterNotice() { var foot = document.querySelector('.aw-titleblock:not(.aw-tb-top) .aw-tb-legal'); if (!foot || foot.textContent.indexOf('Estados De-Dade County') >= 0) return; var p = document.createElement('div'); p.style.marginTop = '4px'; p.textContent = NOTICE; foot.appendChild(p); var l = document.createElement('div'); l.className = 'aw-tb-links'; l.style.marginTop = '4px'; [['/privacy.html', 'Privacy'], ['/terms.html', 'Terms'], ['/guest-book/rules.html', 'Guestbook rules']].forEach(function (x, i) { if (i) l.appendChild(document.createTextNode(' · ')); var a = document.createElement('a'); a.href = x[0]; a.textContent = x[1]; l.appendChild(a); }); foot.appendChild(l); } if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addFooterNotice); else addFooterNotice(); })();

/* Background static (owner, 2026-12-22), after archiwatts-art.me: warm noise that swells with scrolling, plus a tracking band. Behind the content, never over pictures. */
(function () {
  function go() {
    var b = document.body; if (!b.classList.contains('aw-page') && !b.hasAttribute('data-v')) return; // 3D model pages keep a clean view
    var c = document.createElement('canvas'), band = document.createElement('div'), x = c.getContext('2d'); if (!x) return;
    c.id = 'aw-static'; band.id = 'aw-track'; c.setAttribute('aria-hidden', 'true'); band.setAttribute('aria-hidden', 'true'); b.append(c, band);
    var calm = matchMedia('(prefers-reduced-motion:reduce)').matches, N = 512, t = document.createElement('canvas'); t.width = t.height = N;
    var tx = t.getContext('2d'), d = tx.createImageData(N, N), p = d.data;
    for (var i = 0; i < p.length; i += 4) { var r = Math.random(); p[i] = 246; p[i + 1] = 232; p[i + 2] = 178; p[i + 3] = 255 * r * r * r; }
    tx.putImageData(d, 0, 0);
    var size = function () { c.width = Math.ceil(innerWidth / 2); c.height = Math.ceil(innerHeight / 2); };
    var boost = 0, last = scrollY, y = 20, off;
    var draw = function () {
      if (document.hidden) return;
      x.clearRect(0, 0, c.width, c.height); x.imageSmoothingEnabled = false;
      var ox = Math.random() * N | 0, oy = Math.random() * N | 0;
      for (var a = -ox; a < c.width; a += N) for (var e = -oy; e < c.height; e += N) x.drawImage(t, a, e);
      x.globalAlpha = .3; x.drawImage(t, Math.random() * 340 | 0, Math.random() * 400 | 0, 160, 90, 0, 0, c.width, c.height); x.globalAlpha = 1; // the art site's coarse blocks
      var deep = Math.min(1, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight));
      c.style.setProperty('--static-swell', (.85 + deep * .3 + boost).toFixed(2)); boost = boost < .02 ? 0 : boost * .84;
    };
    size(); draw(); addEventListener('resize', size); setInterval(draw, calm ? 110 : 75);
    addEventListener('scroll', function () {
      var dy = scrollY - last, v = Math.min(80, Math.abs(dy)); last = scrollY; if (calm) return;
      boost = Math.min(.6, boost + v * .008); y = (y + (dy > 0 ? 7 : 93)) % 100; band.style.top = y + '%'; band.style.opacity = Math.min(.9, .25 + v * .01);
      clearTimeout(off); off = setTimeout(function () { band.style.opacity = 0; }, 220);
    }, { passive: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();

/* Sheet viewer thumbnails and fit (owner, 2026-12-22): works beside collection-viewer.js and drafting-page.js, which stay as they are. */
(function () {
  function go() {
    var X = document.getElementById('cwData') || document.getElementById('dpData'), img = document.getElementById('dpImg'), range = document.getElementById('dpRange'), sheet = img && img.closest('.dp-feat .dp-sheet');
    if (!X || !img || !range || !sheet) return;
    var D = JSON.parse(X.textContent), feat = sheet.closest('.dp-feat'), box = document.createElement('nav'), set = null;
    box.className = 'aw-film'; box.setAttribute('aria-label', 'Pages in this set'); sheet.after(box);
    function sync() {
      var src = img.getAttribute('src'), d = set && set.pages.indexOf(src) > -1 && +range.max === set.pages.length ? set : D.find(function (x) { return x.pages && x.pages.indexOf(src) > -1 && +range.max === x.pages.length; }) || D.find(function (x) { return x.pages && x.pages.indexOf(src) > -1; });
      if (!d) return;
      if (d !== set) {
        set = d; box.textContent = ''; box.hidden = d.pages.length < 2;
        d.pages.forEach(function (p, i) {
          var b = document.createElement('button'), m = document.createElement('img'); b.type = 'button'; b.setAttribute('aria-label', 'Page ' + (i + 1) + (d.caps && d.caps[i] ? ', ' + d.caps[i] : ''));
          m.loading = 'lazy'; m.alt = ''; m.src = (d.th || d.pages)[i]; b.append(m);
          b.onclick = function () { range.value = i + 1; range.dispatchEvent(new Event('input', { bubbles: true })); }; box.append(b);
        });
        fit();
      }
      var k = d.pages.indexOf(src);
      [].forEach.call(box.children, function (b, i) { b.classList.toggle('on', i === k); if (i === k) { b.setAttribute('aria-current', 'true'); box.scrollLeft = b.offsetLeft - box.clientWidth / 2 + b.offsetWidth / 2; } else b.removeAttribute('aria-current'); });
    }
    function fit() {
      if (innerWidth < 701) return;
      var top = feat.getBoundingClientRect().top + scrollY, rest = feat.offsetHeight - img.offsetHeight;
      feat.style.setProperty('--sheet-h', Math.max(380, Math.round(innerHeight - top - rest - 8)) + 'px');
    }
    new MutationObserver(sync).observe(img, { attributes: true, attributeFilter: ['src'] }); sync(); fit();
    addEventListener('resize', fit); addEventListener('load', fit); if (document.fonts) document.fonts.ready.then(fit);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();

/* One title block on desktop (owner, 2026-12-23): the sheet strip and the page's own block become one panel.
   Story pages: the strip's cells join the story block's first row, and the strip itself only appears once that row has scrolled away.
   Other pages: the page header's title and cells move into the strip. Phones keep the two blocks apart. */
(function () {
  function go() {
    var top = document.querySelector('.aw-tb-top:not(.nd-tb)'), mq = matchMedia('(min-width:901px)'); if (!top) return;
    var root = document.documentElement, intro = document.querySelector('.hv-intro'), home = document.createComment('story block');
    if (intro) {
      intro.before(home); top.classList.add('aw-tb-late');
      [['2', ['firm']], ['3', ['rev', 'time']], ['4', ['scale', 'n']]].forEach(function (g) {
        var d = document.createElement('div'); d.className = 'aw-tb-x'; d.style.gridColumn = g[0]; d.setAttribute('aria-hidden', 'true'); // the strip already says this to screen readers
        g[1].forEach(function (c) { d.append(top.querySelector('.aw-tb-' + c).cloneNode(true)); }); intro.append(d);
      });
    }
    function heads() { // pages with a header block instead of a story block
      top.querySelectorAll('.aw-tb-c').forEach(function (e) { e.remove(); });
      var h = [].find.call(document.querySelectorAll('main .cd-head'), function (e) { return e.parentNode.getClientRects().length; }), t = h && h.querySelector('h1');
      root.classList.toggle('aw-merged', !!(t && mq.matches && !intro)); if (!t || intro) return;
      var at = top.querySelector('.aw-tb-firm'), name = document.createElement('div'); name.className = 'aw-tb-c aw-tb-name'; name.setAttribute('aria-hidden', 'true');
      name.innerHTML = '<span></span>'; name.firstChild.textContent = t.textContent.trim(); top.querySelector('.aw-tb-no').after(name);
      [].slice.call(h.children, 1).forEach(function (d) { if (d.classList.contains('cd-no')) return; var k = d.querySelector('.cd-k'), v = d.querySelector('strong'); if (!k || !v) return;
        var c = document.createElement('div'); c.className = 'aw-tb-c aw-tb-fact'; c.setAttribute('aria-hidden', 'true'); c.innerHTML = '<span class="aw-tb-k"></span><span class="aw-tb-v"></span>';
        c.firstChild.textContent = k.textContent; c.lastChild.textContent = v.textContent; at.after(c); at = c; });
    }
    function place() { if (intro) { if (mq.matches) top.after(intro); else home.after(intro); } heads(); dispatchEvent(new Event('resize')); }
    var past = function () { root.classList.toggle('aw-past', scrollY > (intro && mq.matches ? 70 : 12)); };
    place(); past(); mq.addEventListener('change', place); addEventListener('scroll', past, { passive: true }); addEventListener('hashchange', function () { setTimeout(heads, 60); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();

/* Section colors (owner, 2026-12-23, version 2): the sheet number picks the color; aw-system.css does the rest. */
(function () {
  function no() { var e = document.querySelector('.aw-titleblock:not(.aw-tb-top) .aw-tb-no .aw-tb-v') || document.querySelector('.nd-tb .aw-tb-no .aw-tb-v'), v = e && e.textContent.trim(); if (v) return v; e = document.querySelector('.aw-rail a[aria-current=page] .aw-no'); return e ? e.textContent.trim() : ''; }
  function set() { var n = no(), k = /^C-002/.test(n) ? 'liminal' : /^C-/.test(n) ? 'city' : /^A-/.test(n) ? 'arch' : /^[SQ]-/.test(n) ? 'services' : /^G-/.test(n) ? 'graphic' : /^I-/.test(n) ? 'about' : 'home'; document.documentElement.dataset.sec = k; }
  function go() { set(); var f = document.querySelector('.aw-titleblock:not(.aw-tb-top)'); if (f && window.MutationObserver) new MutationObserver(set).observe(f, { subtree: true, childList: true, characterData: true }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  addEventListener('load', set);
})();

/* Story pages (owner, 2026-12-23): one row of projects on top, the story in the side panel beside the sheets.
   Long set lists (more than 8) get Sets and Story tabs. Liminal Spaces uses the same layout without the project row. Phones get an All projects picker and the picture first:
   renders fill a tall frame, every drawing and board is shown whole. */
(function () {
  function go() {
    var nav = document.querySelector('.ip-top .ip-tabnav'), ul = nav && nav.querySelector('.ip-tabs'), intro = document.querySelector('.hv-intro'), feat = document.getElementById('ipFeat'), list = feat && feat.querySelector('.ip-list'), X = document.getElementById('cwData'), img = document.getElementById('dpImg');
    if (!intro || !list || !X || !img || !ul && !document.body.classList.contains('aw-liminal')) return;
    document.body.classList.add('aw-story');
    var make = function (tag, cls, text) { var e = document.createElement(tag); e.className = cls; if (text) e.textContent = text; if (tag === 'button') e.type = 'button'; return e; };

    // the story moves out of the title block into the side panel
    var col = make('div', 'st-col'), story = make('section', 'st-story'), body = make('div', 'st-scroll'), tag = intro.querySelector('.hv-tag');
    if (tag) { tag.removeAttribute('id'); tag.remove(); } story.id = 'story'; story.setAttribute('aria-label', 'Story');
    story.append(make('h2', 'st-h', 'Story'), body); ['.hv-q', '.hv-sto', '.hv-facts'].forEach(function (s) { var e = intro.querySelector(s); if (e) body.append(e); });
    list.before(col); col.append(list, story); list.id = list.id || 'stSets';
    var end = function () { body.classList.toggle('more', body.scrollHeight - body.scrollTop - body.clientHeight > 4); if (body.scrollHeight > body.clientHeight + 4) body.tabIndex = 0; else body.removeAttribute('tabindex'); };
    body.addEventListener('scroll', end, { passive: true }); addEventListener('resize', end); addEventListener('load', end); if (document.fonts) document.fonts.ready.then(end);

    var sets = list.querySelectorAll('#ipList > li:not(.ip-grp)').length;
    if (sets > 8) {
      var tabs = make('div', 'st-tabs'), both = [['Sets', list], ['Story', story]].map(function (p, i) { var b = make('button', '', p[0]); if (!i) b.append(make('i', '', String(sets))); b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', p[1].id); b.onclick = function () { pick(i); }; tabs.append(b); return b; });
      var pick = function (n) { col.dataset.tab = n ? 'story' : 'sets'; both.forEach(function (b, i) { b.setAttribute('aria-selected', String(i === n)); b.tabIndex = i === n ? 0 : -1; }); end(); };
      tabs.setAttribute('role', 'tablist'); tabs.setAttribute('aria-label', 'Side panel'); tabs.addEventListener('keydown', function (e) { if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return; var n = col.dataset.tab === 'story' ? 0 : 1; pick(n); both[n].focus(); e.preventDefault(); });
      col.prepend(tabs); pick(0);
    }

    if (ul) { // Liminal Spaces has no project row
    // desktop: the row scrolls sideways, with a button at each end while there is more
    var links = [].slice.call(ul.querySelectorAll('a')), at = Math.max(0, links.findIndex(function (a) { return a.matches('[aria-current],.on'); }));
    var side = [-1, 1].map(function (d) { var b = make('button', 'st-go ' + (d < 0 ? 'l' : 'r'), d < 0 ? '‹' : '›'); b.setAttribute('aria-label', d < 0 ? 'Earlier projects' : 'More projects'); b.onclick = function () { ul.scrollBy({ left: d * ul.clientWidth * .7, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); }; nav.append(b); return b; });
    var ends = function () { side[0].hidden = ul.scrollLeft < 4; side[1].hidden = ul.scrollLeft + ul.clientWidth > ul.scrollWidth - 4; };
    var show = function () { var a = links[at]; ul.scrollLeft = a.getBoundingClientRect().left - ul.getBoundingClientRect().left + ul.scrollLeft - (ul.clientWidth - a.offsetWidth) / 2; ends(); };
    ul.addEventListener('scroll', ends, { passive: true }); addEventListener('resize', show); addEventListener('load', show); show();

    // phones: previous, All projects, next
    var picker = make('div', 'st-pick'), open = make('button', 'st-all', 'All projects '), n = links.length; nav.id = nav.id || 'stProjects';
    var step = function (d, sign) { var to = links[(at + d + n) % n], a = make('a', 'st-step', sign); a.href = to.href; a.setAttribute('aria-label', (d < 0 ? 'Previous project, ' : 'Next project, ') + to.textContent.trim()); return a; };
    open.append(make('b', '', (at + 1) + ' / ' + n)); open.setAttribute('aria-controls', nav.id);
    var toggle = function (on) { nav.classList.toggle('open', on); open.setAttribute('aria-expanded', String(on)); if (on) ul.scrollTop = links[at].offsetTop - 88; };
    toggle(false); open.onclick = function () { toggle(!nav.classList.contains('open')); };
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { toggle(false); open.focus(); } });
    document.addEventListener('click', function (e) { if (!nav.contains(e.target) && !picker.contains(e.target)) toggle(false); });
    picker.append(step(-1, '‹'), open, step(1, '›')); nav.before(picker);
    }

    // phones: only renders are cropped; anything that could be a drawing stays whole
    var D = JSON.parse(X.textContent), renders = {}, draw = /plan|section|elevation|axon|diagram|board|sketch|collage|revit|sheet|page|cover|map/i;
    D.forEach(function (d) { if (/rendering/i.test(d.ty)) d.pages.forEach(function (p, i) { if (!draw.test(d.caps[i])) renders[p] = renders[d.caps[i]] = 1; }); });
    D.forEach(function (d) { d.pages.forEach(function (p, i) { if (renders[d.caps[i]] || /\brender$/i.test(d.caps[i]) && !draw.test(d.caps[i])) renders[p] = 1; }); });
    var sheet = img.closest('.dp-sheet'), size = function () { var r = img.naturalWidth / img.naturalHeight; if (!r) return; sheet.style.setProperty('--ar', r.toFixed(4)); sheet.classList.toggle('st-fill', !!renders[img.getAttribute('src')] && r > 1.1 && r < 2.3); };
    img.addEventListener('load', size); size();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();

/* Viewer backdrop: a soft blurred copy of the sheet behind it, and phone tab rows that open on the current tab (owner, 2026-12-23) */
(function () {
  function go() {
    var img = document.getElementById('dpImg'), sheet = img && img.closest('.dp-feat .dp-sheet');
    if (sheet) {
      var b = document.createElement('div'); b.className = 'aw-back'; b.setAttribute('aria-hidden', 'true'); sheet.append(b);
      var paint = function () { if (img.currentSrc || img.src) b.style.backgroundImage = 'url("' + encodeURI(decodeURI(img.currentSrc || img.src)) + '")'; };
      img.addEventListener('load', paint); if (img.complete) paint();
    }
    document.querySelectorAll('body:not(.aw-story) .ip-tabnav .ip-tabs').forEach(function (ul) {
      var a = ul.querySelector('[aria-current]');
      var ends = function () { ul.classList.toggle('more-l', ul.scrollLeft > 4); ul.classList.toggle('more-r', ul.scrollLeft + ul.clientWidth < ul.scrollWidth - 4); };
      var show = function () { if (a) ul.scrollLeft += a.getBoundingClientRect().left - ul.getBoundingClientRect().left - (ul.clientWidth - a.offsetWidth) / 2; ends(); };
      var w = innerWidth; ul.addEventListener('scroll', ends, { passive: true }); addEventListener('resize', function () { if (innerWidth !== w) { w = innerWidth; show(); } }); show(); if (document.fonts) document.fonts.ready.then(show);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();

/* Outline on whatever clickable thing is pointed at, tapped or tabbed to (styles: [data-hl] in aw-system.css), and lowercase v.1 in all-caps labels (owner, 2026-12-23) */
(function () {
  var S = 'a[href],button,summary,select,[role=button],[role=tab],input:not([type=hidden]),label:has(input)', F = '.ov-hero,.ov-card,.st-card,.ip-card,.st-hero,.ip-hero', cur = null;
  var px = function (v) { return parseFloat(v) >= 1; }, area = function (e) { var r = e.getBoundingClientRect(); return r.width * r.height; };
  var bordered = function (e) { var q = getComputedStyle(e); return px(q.borderTopWidth) && px(q.borderLeftWidth); };
  /* a borderless link that fills a bordered tile outlines the tile */
  var tile = function (e) { var p = e.parentElement; return p && !p.matches('li,ul,nav') && !bordered(e) && bordered(p) && area(e) > .85 * area(p) ? p : e; };
  var kind = function (e) {
    if (bordered(e)) return 'box';
    var q = getComputedStyle(e), m = q.backgroundColor.match(/[\d.]+/g) || [], i = e.querySelector('img,canvas,video');
    if (!(m.length === 4 && +m[3] < .05) || q.backgroundImage !== 'none') return 'box';
    return i && area(i) > .3 * area(e) ? 'box' : 'text';
  };
  var set = function (e) {
    e = e && e.closest ? e.closest(S) : null;
    if (e) e = e.disabled || e.matches(F) || e.id === 'logo' ? null : tile(e);
    if (e === cur) return;
    if (cur) cur.removeAttribute('data-hl');
    cur = e; if (e) e.setAttribute('data-hl', kind(e));
  };
  /* the welcome page logo gets no box: it has its own glow */
  addEventListener('pointerover', function (e) { set(e.target); }, true);
  addEventListener('pointercancel', function () { set(null); }, true); /* a finger that starts scrolling */
  document.documentElement.addEventListener('pointerleave', function () { set(null); });
  addEventListener('focusin', function (e) { if (e.target.matches(':focus-visible')) set(e.target); });

  var low = function (n) {
    var p = n.parentElement; if (!p || p.className === 'v-n' || !/\bv\.[1-9]/.test(n.data) || p.closest('script,style,title,option,svg') || getComputedStyle(p).textTransform !== 'uppercase') return;
    var f = document.createDocumentFragment();
    n.data.split(/(\bv\.[1-9])/).forEach(function (t) { if (/^v\.[1-9]$/.test(t)) { var s = document.createElement('span'); s.className = 'v-n'; s.textContent = t; f.append(s); } else if (t) f.append(t); });
    if (/flex/.test(getComputedStyle(p).display)) { var o = document.createElement('span'); o.append(f); f = o; } /* keep the words together in flex rows */
    n.replaceWith(f);
  };
  var walk = function (r) { if (r.nodeType === 3) return low(r); if (r.nodeType !== 1) return; var w = document.createTreeWalker(r, 4), L = [], n; while (n = w.nextNode()) if (n.data.indexOf('v.') > -1) L.push(n); L.forEach(low); };
  var go = function () { walk(document.body); new MutationObserver(function (l) { l.forEach(function (m) { m.addedNodes.forEach(walk); }); }).observe(document.body, { childList: true, subtree: true }); };
  if (document.readyState === 'complete') go(); else addEventListener('load', go);
})();

/* Which Architecture sub-tab this page belongs to (owner, 2026-12-24); none on the overview. Colors are in aw-system.css. */
(function () {
  var N = { 'A-001': 'interactive', 'A-100': 'stories', 'A-200': 'drafting', 'A-300': 'practice', 'A-400': 'renders', 'A-500': 'fabrication', 'A-600': 'portfolio' }, root = document.documentElement;
  var no = function (e) { e = e && e.querySelector('.aw-no'); return e ? e.textContent.trim() : ''; };
  function sub() {
    if (root.dataset.sec !== 'arch') return '';
    if (document.body.dataset.v !== undefined) return /^#arch\/stories/.test(location.hash) ? 'stories' : '';
    var cur = document.querySelector('.aw-rail a[aria-current=page]'), k = no(cur && cur.closest('.aw-l2') || document.querySelector('.aw-rail .aw-l2.aw-path'));
    if (!k) { var s = document.querySelector('.aw-titleblock:not(.aw-tb-top) .aw-tb-no .aw-tb-v'); k = s ? s.textContent.trim().replace(/\d\d$/, '00') : ''; } /* a sheet that is not in the menu: A-208 belongs to A-200 */
    return N[k] || '';
  }
  function set() { var k = sub(); if (k) root.dataset.sub = k; else delete root.dataset.sub; }
  function go() { set(); new MutationObserver(set).observe(root, { attributes: true, attributeFilter: ['data-sec'] }); addEventListener('hashchange', set); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();

/* Version buttons at the top of a set list that is grouped by version ("v.1 · ..."): each opens that version's first set, and the lit one follows the set showing (owner, 2026-12-24) */
(function () {
  function go() {
    var ul = document.getElementById('ipList'), G = []; if (!ul) return;
    ul.querySelectorAll('.ip-grp').forEach(function (g) { var m = /^v\.\d+/.exec(g.textContent.trim()), a = g.nextElementSibling && g.nextElementSibling.querySelector('a[data-i]'); if (m && a) G.push({ n: m[0], a: a, i: +a.dataset.i }); });
    if (G.length < 2) return;
    var li = document.createElement('li'); li.className = 'aw-ver';
    G.forEach(function (g) { g.b = document.createElement('button'); g.b.type = 'button'; g.b.textContent = g.n; g.b.setAttribute('aria-label', 'Show ' + g.n); g.b.onclick = function () { g.a.click(); }; li.append(g.b); });
    ul.prepend(li);
    function sync() { var a = ul.querySelector('a.on[data-i]'); if (!a) return; G.forEach(function (g, k) { var on = +a.dataset.i >= g.i && (!G[k + 1] || +a.dataset.i < G[k + 1].i); g.b.classList.toggle('on', on); g.b.setAttribute('aria-pressed', String(on)); }); }
    new MutationObserver(function (l) { if (l.some(function (m) { return m.target.matches('a[data-i]'); })) sync(); }).observe(ul, { subtree: true, attributes: true, attributeFilter: ['class'] }); sync();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
