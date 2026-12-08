/* Story pages as a CD set: carousels with arrows, counter and thumbnails, plus sheet-index highlighting. */
(function () {
  function car(root) {
    var track = root.querySelector('.cd-track'), figs = [].slice.call(track.children), cap = root.querySelector('.cd-cap');
    var thumbs = [].slice.call(root.querySelectorAll('.cd-thumbs button')), no = root.dataset.sheet || '', i = 0;
    function label(n) { var f = figs[n], c = f.querySelector('figcaption'), im = f.querySelector('img');
      return (c && c.textContent.trim()) || (im && im.alt) || ''; }
    function show(n) { i = Math.max(0, Math.min(figs.length - 1, n));
      track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' }); mark(i); }
    function mark(n) { i = n; cap.textContent = no + ' · ' + (n + 1) + ' / ' + figs.length + ' · ' + label(n);
      thumbs.forEach(function (t, k) { t.classList.toggle('on', k === n); });
      var t = thumbs[n], w = t && t.parentNode; if (t && w) { var l = t.offsetLeft - w.offsetLeft; if (l < w.scrollLeft || l + t.offsetWidth > w.scrollLeft + w.clientWidth) w.scrollLeft = l - 8; } }
    root.querySelector('.cd-prev').onclick = function () { show(i - 1); };
    root.querySelector('.cd-next').onclick = function () { show(i + 1); };
    thumbs.forEach(function (t, k) { t.onclick = function () { show(k); }; });
    var tick; track.addEventListener('scroll', function () { clearTimeout(tick); tick = setTimeout(function () {
      var n = Math.round(track.scrollLeft / track.clientWidth); if (n !== i) mark(n); }, 60); });
    root.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'ArrowRight') show(i + 1); });
    window.addEventListener('resize', function () { track.scrollLeft = i * track.clientWidth; });
    mark(0);
  }
  function index() {
    var links = [].slice.call(document.querySelectorAll('.cd-index ol a'));
    if (!('IntersectionObserver' in window) || !links.length) return;
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (!e.isIntersecting) return;
      links.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id); }); }); },
      { rootMargin: '-20% 0px -70% 0px' });
    links.forEach(function (a) { var t = document.querySelector(a.getAttribute('href')); if (t) io.observe(t); });
  }
  function init() { [].forEach.call(document.querySelectorAll('.cd-car'), car); index(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
