/* Interactive projects page: pointing at (or focusing) a name in the list shows that model in the
   highlighted area; it stays until another name is chosen. A click opens the model. */
(function () {
  var D = JSON.parse(document.getElementById('ipData').textContent);
  var $ = function (i) { return document.getElementById(i); };
  var F = $('ipFeat'), cur = -1, links = document.querySelectorAll('#ipList a');
  links.forEach(function (a, i) { if (a.classList.contains('on')) cur = i; });
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  D.forEach(function (d) { if (d.hero) { var im = new Image(); im.src = d.hero; } });
  function show(k) {
    if (k === cur) return; cur = k; var d = D[k];
    links.forEach(function (a, i) { a.classList.toggle('on', i === k); });
    F.classList.add('swap');
    setTimeout(function () {
      $('ipImg').src = d.hero; $('ipImg').alt = d.t + ' 3D model'; $('ipB3').textContent = d.lab;
      $('ipK').textContent = 'Highlighted model · ' + d.n; $('ipT').textContent = d.t;
      var L = $('ipLogo'); L.hidden = !d.logo; if (d.logo) L.src = d.logo;
      $('ipLede').textContent = d.lede; $('ipTy').textContent = d.ty;
      $('ipSl').textContent = d.sl.toUpperCase(); $('ipSv').textContent = d.sv; $('ipMo').textContent = d.model;
      var P = $('ipPanel'); P.hidden = !d.panel;
      if (d.panel) { P.style.backgroundImage = "url('" + d.panel + "')"; P.setAttribute('aria-label', d.t + ' render'); }
      $('ipHero').href = $('ip3d').href = d.m3; $('ipStory').href = d.story;
      F.classList.remove('swap');
    }, still ? 0 : 160);
  }
  links.forEach(function (a, i) {
    a.addEventListener('mouseenter', function () { show(i); });
    a.addEventListener('focus', function () { show(i); });
  });
})();
