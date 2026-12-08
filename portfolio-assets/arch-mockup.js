/* Mockup: Architecture view as a CD sheet, like Services. Header with info cells, sheet bars, sheet nos. on cards. */
(function () {
  var NO = { interactive: 'A-001', studies: 'A-100', drafting: 'A-200', practice: 'A-300', renders: 'A-400', fabrication: 'A-500', portfolio: 'A-600' };
  function sheetFor(title) {
    var t = (title || '').trim().toLowerCase(), hit = null;
    [].forEach.call(document.querySelectorAll('.aw-rail a'), function (a) {
      var n = a.querySelector('.aw-no'), txt = a.textContent.replace(n ? n.textContent : '', '').trim().toLowerCase();
      if (!hit && n && txt === t) hit = n.textContent.trim();
    });
    return hit;
  }
  function head() {
    var v = document.getElementById('vArch'); if (!v || v.querySelector('.cd-head')) return;
    var eb = v.querySelector(':scope>.eyebrow'), h1 = v.querySelector(':scope>h1');
    var hd = document.createElement('header'); hd.className = 'cd-head';
    hd.innerHTML = '<div><span class="cd-k">Architecture · A-000</span></div><div><span class="cd-k">Interactive</span><strong>5 projects in 3D</strong></div><div><span class="cd-k">Sheets</span><strong>A-001 to A-600</strong></div>';
    hd.firstChild.appendChild(h1); if (eb) eb.remove(); v.insertBefore(hd, v.firstChild);
  }
  function panels() {
    [].forEach.call(document.querySelectorAll('#panels .panel'), function (p) {
      var key = (p.id || '').replace('cat-', ''), h2 = p.querySelector(':scope>h2');
      if (h2 && !p.querySelector('.cd-bar')) {
        var bar = document.createElement('div'); bar.className = 'cd-bar';
        var n = p.querySelectorAll('.tile').length;
        bar.innerHTML = '<b>' + (NO[key] || '') + '</b>'; p.insertBefore(bar, h2); bar.appendChild(h2);
        var k = document.createElement('span'); k.className = 'cd-k'; k.textContent = n ? n + (n === 1 ? ' sheet' : ' sheets') : ''; bar.appendChild(k);
      }
      [].forEach.call(p.querySelectorAll('.models:not(.drafting-sets) .tile'), function (t) {
        var body = t.querySelector('.body'); if (!body || body.querySelector('.am-row')) return;
        var no = sheetFor((t.querySelector('h3') || {}).textContent) || NO[key];
        var d = document.createElement('div'); d.className = 'am-row'; d.innerHTML = '<div><span class="cd-k">Scale</span><strong>NTS</strong></div><div class="am-no"><span class="cd-k">Sheet</span><strong>' + no + '</strong></div>';
        body.appendChild(d);
      });
    });
  }
  function run() { head(); panels(); }
  var mo = new MutationObserver(run);
  function start() { run(); var pn = document.getElementById('panels'); if (pn) mo.observe(pn, { childList: true, subtree: true }); setTimeout(run, 600); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  var f = document.createElement('span'); f.className = 'mock-flag'; f.textContent = 'Architecture mockup'; document.addEventListener('DOMContentLoaded', function () { document.body.appendChild(f); });
})();
