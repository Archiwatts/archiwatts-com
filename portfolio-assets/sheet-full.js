/* The A-104 sheet layout on pages that keep their own controls (owner approved 2026-12-24): a row in the list presses the page's own hidden button,
   and the row, title and facts follow whichever button is on. data-ctl: those buttons. data-fs: what "Full screen" presses instead of enlarging the viewer. */
(function () {
  function set(box) {
    var one = function (s) { return s ? document.querySelector(s) : null; }, sheet = box.querySelector('.dp-sheet'), wait = null;
    var x = document.createElement('button'); x.type = 'button'; x.className = 'sl-x'; x.setAttribute('aria-label', 'Close full screen'); x.textContent = '×'; sheet.append(x);
    function max(on) { sheet.classList.toggle('sl-max', on); document.documentElement.style.overflow = on ? 'hidden' : ''; dispatchEvent(new Event('resize')); }
    x.onclick = function (e) { e.preventDefault(); e.stopPropagation(); if (document.fullscreenElement) document.exitFullscreen(); max(false); };
    addEventListener('keydown', function (e) { if (e.key === 'Escape' && sheet.classList.contains('sl-max')) max(false); });
    var fb = box.querySelector('.sl-fs'), touch = matchMedia('(pointer:coarse)').matches;
    if (fb) fb.onclick = function () {
      var b = one(box.dataset.fs) || (touch && one(box.dataset.fstouch)); if (b) { b.click(); return; }
      if (sheet.requestFullscreen) sheet.requestFullscreen().catch(function () { max(true); }); else max(true);
    };
    box.querySelectorAll('[data-press]').forEach(function (a) { a.addEventListener('click', function (e) { var b = one(a.dataset.press); if (b) { e.preventDefault(); b.click(); } }); });
    if (!box.dataset.ctl) return;
    var ctl = [].slice.call(document.querySelectorAll(box.dataset.ctl)), rows = box.querySelectorAll('.ip-list a[data-k]');
    function sync() {
      ctl.forEach(function (b, i) {
        var on = b.getAttribute('aria-pressed') === 'true';
        rows.forEach(function (a) { if (+a.dataset.k === i && !a.closest('.cw-sub')) { a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); } });
        if (on) box.querySelectorAll('[data-live]').forEach(function (e) { e.textContent = b.textContent; });
      });
    }
    var group = ctl[0].parentNode, watch = new MutationObserver(function () { if (wait && !group.hidden) { var b = wait; wait = null; b.click(); } sync(); });
    watch.observe(group, { subtree: true, attributes: true, attributeFilter: ['aria-pressed', 'hidden'] }); sync();
    rows.forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault(); var b = ctl[+a.dataset.k];
        if (group.hidden) { wait = b; var l = one(box.dataset.load); if (l) l.click(); } else b.click(); // the model is not loaded yet: load it, then show this view
        var go = one(a.dataset.go); if (go && go.offsetParent) go.click();
        if (innerWidth < 701) box.scrollIntoView({ block: 'start' });
      });
    });
  }
  window.SheetFull = function (root) { (root || document).querySelectorAll('.sl-full:not([data-ready])').forEach(function (b) { b.dataset.ready = 1; set(b); }); };
  SheetFull();
})();
