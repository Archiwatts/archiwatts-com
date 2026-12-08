/* Key plan for Walk mode, on any project page that sets window.PROJECT_PLANS (same config as project-plans.js).
   Styled after the house walkthrough's key plan (walkthrough/index.html): a cream panel with the plan of the level you stand on,
   the guided walk's route dashed, its stops numbered (click one to go there) and a "you are here" dot with a view cone.
   Shown while walking at eye level or during the guided walk. Click the plan (not a stop) to enlarge it. */
(function () {
  var CFG = window.PROJECT_PLANS; if (!CFG || !CFG.plans || !CFG.plans.length) return;
  var plans = CFG.plans.slice().sort(function (a, b) { return a.floor - b.floor; });
  var ACC = '#e0557c', INK = '#1d1b17', E = 1.6;

  var st = document.createElement('style');
  st.textContent =
    '.aw-keyplan{position:absolute;left:16px;top:84px;z-index:6;width:236px;background:rgba(239,235,226,.9);backdrop-filter:blur(10px);' +
    '-webkit-backdrop-filter:blur(10px);border:1px solid rgba(29,27,23,.16);border-radius:16px;padding:10px 10px 8px;box-shadow:0 10px 30px rgba(0,0,0,.18);' +
    'transition:width .2s ease;user-select:none;box-sizing:border-box}' +
    '.aw-keyplan[hidden]{display:none}.aw-keyplan.big{width:min(440px,60vw)}' +
    '.aw-keyplan h4{margin:0 0 7px;font:600 10px/1.2 Jost,system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#7a746a;display:flex;justify-content:space-between;gap:8px}' +
    '.aw-keyplan h4 b{font-weight:600;color:' + INK + ';letter-spacing:.08em}' +
    '.aw-keyplan .kp-pw{border-radius:8px;overflow:hidden;background:#fff;cursor:zoom-in}.aw-keyplan.big .kp-pw{cursor:zoom-out}' +
    '.aw-keyplan canvas{display:block;width:100%;height:auto}' +
    '.aw-keyplan small{display:block;margin-top:6px;font:400 11px/1.3 Jost,system-ui,sans-serif;color:#7a746a}' +
    '@media (max-width:700px){.aw-keyplan{width:150px;left:10px;top:76px;padding:6px}.aw-keyplan small,.aw-keyplan h4 span{display:none}}';
  document.head.appendChild(st);

  function ready() { return window.daylightContext && window.daylightContext.camera && document.querySelector('main'); }
  (function wait() { if (ready()) init(); else setTimeout(wait, 400); })();

  function init() {
    var cam = window.daylightContext.camera, main = document.querySelector('main');
    if (getComputedStyle(main).position === 'static') main.style.position = 'relative';
    var box = document.createElement('div'); box.className = 'aw-keyplan'; box.hidden = true;
    box.innerHTML = '<h4><span>Key plan</span><b class="kp-lvl"></b></h4><div class="kp-pw"><canvas></canvas></div><small></small>';
    main.appendChild(box);
    var lvl = box.querySelector('.kp-lvl'), cv = box.querySelector('canvas'), cap = box.querySelector('small'), g = cv.getContext('2d');

    plans.forEach(function (p) {
      p.im = new Image(); p.im.onload = function () { last = ''; }; p.im.src = p.img;
      var ax = p.tr[0] - p.tl[0], az = p.tr[1] - p.tl[1], bx = p.bl[0] - p.tl[0], bz = p.bl[1] - p.tl[1], d = ax * bz - az * bx;
      p.inv = [bz / d, -bx / d, -az / d, ax / d];   // (x,z) -> (u,v) over the image, 0..1
    });
    function uv(p, x, z) { var dx = x - p.tl[0], dz = z - p.tl[1]; return [p.inv[0] * dx + p.inv[1] * dz, p.inv[2] * dx + p.inv[3] * dz]; }
    function dir(p, x, z) { return [p.inv[0] * x + p.inv[1] * z, p.inv[2] * x + p.inv[3] * z]; }
    function levelAt(eyeY) { var cur = plans[0]; for (var i = 0; i < plans.length; i++) if (plans[i].floor <= eyeY - 0.9) cur = plans[i]; return cur; }

    // the guided walk's named stops (PROJECT_WALK.walk: [eye, look, label]), numbered in tour order
    var STOPS = ((window.PROJECT_WALK && window.PROJECT_WALK.walk) || []).filter(function (k) { return k[2]; })
      .map(function (k, i) { return { n: i + 1, label: k[2], x: k[0][0], y: k[0][1], z: k[0][2] }; });
    cap.textContent = STOPS.length ? 'Dot = you · numbers = tour stops (click to go)' : 'Dot = you · click to enlarge';

    function tour() { try { return window.projectWalk && window.projectWalk.state(); } catch (e) { return null; } }
    function walking() {
      var b = document.getElementById('walk-button');
      if (b && b.getAttribute('aria-pressed') === 'true') return true;
      var s = tour(); return !!(s && s.playing && s.mode === 'walk');
    }
    function goStop(i) {   // play the guided walk from that stop
      var W_ = window.projectWalk; if (!W_) return;
      var s = tour();
      function jump() { var m = (tour().markers || [])[i]; if (m) W_.seek(m.t + 0.01); }
      if (s && s.playing && s.mode === 'walk') { jump(); if (s.paused) W_.pause(false); return; }
      W_.start(); (function w() { var t = tour(); if (t && t.playing && !t.preparing && (t.markers || []).length) jump(); else setTimeout(w, 120); })();
    }
    function currentStop() { var s = tour(); if (!s || !s.playing || s.mode !== 'walk') return -1; var m = s.markers || [], c = -1; for (var i = 0; i < m.length; i++) if (m[i].t <= s.t + 0.05) c = i; return c; }

    var hits = [], hover = -1, last = '';
    cv.addEventListener('mousemove', function (ev) {
      var r = cv.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top, h = -1;
      hits.forEach(function (o) { if (Math.hypot(o.x - x, o.y - y) < 12) h = o.i; });
      cv.style.cursor = h >= 0 ? 'pointer' : ''; if (h !== hover) { hover = h; last = ''; }
    });
    cv.addEventListener('mouseleave', function () { if (hover >= 0) { hover = -1; last = ''; } });
    box.querySelector('.kp-pw').addEventListener('click', function () {
      if (hover >= 0) { goStop(hover); return; }
      box.classList.toggle('big'); last = '';
    });

    function frame() {
      requestAnimationFrame(frame);
      var on = walking(); if (box.hidden === on) box.hidden = !on; if (!on) return;
      var pos = cam.position, e = cam.matrixWorld.elements, p = levelAt(pos.y), cur = currentStop(), rt = window.projectWalk && window.projectWalk.route;
      if (!p.im.complete || !p.im.naturalWidth) return;
      var key = [p.img, pos.x.toFixed(2), pos.z.toFixed(2), e[8].toFixed(3), e[10].toFixed(3), box.clientWidth, hover, cur, !!rt].join('|');
      if (key === last) return; last = key;

      var dpr = Math.min(window.devicePixelRatio || 1, 2), W = cv.parentNode.clientWidth, H = Math.round(W * p.im.naturalHeight / p.im.naturalWidth);
      // tall plans (ship decks) get a window that follows you, so the panel stays a key plan and clears the walk hints below
      var VH = Math.round(Math.min(H, W * 1.4, Math.max(120, main.clientHeight - 300)));
      var q = uv(p, pos.x, pos.z), inside = q[0] >= 0 && q[0] <= 1 && q[1] >= 0 && q[1] <= 1;
      var off = Math.max(0, Math.min(H - VH, q[1] * H - VH / 2)), s = p.im.naturalWidth / W;
      if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(VH * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(VH * dpr); }
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.fillStyle = '#fff'; g.fillRect(0, 0, W, VH);
      g.drawImage(p.im, 0, off * s, p.im.naturalWidth, VH * s, 0, 0, W, VH);
      lvl.textContent = p.name;
      function px(x, z) { var t = uv(p, x, z); return [t[0] * W, t[1] * H - off]; }
      function onLevel(eyeY) { return levelAt(eyeY) === p; }

      // the walk's route on this level, dashed
      if (rt && rt.pts) {
        g.save(); g.setLineDash([6, 5]); g.lineWidth = 2.5; g.strokeStyle = 'rgba(224,85,124,.85)'; g.beginPath(); var pen = false;
        for (var i = 0; i < rt.pts.length; i++) { var a = rt.pts[i]; if (!onLevel(a[1] + E)) { pen = false; continue; } var c = px(a[0], a[2]); if (pen) g.lineTo(c[0], c[1]); else g.moveTo(c[0], c[1]); pen = true; }
        g.stroke(); g.restore();
      }
      // numbered stops on this level
      hits = [];
      STOPS.forEach(function (o, i) {
        if (!onLevel(o.y)) return; var c = px(o.x, o.z); if (c[0] < -8 || c[0] > W + 8 || c[1] < -8 || c[1] > VH + 8) return;
        hits.push({ i: i, x: c[0], y: c[1] });
        g.save(); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 6; g.shadowOffsetY = 1;
        g.beginPath(); g.arc(c[0], c[1], 10, 0, Math.PI * 2); g.fillStyle = (i === cur || i === hover) ? ACC : INK; g.fill(); g.restore();
        g.fillStyle = '#efebe2'; g.font = '600 11px Jost, system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(o.n), c[0], c[1] + 0.5);
        if (i === cur || i === hover) {   // name tag under the stop, like the walkthrough's
          g.font = '500 10px Jost, system-ui, sans-serif'; var tw = g.measureText(o.label).width + 12, tx = Math.max(tw / 2 + 2, Math.min(W - tw / 2 - 2, c[0])), ty = c[1] + 22;
          if (ty > VH - 8) ty = c[1] - 22;
          g.fillStyle = 'rgba(246,242,232,.95)'; g.beginPath(); if (g.roundRect) g.roundRect(tx - tw / 2, ty - 8, tw, 16, 6); else g.rect(tx - tw / 2, ty - 8, tw, 16); g.fill();
          g.fillStyle = INK; g.fillText(o.label, tx, ty + 0.5);
        }
      });

      // you: dot + view cone
      var yx = Math.max(6, Math.min(W - 6, q[0] * W)), yy = Math.max(6, Math.min(VH - 6, q[1] * H - off));
      var f = dir(p, -e[8], -e[10]), ang = Math.atan2(f[1] * H, f[0] * W), R = Math.max(28, W * 0.15);
      if (inside) {
        var grd = g.createRadialGradient(yx, yy, 0, yx, yy, R); grd.addColorStop(0, 'rgba(224,85,124,.55)'); grd.addColorStop(1, 'rgba(224,85,124,0)');
        g.fillStyle = grd; g.beginPath(); g.moveTo(yx, yy); g.arc(yx, yy, R, ang - 0.56, ang + 0.56); g.closePath(); g.fill();
      }
      g.save(); g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 5; g.shadowOffsetY = 1;
      g.beginPath(); g.arc(yx, yy, 5.5, 0, Math.PI * 2); g.fillStyle = inside ? ACC : '#fff'; g.fill(); g.restore();
      g.lineWidth = 2; g.strokeStyle = inside ? '#fff' : ACC; g.beginPath(); g.arc(yx, yy, 5.5, 0, Math.PI * 2); g.stroke();
      box.setAttribute('aria-label', 'Key plan, ' + p.name + (inside ? '' : ', outside this plan'));
    }
    frame();
  }
})();
