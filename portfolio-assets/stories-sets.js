/* Project Stories: named groups inside one project (Board, Presentation, Design 1...). Data: "sets":[[name, first picture, short name]] in #cwData. */
(function () {
  var X = document.getElementById('cwData'), img = document.getElementById('dpImg'), range = document.getElementById('dpRange'); if (!X || !img || !range) return;
  var D = JSON.parse(X.textContent), sheet = img.closest('.dp-sheet'), film = document.querySelector('.aw-film'), box = document.createElement('nav'), on = null;
  box.className = 'st-sets'; box.setAttribute('aria-label', 'Groups in this project'); box.hidden = true; sheet.after(box);
  function sync() {
    var src = img.getAttribute('src'), d = D.find(function (x) { return x.pages.indexOf(src) > -1 && +range.max === x.pages.length; }); if (!d) return;
    var S = d.sets || [], r = +range.value - 1, i = d.pages[r] === src ? r : d.pages.indexOf(src), k = 0; // the same picture can stand in two groups
    if (d !== on) {
      on = d; box.textContent = ''; box.hidden = !S.length;
      S.forEach(function (s, n) {
        var b = document.createElement('button'), c = document.createElement('i'); b.type = 'button'; b.textContent = s[0]; c.textContent = (S[n + 1] ? S[n + 1][1] : d.pages.length) - s[1]; b.append(c);
        b.onclick = function () { range.value = s[1] + 1; range.dispatchEvent(new Event('input', { bubbles: true })); }; box.append(b);
      });
    }
    S.forEach(function (s, n) { if (i >= s[1]) k = n; });
    [].forEach.call(box.children, function (b, n) { b.classList.toggle('on', n === k); if (n === k) { b.setAttribute('aria-current', 'true'); box.scrollLeft = b.offsetLeft - box.clientWidth / 2 + b.offsetWidth / 2; } else b.removeAttribute('aria-current'); });
    if (film) [].forEach.call(film.children, function (b, n) { b.classList.toggle('st-first', n > 0 && S.some(function (s) { return s[1] === n; })); });
  }
  /* small pictures get their width as they load: keep the current one centered for a moment after a jump, then leave the strip to the visitor */
  var until = 0; img.addEventListener('load', function () { until = Date.now() + 1500; mid(); });
  function mid() { var b = film && film.querySelector('.on'); if (b && Date.now() < until) film.scrollLeft = b.offsetLeft - film.clientWidth / 2 + b.offsetWidth / 2; }
  if (film) { film.addEventListener('load', mid, true); ['pointerdown', 'wheel', 'touchstart'].forEach(function (e) { film.addEventListener(e, function () { until = 0; }, { passive: true }); }); }
  new MutationObserver(function () { setTimeout(sync, 0); }).observe(img, { attributes: true, attributeFilter: ['src'] }); sync();
})();
