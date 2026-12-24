/* The 3D project pages' navigation: the same sheet index as every other page (aw-nav.js), so the viewers read as sheets of
   the same set. Desktop: the side rail, with this model marked inside its project's sheet and prev / next through all models.
   Phones: the top bar (mobile-nav-c.js) gets the shared bar look; its "Sheets" button opens the project switcher (every 3D
   model) followed by the sheet index. Keeps the page's own logo. Links are built from this script's location, so it works at
   any folder depth. Needs aw-nav.js in the page head; without it the rail keeps the page's own markup. */
(function () {
  var AW = window.AW;
  var me = document.currentScript, ROOT = me && me.src ? me.src.replace(/portfolio-assets\/site-rail\.js.*$/, '') : '../';
  var here = AW ? AW.locate() : { no: null, model: null };
  var models = AW ? AW.models() : [];
  window.siteProjects = models.map(function (m) { return { name: m.name, url: ROOT + m.href }; });
  window.siteProjectIndex = -1; models.forEach(function (m, i) { if (m.href === here.model) window.siteProjectIndex = i; });
  if (!AW) return;

  var rail = document.getElementById('portfolio-rail');
  if (rail) {
    var logo = rail.querySelector('svg');
    var mark = document.createElement('a'); mark.className = 'aw-mark'; mark.href = ROOT + 'index.html#home'; mark.setAttribute('aria-label', 'ArchiWatts home'); if (logo) mark.appendChild(logo);
    var nav = document.createElement('nav'); nav.className = 'aw-index'; nav.setAttribute('aria-label', 'Sheet index');
    nav.innerHTML = AW.links({ root: ROOT, no: here.no, model: here.model });
    rail.textContent = ''; rail.classList.add('aw-rail', 'aw-rail--3d'); rail.appendChild(mark); rail.appendChild(nav);
  }

  (function phone() {
    var chrome = document.getElementById('mobile-model-chrome'); if (!chrome) return;
    var logoLink = chrome.querySelector('.mm-logo'), btn = chrome.querySelector('.mm-project'), list = chrome.querySelector('.mm-projects');
    if (logoLink) { logoLink.classList.add('aw-mark'); logoLink.href = ROOT + 'index.html#welcome'; logoLink.setAttribute('aria-label', 'ArchiWatts welcome page'); }
    if (btn) {
      var small = btn.querySelector('small'); if (small) { small.className = 'aw-no'; small.textContent = (here.no ? here.no + ' · ' : '') + '3D model'; }
      var arrow = btn.querySelector('span[aria-hidden]'); if (arrow) { arrow.className = 'aw-menu-pill'; arrow.textContent = 'Sheets'; }
      btn.setAttribute('aria-label', 'Sheet index and 3D models');
      new MutationObserver(function () { if (arrow) arrow.textContent = btn.getAttribute('aria-expanded') === 'true' ? 'Close' : 'Sheets'; }).observe(btn, { attributes: true, attributeFilter: ['aria-expanded'] });
    }
    if (list) {
      list.setAttribute('aria-label', 'Sheet index');
      list.classList.add('aw-sheet3d');
      var build = function () {
        list.innerHTML = '<p class="aw-h">3D models</p>' + AW.modelList({ root: ROOT, model: here.model }) +
          '<p class="aw-h">Sheet index</p>' + AW.links({ root: ROOT, no: here.no, model: here.model });
      };
      build();
      // some pages fill this list again a moment later (project-navigation.js): put the shared one back
      if (window.MutationObserver) new MutationObserver(function () { if (!list.querySelector('.aw-links')) build(); }).observe(list, { childList: true });
    }
  })();
})();
