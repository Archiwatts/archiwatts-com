/* Phone tap-to-load gate for the 3D project pages.
   Each page keeps its model scripts (model data, the viewer and its helpers) inside <template id="model-scripts">, followed by
   <script>modelGate.run('model-scripts')</script>.
   - Desktop: the template is written straight back into the page with document.write, so the scripts load and run exactly as plain
     <script> tags would (same order, parser-blocking, before DOMContentLoaded). Nothing changes there.
   - Phones (pointer:coarse or width <= 900): nothing heavy loads. The page shows its preview image and a "Load 3D model (~N MB)"
     button; the template's scripts load (in order) only after the tap. Navigation scripts (mobile-nav-c.js, site-rail.js, or any
     script marked data-eager) still load at once so the menus work before the tap.
   Template attributes: data-mb="6" (download size shown on the button), data-poster="preview.webp" (image, relative to the page).
   ?model=load in the URL skips the gate; ?model=gate forces it (for testing on a desktop). */
(function () {
  if (window.modelGate) return;
  var q = (location.search.match(/[?&]model=(\w+)/) || [])[1];
  var mm = function (s) { return !!(window.matchMedia && matchMedia(s).matches); };
  var phone = q === 'gate' || (q !== 'load' && (!!(window.modelPerformance && window.modelPerformance.mobile) || mm('(pointer:coarse)') || mm('(max-width:900px)')));
  var EAGER = /(^|\/)(mobile-nav-c|site-rail)\.js(\?|$)/;

  function load(nodes, done) {
    // external scripts download in parallel and run in order (async=false); inline ones join the same ordered queue as blob scripts
    var left = nodes.length; if (!left) { if (done) done(); return; }
    nodes.forEach(function (n) {
      var s = document.createElement('script'), src = n.getAttribute('src'), url = null;
      for (var i = 0; i < n.attributes.length; i++) { var a = n.attributes[i]; if (a.name !== 'src' && a.name !== 'data-eager') s.setAttribute(a.name, a.value); }
      if (!src) url = src = URL.createObjectURL(new Blob([n.textContent], { type: 'text/javascript' }));
      s.async = false; s.src = src;
      s.onload = s.onerror = function (e) { if (url) URL.revokeObjectURL(url); if (e.type === 'error') console.error('Could not load ' + src); if (!--left && done) done(); };
      document.body.appendChild(s);
    });
  }

  function run(id) {
    var tpl = document.getElementById(id); if (!tpl) return;
    if (!phone) { document.write(tpl.innerHTML); return; }
    var all = Array.prototype.filter.call(tpl.content.children, function (n) { return n.tagName === 'SCRIPT'; });
    var eager = all.filter(function (n) { return n.hasAttribute('data-eager') || EAGER.test(n.getAttribute('src') || ''); });
    var rest = all.filter(function (n) { return eager.indexOf(n) < 0; });
    load(eager);

    var mb = tpl.getAttribute('data-mb'), poster = tpl.getAttribute('data-poster') || 'preview.webp';
    var title = (document.querySelector('.model-title h1') || document.querySelector('h1') || {}).textContent || 'this project';
    var css = document.createElement('style');
    css.textContent =
      'html.model-gated #load-status,html.model-gated .mm-bottom,html.model-gated .mm-tour,html.model-gated .view-tools,html.model-gated #menu-button{display:none!important}' +
      '.model-gate{position:fixed;inset:0;z-index:56;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:12px;padding:96px 16px calc(28px + env(safe-area-inset-bottom));box-sizing:border-box;background:#d1d1d6 center/cover no-repeat;font-family:Jost,system-ui,sans-serif;color:#fff;text-align:center}' +
      '.model-gate::before{content:"";position:absolute;inset:0;background:linear-gradient(to bottom,rgba(38,36,42,0) 45%,rgba(38,36,42,.82));pointer-events:none}' +
      '.model-gate>*{position:relative}' +
      '.model-gate p{margin:0;max-width:30em;font-size:13px;line-height:1.45;text-shadow:0 1px 3px #0008}' +
      '.model-gate button{min-height:48px;padding:12px 26px;border:0;border-radius:999px;background:var(--sec,#e8467c);color:#1c1b1e;font:600 15px/1.2 Jost,system-ui,sans-serif;box-shadow:0 6px 20px #0004;cursor:pointer}' +
      '.model-gate button:focus-visible{outline:3px solid #fff;outline-offset:3px}';
    document.head.appendChild(css);
    var root = document.documentElement; root.classList.add('model-gated');
    var gate = document.createElement('div'); gate.className = 'model-gate';
    gate.style.backgroundImage = 'url("' + new URL(poster, document.baseURI).href + '")';
    gate.setAttribute('role', 'region'); gate.setAttribute('aria-label', '3D model preview');
    gate.innerHTML = '<p></p><button type="button"></button>';
    gate.querySelector('p').textContent = 'A still of the 3D model of ' + title.trim() + '. The interactive model loads only when you ask for it.';
    var btn = gate.querySelector('button'); btn.textContent = 'Load 3D model' + (mb ? ' (~' + mb + ' MB)' : '');
    document.body.appendChild(gate);
    var started = false;
    btn.addEventListener('click', function () {
      if (started) return; started = true; window.modelGate.waiting = false;
      gate.remove(); root.classList.remove('model-gated');
      var st = document.getElementById('load-status'), msg = st && st.querySelector('.loading-message');
      if (st) st.hidden = false; if (msg) msg.textContent = 'Loading 3D model...';
      load(rest);
    });
    window.modelGate.waiting = true;
  }
  window.modelGate = { phone: phone, run: run, waiting: false };
})();
