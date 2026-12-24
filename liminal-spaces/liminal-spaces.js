/* Liminal Spaces: the static slider. */
(function(){
  var dial=document.querySelector('.ls-static input'),screen=document.querySelector('.ls-screen');
  if(dial)dial.addEventListener('input',function(){screen.style.setProperty('--s',dial.value/100)});
})();
