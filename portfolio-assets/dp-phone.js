/* Phones and touch screens: swipe between sheets and images, in the viewer and in full screen; short labels for the viewer's buttons. */
(function(){
const $=i=>document.getElementById(i),SH=$('dpImg')&&$('dpImg').closest('.dp-feat .dp-sheet');
if(!SH||!$('dpNext'))return;
const phone=matchMedia('(max-width:700px)');
/* keep the symbol, hide the words on phones (the button keeps a full label) */
function iconify(el,lead){if(!el||el.dataset.ico)return;const t=el.textContent.trim(),m=lead?t.match(/^(\S+)\s+(.+)$/):t.match(/^(.+?)\s+(\S+)$/);if(!m)return;const sym=lead?m[1]:m[2],word=lead?m[2]:m[1];
 if(/[A-Za-z]/.test(sym))return;el.dataset.ico='1';if(!el.getAttribute('aria-label'))el.setAttribute('aria-label',word);el.title=word;el.textContent='';const s=document.createElement('span');s.setAttribute('aria-hidden','true');s.textContent=sym;const w=document.createElement('span');w.className='dp-wl';w.textContent=(lead?' ':'')+word+(lead?'':' ');lead?el.append(s,w):el.append(w,s)}
iconify($('dpFsBtn'),1);iconify($('cwWalk'));iconify($('cwDl'));iconify($('dpPdf'));
['dpFirst','dpLast'].forEach(id=>{const b=$(id);if(!b||b.querySelector('.dp-wl'))return;const t=b.textContent.trim(),f=id==='dpFirst',m=f?t.match(/^(\S+)\s+(.+)$/):t.match(/^(.+?)\s+(\S+)$/);if(!m)return;b.textContent='';const s=document.createElement('span');s.setAttribute('aria-hidden','true');s.textContent=f?m[1]:m[2];const w=document.createElement('span');w.className='dp-wl';w.textContent=f?' '+m[2]:m[1]+' ';f?b.append(s,w):b.append(w,s)});
/* title: name on top, the rest underneath */
const S=$('dpSet');function split(){if(!S||S.firstElementChild)return;const t=S.textContent,i=t.indexOf(' · ');if(i<0)return;const b=document.createElement('b');b.textContent=t.slice(0,i);const r=document.createElement('span');r.textContent=t.slice(i+3);S.textContent='';S.append(b,r)}
if(S){split();new MutationObserver(split).observe(S,{childList:true})}
/* swipe on the sheet; a real swipe doesn't open full screen */
const hint=document.createElement('span');hint.className='dp-swipehint';hint.setAttribute('aria-hidden','true');hint.textContent='Swipe for more · tap to zoom';SH.appendChild(hint);
const hide=()=>hint.classList.add('gone');setTimeout(hide,4000);
let sx=0,sy=0,st=0,swiped=0,multi=0;
SH.addEventListener('touchstart',e=>{multi=e.touches.length>1;const t=e.touches[0];sx=t.clientX;sy=t.clientY;st=Date.now();swiped=0},{passive:true});
SH.addEventListener('touchend',e=>{if(multi)return;const t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.4&&Date.now()-st<800){swiped=1;hide();(dx<0?$('dpNext'):$('dpPrev')).click()}},{passive:true});
SH.addEventListener('click',e=>{if(swiped){swiped=0;e.stopImmediatePropagation();e.preventDefault()}},true);
/* full screen: one-finger swipe changes the page when the sheet is not zoomed */
const ST=$('fsStage');if(ST&&$('fsNext')){let fx=0,fy=0,fn=0,ft=0;
 ST.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')return;fn++;if(fn===1){fx=e.clientX;fy=e.clientY;ft=Date.now()}});
 const end=e=>{if(e.pointerType==='mouse')return;const single=fn===1;fn=Math.max(0,fn-1);if(!single)return;const dx=e.clientX-fx,dy=e.clientY-fy,z=$('fsZ');
  if((!z||z.textContent.trim()==='Fit')&&Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.4&&Date.now()-ft<800)(dx<0?$('fsNext'):$('fsPrev')).click()};
 ST.addEventListener('pointerup',end);ST.addEventListener('pointercancel',()=>{fn=Math.max(0,fn-1)})}
/* tab row arrow goes away once you reach the end */
document.querySelectorAll('.ip-tabnav').forEach(n=>{const u=n.querySelector('.ip-tabs');if(!u)return;const f=()=>n.classList.toggle('at-end',u.scrollLeft+u.clientWidth>=u.scrollWidth-4);u.addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f()});
})();
