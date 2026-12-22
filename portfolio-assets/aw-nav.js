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
      {"no": "A-100", "t": "Project Stories", "href": "index.html#arch/stories", "kids": [
        {"no": "A-101", "t": "A Moment in Monument", "href": "projects/winter-station-2027/index.html", "models": [["A Moment in Monument", "interactive/winter-station-2027/index.html"]]},
        {"no": "A-102", "t": "Net Zero School", "href": "Net-Zero-School/story.html", "models": [["Net Zero School", "Net-Zero-School/Net-Zero-School.html"]]},
        {"no": "A-103", "t": "Hive", "href": "Hive/story.html", "models": [["Hive", "Hive/Hive.html"]]},
        {"no": "A-104", "t": "Tranquil River", "href": "Tranquil-River/story.html", "models": [["Tranquil River", "Tranquil-River/Tranquil-River.html"]]},
        {"no": "A-105", "t": "Venice Apartments", "href": "projects/venice-redesign/index.html", "models": [["Venice Apartments", "interactive/venice-apartments/index.html"]]},
        {"no": "A-106", "t": "North Beach Youth Center", "href": "projects/north-beach-youth-center/index.html", "models": [["North Beach Youth Center", "interactive/north-beach-youth-center/index.html"]]},
        {"no": "A-107", "t": "Museum of Emotions", "href": "projects/museum-of-emotions/index.html", "models": [["Museum of Emotions 1", "interactive/museum-of-emotions/index.html"], ["Museum of Emotions 2", "interactive/museum-of-emotions/study-2.html"], ["Museum of Emotions 3", "interactive/museum-of-emotions/study-3.html"]]},
        {"no": "A-108", "t": "London Vertical Farm", "href": "London-Vertical-Farm/story.html", "models": [["London Vertical Farm 1", "interactive/london-vertical-farm-v1/index.html"], ["London Vertical Farm 2", "interactive/london-vertical-farm-v2/index.html"]]},
        {"no": "A-109", "t": "Allure Waterways", "href": "projects/allure-of-the-sea/index.html", "models": [["Allure Waterways", "interactive/allure-waterways/index.html"]]},
        {"no": "A-110", "t": "Wheels on Water", "href": "projects/wheels-on-water/index.html", "models": [["Wheels on Water", "interactive/wheels-on-water/index.html"]]},
        {"no": "A-111", "t": "Phalanstery", "href": "Phalanstery/story.html", "models": [["Phalanstery", "Phalanstery/Phalanstery.html"]]},
        {"no": "A-112", "t": "Computational Design Studies", "href": "projects/computational-design-studies/index.html"},
        {"no": "A-113", "t": "Early Studies", "href": "Early-Studies/index.html"}
      ]},
      {"no": "A-200", "t": "Drafting", "href": "galleries/drafting.html", "kids": [
        {"no": "A-201", "t": "Dover", "href": "galleries/drafting.html#project-house-01"},
        {"no": "A-202", "t": "Villa 1000", "href": "galleries/drafting.html#project-house-02"},
        {"no": "A-203", "t": "Lombardi", "href": "galleries/drafting.html#project-house-03"},
        {"no": "A-204", "t": "Vega", "href": "galleries/drafting.html#project-house-04"},
        {"no": "A-205", "t": "Tarsha", "href": "galleries/drafting.html#project-house-05"},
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
    {"no": "G-001", "t": "Graphic Design", "href": "graphic-design/index.html", "kids": [
      {"no": "G-101", "t": "Husk of a Star", "href": "graphic-design/artist-book.html"}
    ]},
    {"no": "X-001", "t": "Art", "href": "https://archiwatts-art.me/", "ext": true},
    {"no": "I-001", "t": "About & Contact", "href": "index.html#about", "kids": [{"no": "I-002", "t": "Guestbook", "href": "guest-book/index.html"}, {"no": "I-003", "t": "Photography", "href": "photography/index.html"}]}
  ]/*END*/;
  /* A-001 Interactive projects: its list is every 3D model in the index, in sheet order (owner, 2026-12-14) */
  (function () {
    var hub = null, list = [];
    (function w(l) { l.forEach(function (s) { if (s.no === 'A-001') hub = s; (s.models || []).forEach(function (m) { list.push({ no: s.no, t: m[0], href: m[1], m3d: 1 }); }); if (s.kids) w(s.kids); }); })(SHEETS);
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
      var isHere = s.m3d ? o.model === s.href : (here && here.s.no === s.no && !o.model && !s.m3d), onPath = s.m3d ? isHere : (!!path[s.no] || (s.no === 'A-001' && !!o.model));
      var attrs = '', h = href(s);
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
  var EMAIL = 'hello@estadosdedadecounty.com', FIVERR = 'https://www.fiverr.com/archiwatts';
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
      set(open);
      b.addEventListener('click', function (e) { e.stopPropagation(); set(b.getAttribute('aria-expanded') !== 'true'); });
      a.insertAdjacentElement('afterend', b);
    });
  }
  function wire() {
    document.querySelectorAll('.aw-rail').forEach(function (rail) {
      if (rail.dataset.awWired) return; rail.dataset.awWired = '1';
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
    var tick = function () { var n = stamp(); top.querySelector('[data-tb="date"]').textContent = n.date; top.querySelector('[data-tb="time"]').textContent = n.time; };
    setTimeout(function () { tick(); setInterval(tick, 60000); }, (60 - new Date().getSeconds()) * 1000);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) tick(); });
    // north arrow: up when scrolling up, down when scrolling down
    var arrow = top.querySelector('.aw-n-rot'), lastY = window.scrollY, spin = 0;
    window.addEventListener('scroll', function () {
      var y = window.scrollY, dy = y - lastY; if (Math.abs(dy) < 4) return; lastY = y;
      var want = dy > 0 ? 180 : 0; if (want !== spin) { spin = want; arrow.style.transform = 'rotate(' + spin + 'deg)'; }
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
    'A-002': [0, 0, [['Scope', 'New work & collections'], ['Updated', 'As projects are added']]],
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
})(); /* site-wide footer copyright and scope notice */ (function () { var NOTICE = '© 2026 Brandon Hernandez / ArchiWatts (Estados De-Dade County L.L.C.). Architectural visualization, 3D modeling, and non-permitted drafting/BIM support only; not licensed architectural services or signed-and-sealed instruments of service.'; function addFooterNotice() { var foot = document.querySelector('.aw-titleblock:not(.aw-tb-top) .aw-tb-legal'); if (!foot || foot.textContent.indexOf('Estados De-Dade County') >= 0) return; var p = document.createElement('div'); p.style.marginTop = '4px'; p.textContent = NOTICE; foot.appendChild(p); } if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addFooterNotice); else addFooterNotice(); })();
