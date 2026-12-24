/* Consulting: the 3D walkthrough opens inside the picture viewer, so the visitor stays on the page. Ctrl-click still opens it on its own. */
(function () {
  var $ = function (i) { return document.getElementById(i); }, F = $('ipFeat'), V = $('dpView'), sheet = $('dpImg').closest('.dp-sheet'), W = $('cwWalk'), box = null, mine = false, now = '';
  var MB = { a: 20, b: 14, c: 23 }, names = { a: 'Model A', b: 'Model B', c: 'Model C' }, keep = null;
  var css = document.createElement('style');
  css.textContent = '.cw-walk{position:absolute;inset:0;z-index:6;background:#141316}.cw-walk iframe{position:absolute;inset:0;width:100%;height:100%;border:0;background:transparent}.cw-walk p{position:absolute;inset:0;margin:0;display:grid;place-content:center;text-align:center;gap:6px;color:#f2f0f4;font:600 15px Jost,sans-serif}.cw-walk p small{color:#c9c4d0;font:400 13px Jost,sans-serif}' +
    '.walk-on .dp-fl,.walk-on .dp-swipehint,.walk-on .pt-btn{visibility:hidden}.walk-on .dp-sheet{cursor:default}.cw-walk .cw-x{display:none;position:absolute;right:10px;top:10px;z-index:2;min-height:44px;padding:0 14px;border:1.5px solid #f2f0f4;border-radius:6px;background:#141316;color:#f2f0f4;font:700 14px Jost,sans-serif}.cw-walk.big{position:fixed;inset:0;z-index:99999}.cw-walk:is(.big,:fullscreen) .cw-x{display:block}' +
    '@media(max-width:700px){.aw-story .dp-feat.dp-feat.walk-on .dp-sheet.dp-sheet.dp-sheet.dp-sheet{height:min(66vh,560px)!important}.walk-on .dp-fl,.walk-on .pt-btn,.walk-on #cwMode{display:none!important}}@media(min-width:1001px){.ip-list li:has(.pm) .cw-sub{transform:translateY(7px)}}.ip-list .pm{display:block;font-size:10.5px;letter-spacing:.02em;white-space:nowrap;opacity:.85}@media(max-width:1000px){#ipFeat .dp-bar.dp-bar{display:flex;flex-wrap:wrap;height:auto;gap:8px}#ipFeat #dpSet.dp-mono{flex:1 0 100%;max-width:none}}@media(max-width:700px){#ipFeat .dp-acts.dp-acts{flex:1 0 100%;flex-wrap:wrap}#ipFeat #cwMode{flex:1;min-height:44px;border-radius:10px}#ipFeat #cwWalk:not([hidden]){flex:1 0 100%;width:auto;min-height:44px;display:inline-flex;align-items:center;justify-content:center;gap:6px;border:1px solid var(--aw-line,#4d4953);border-radius:10px;font-size:12px!important}#ipFeat #cwWalk .dp-wl{display:inline}}';
  document.head.append(css);
  var cur = function () { var a = document.querySelector('#ipList .cw-r.on[data-v]'); return a ? +a.dataset.v % 4 : 0; };
  function label() { if (!box) return; W.textContent = '▣ Back to pictures'; W.setAttribute('aria-label', 'Back to pictures'); $('dpCap').textContent = '3D walkthrough · ' + names[now]; }
  function project(h) { var k = 'abc'.indexOf(h); if (cur() !== k) { mine = true; document.querySelector('#ipList a[data-i="' + k + '"]').click(); mine = false; } }
  function small() { if (document.fullscreenElement) document.exitFullscreen(); if (box) box.classList.remove('big'); document.documentElement.style.overflow = ''; }
  function shut() { if (!box) return; small(); box.remove(); box = null; now = ''; F.classList.remove('walk-on'); W.replaceChildren.apply(W, keep); W.setAttribute('aria-label', '3D walkthrough'); var n = $('dpNum').textContent.split(' / ')[0]; $('dpRange').value = n; $('dpRange').dispatchEvent(new Event('input')); }
  function open(h) {
    project(h); if (box && now === h) return; now = h;
    if (!box) { keep = [].slice.call(W.childNodes); box = document.createElement('div'); box.className = 'cw-walk'; box.addEventListener('click', function (e) { e.stopPropagation(); }); sheet.append(box); F.classList.add('walk-on'); }
    box.innerHTML = '<p>Loading the 3D walkthrough<small>' + names[h] + ' · about ' + MB[h] + ' MB</small></p><button type="button" class="cw-x">✕ Exit full screen</button>'; box.querySelector('.cw-x').onclick = small;
    var f = document.createElement('iframe'); f.title = '3D walkthrough, ' + names[h]; f.src = '../walkthrough/index.html?v=2&house=' + h;
    f.onload = function () { var g = ''; try { g = new URLSearchParams(f.contentWindow.location.search).get('house') || ''; } catch (e) {} if (names[g] && g !== now) { now = g; project(g); } setTimeout(label, 220); };
    box.insertBefore(f, box.lastChild); setTimeout(label, 220); label();
  }
  addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a,button'); if (!a) return;
    if (a === W && box) { e.preventDefault(); e.stopImmediatePropagation(); return shut(); }
    var m = /walkthrough\/index\.html\?house=([abc])/.exec(a.getAttribute('href') || '');
    if (m && !(e.ctrlKey || e.metaKey || e.shiftKey || e.button)) { e.preventDefault(); e.stopImmediatePropagation(); open(m[1]); V.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: innerWidth < 701 ? 'nearest' : 'center' }); return; }
    if (!box || mine) return;
    if (a.id === 'dpFsBtn') { e.stopImmediatePropagation(); if (box.requestFullscreen) box.requestFullscreen().catch(function () { box.classList.add('big'); }); else { box.classList.add('big'); document.documentElement.style.overflow = 'hidden'; } return; }
    if (a.id === 'cwMode' || a.matches('#ipList a,.dp-card,.dp-viewset')) shut();
  }, true);
  addEventListener('keydown', function (e) { if (box && V.contains(e.target) && /^(Arrow|Home|End)/.test(e.key)) e.stopImmediatePropagation(); }, true);
  addEventListener('hashchange', shut);
  addEventListener('message', function (e) { var f = box && box.querySelector('iframe'); if (f && e.source === f.contentWindow && e.data === 'wt-close') { if (document.fullscreenElement || box.classList.contains('big')) small(); else shut(); } });
})();
