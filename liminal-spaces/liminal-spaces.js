/* Liminal Spaces: the static slider. */
(function(){
  var dial=document.querySelector('.ls-static input'),screen=document.querySelector('.ls-screen');
  if(dial)dial.addEventListener('input',function(){screen.style.setProperty('--s',dial.value/100)});
})();
/* The trailer is the first set: it plays when it is on screen (without sound, browsers ask for that), then the viewer moves on to the presentation by itself. */
(function(){
  var v=document.getElementById('lsTr'),img=document.getElementById('dpImg'),snd=document.getElementById('lsSnd');if(!v||!img)return;
  var sheet=v.parentNode,seen=false,done=false,held=false,ours=false,still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function on(){return /teaser\.webp/.test(img.getAttribute('src')||'')}
  function stop(){if(!v.paused){ours=true;v.pause()}}
  function sync(){var o=on();v.hidden=!o;snd.hidden=!o||!v.muted;if(o&&seen&&!done&&!held&&!still){v.preload='auto';var p=v.play();if(p)p.catch(function(){})}else if(!o||!seen)stop()}
  new MutationObserver(sync).observe(img,{attributes:true,attributeFilter:['src']});
  new IntersectionObserver(function(e){seen=e[e.length-1].intersectionRatio>=.5;sync()},{threshold:[0,.5]}).observe(sheet);
  v.addEventListener('pause',function(){if(!ours&&!v.ended)held=true;ours=false});v.addEventListener('play',function(){held=false});
  v.addEventListener('volumechange',function(){snd.hidden=!on()||!v.muted});
  v.addEventListener('ended',function(){done=true;if(document.fullscreenElement===v)document.exitFullscreen().catch(function(){});if(on())document.querySelector('#ipList a[data-i="1"]').click()});
  v.addEventListener('click',function(e){e.stopPropagation()});
  snd.addEventListener('click',function(e){e.stopPropagation();v.muted=false;v.currentTime=0;done=false;v.play()});
  document.getElementById('dpFsBtn').addEventListener('click',function(e){if(on()&&v.requestFullscreen){e.stopImmediatePropagation();v.requestFullscreen()}},true);
  document.getElementById('ipList').addEventListener('click',function(e){if(e.target.closest('[data-i="0"],[data-v="0"]')){done=held=false;if(v.ended)v.currentTime=0;setTimeout(sync,60)}});
  sync();
})();
