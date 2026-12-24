/* The sheet layout (owner, 2026-12-24): the picture fills the big viewer, and the Story panel follows the project that is showing. */
(function () {
  var img = document.getElementById('dpImg'), list = document.getElementById('ipList'), box = document.querySelector('#story .st-scroll'), read = function (id) { var e = document.getElementById(id); return e ? JSON.parse(e.textContent) : null; };
  var fit = read('slFit') || {}, story = read('slStory') || [], now = -1; if (!img) return;
  var sheet = img.closest('.dp-sheet');
  function fill() {
    var W = img.clientWidth, H = img.clientHeight, w = img.naturalWidth, h = img.naturalHeight; if (!W || !H || !w) return;
    var o = fit[img.getAttribute('src')] || {}, k = Math.min(W / w, H / h), z = 1, X = .5, Y = .5; w *= k; h *= k; // w, h: the whole picture inside the frame
    if (o.x) { z = Math.max(1, Math.min(W * .95 / ((o.x[2] - o.x[0]) * w), H * .95 / ((o.x[3] - o.x[1]) * h))); if (z > 1) { X = (o.x[0] + o.x[2]) / 2; Y = (o.x[1] + o.x[3]) / 2; } } // a flat background: zoom in on what is drawn
    else if (!o.b) { z = Math.min(Math.max(W / w, H / h), o.m || (o.f ? 3 : 2.2)); if (o.f) { X = o.f[0]; Y = o.f[1]; } } // photos and renders fill the frame
    var dx = (.5 - X) * w * z, dy = (.5 - Y) * h * z;
    if (!o.x) { var mx = Math.max(0, (w * z - W) / 2), my = Math.max(0, (h * z - H) / 2); dx = Math.max(-mx, Math.min(mx, dx)); dy = Math.max(-my, Math.min(my, dy)); }
    img.style.transform = z === 1 ? '' : 'translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px) scale(' + z.toFixed(4) + ')'; sheet.style.setProperty('background', o.b || '', 'important'); sheet.classList.toggle('sl-paper', !!o.b); // drawings sit on their own paper color
  }
  img.addEventListener('load', fill); new ResizeObserver(fill).observe(sheet); fill();
  /* a picture named "...-video-still.webp" plays its video on top, in the viewer and full screen: img/x/name-video-still.webp -> vid/x/name-video.mp4 */
  function film(pic, big) {
    var v = null;
    function sync() {
      var m = /^(.*)img\/(.*-video)-still(?:-\d+)?\.webp/.exec(pic.getAttribute('src') || ''), hid = big && document.getElementById('dpFs').hidden;
      if (!m || hid) { if (v) { v.pause(); v.remove(); v = null; } return; }
      if (!v) { v = document.createElement('video'); v.muted = v.loop = v.playsInline = v.autoplay = true; v.disablePictureInPicture = true; v.setAttribute('aria-hidden', 'true'); v.className = 'sl-film'; v.src = m[1] + 'vid/' + m[2] + (innerWidth < 701 && !big ? '-800' : '') + '.mp4'; pic.after(v); v.play().catch(function () {}); }
      if (big) { v.style.width = pic.style.width; v.style.transform = pic.style.transform; }
    }
    new MutationObserver(sync).observe(pic, { attributes: true, attributeFilter: big ? ['src', 'style'] : ['src'] }); sync(); return sync;
  }
  film(img); var fs = document.getElementById('fsImg'); if (fs) new MutationObserver(film(fs, true)).observe(document.getElementById('dpFs'), { attributes: true, attributeFilter: ['hidden'] });
  function tell() { var a = list && list.querySelector('a.on[data-i]'), k = a ? +a.dataset.i : -1; if (k < 0 || k === now || !story[k]) return; if (now >= 0 || k) { box.innerHTML = story[k]; box.scrollTop = 0; } now = k; }
  if (list && box) { new MutationObserver(tell).observe(list, { subtree: true, attributes: true, attributeFilter: ['class'] }); tell(); }
})();
