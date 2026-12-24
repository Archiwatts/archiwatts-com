/* Collection pages viewer (Consulting, Renders, Fabrication), adapted from the Drafting viewer. Data comes from #cwData. */
(function(){const X=document.getElementById('cwData'),D=JSON.parse(X.textContent),N=+X.dataset.n,ML=X.dataset.ml,DL=X.dataset.dl,CL=X.dataset.cnt;let pin=0;const $=i=>document.getElementById(i);const F=$('ipFeat');let cur=0,pg=0,t=0;
const R=matchMedia('(prefers-reduced-motion: reduce)').matches;
function page(n){const d=D[cur];pg=(n+d.pages.length)%d.pages.length;$('dpImg').src=d.pages[pg];$('dpImg').alt=d.alts&&d.alts[pg]||d.n+', '+d.caps[pg];$('dpCap').textContent=d.caps[pg];$('dpNum').textContent=(pg+1)+' / '+d.pages.length;$('dpRange').value=pg+1;
const nx=new Image();nx.src=d.pages[(pg+1)%d.pages.length];}
function show(k,f){if(k===cur||(!f&&k<N&&cur===k+N))return;cur=k;const d=D[k];document.querySelectorAll('#ipList a[data-i]').forEach((a,i)=>a.classList.toggle('on',i===k%N));document.querySelectorAll('.cw-sub a[data-v]').forEach(a=>a.classList.toggle('on',+a.dataset.v===k));F.classList.add('swap');
setTimeout(()=>{$('dpSet').textContent=d.n+' · '+d.ty;$('dpAr').textContent=d.ar;$('dpArW').hidden=!d.ar;$('dpSc').parentNode.hidden=!d.sc;const hd=!!D[k%N+N];$('cwMode').hidden=!hd;$('cwMode').textContent=k<N?'▤ '+DL:'▣ '+ML;$('cwDl').hidden=!d.pdf;if(d.pdf)$('cwDl').href=d.pdf;$('dpShL').textContent=k<N?CL:'SHEETS';$('cwWalk').hidden=!d.lk;if(d.lk)$('cwWalk').href=d.lk;$('dpRange').max=d.pages.length;$('dpK').textContent=d.n;$('dpT').textContent=d.n;$('dpLede').textContent=d.d;$('dpTy').textContent=d.ty;$('dpSh').textContent=d.pages.length;$('dpSc').textContent=d.sc;page(d.st||0);F.classList.toggle('cw-doc',k>=N&&!!d.paper);F.classList.toggle('cw-soon',!!d.soon);F.classList.remove('swap')},R?0:160)}
document.querySelectorAll('#ipList a[data-i]').forEach(a=>{const k=+a.dataset.i;a.addEventListener('mouseenter',()=>{if(pin)return;clearTimeout(t);t=setTimeout(()=>show(k),R?0:160)});a.addEventListener('focus',()=>{if(!pin)show(k)});a.addEventListener('click',e=>{e.preventDefault();pin=1;show(k,1);$('dpView').focus()})});
document.querySelectorAll('.dp-card').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();pin=1;show(+a.dataset.i,1);$('dpView').scrollIntoView({behavior:R?'auto':'smooth',block:'center'});$('dpView').focus({preventScroll:true})}));
$('dpFirst').onclick=()=>page(0);$('dpLast').onclick=()=>page(D[cur].pages.length-1);$('dpPrev').onclick=()=>page(pg-1);$('dpNext').onclick=()=>page(pg+1);$('dpRange').oninput=e=>page(e.target.value-1);
$('dpView').addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;if(e.key==='ArrowRight'){page(pg+1);e.preventDefault()}if(e.key==='ArrowLeft'){page(pg-1);e.preventDefault()}if(e.key==='Home'){page(0);e.preventDefault()}if(e.key==='End'){page(D[cur].pages.length-1);e.preventDefault()}});

/* full screen viewer with zoom and pan */
const FS=$('dpFs'),ST=$('fsStage'),IM=$('fsImg');let fp=0,z=1,base=1,tx=0,ty=0,ret=null;
function apply(){IM.style.transform='translate('+tx+'px,'+ty+'px) scale('+z+')';$('fsZ').textContent=z<=1.001?'Fit':Math.round(z*100)+'%'}
function fit(){const W=ST.clientWidth,H=ST.clientHeight,w=IM.naturalWidth||1,h=IM.naturalHeight||1;base=Math.min(W/w,H/h);IM.style.width=(w*base)+'px';z=1;tx=(W-w*base)/2;ty=(H-h*base)/2;apply()}
function clampPan(){const W=ST.clientWidth,H=ST.clientHeight,iw=IM.naturalWidth*base*z,ih=IM.naturalHeight*base*z;
 tx=iw<=W?(W-iw)/2:Math.min(0,Math.max(W-iw,tx));ty=ih<=H?(H-ih)/2:Math.min(0,Math.max(H-ih,ty))}
function zoomAt(f,cx,cy){const nz=Math.min(8,Math.max(1,z*f));if(cx==null){cx=ST.clientWidth/2;cy=ST.clientHeight/2}tx=cx-(cx-tx)*nz/z;ty=cy-(cy-ty)*nz/z;z=nz;clampPan();apply()}
function fpage(n){const d=D[cur];fp=(n+d.pages.length)%d.pages.length;IM.src=d.full[fp];IM.alt=d.alts&&d.alts[fp]||d.n+', '+d.caps[fp];$('fsCap').textContent=d.caps[fp];$('fsNum').textContent=(fp+1)+' / '+d.pages.length;page(fp);RL.querySelectorAll('button').forEach((b,i)=>{const on=i===fp;b.classList.toggle('on',on);if(on){b.setAttribute('aria-current','true');b.scrollIntoView({block:'nearest',behavior:R?'auto':'smooth'})}else b.removeAttribute('aria-current')})}
const RL=$('fsRail');function buildRail(){const d=D[cur];RL.textContent='';d.pages.forEach((p,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',(cur<N?(X.dataset.unit||'Image')+' ':'Sheet ')+(i+1)+', '+d.caps[i]);const im=document.createElement('img');im.src=p;im.alt='';im.loading='lazy';const sp=document.createElement('span');sp.textContent=(i+1)+' · '+d.caps[i];b.append(im,sp);b.onclick=()=>fpage(i);RL.append(b)})}
$('fsRailBtn').onclick=()=>{RL.hidden=!RL.hidden;$('fsRailBtn').setAttribute('aria-pressed',String(!RL.hidden));fit()};
IM.addEventListener('load',fit);
function openFs(){const d=D[cur];ret=document.activeElement;$('fsSet').textContent=d.n+' · '+d.ty;$('fsDoc').hidden=!d.pdf;if(d.pdf)$('fsDoc').href=d.pdf;buildRail();FS.hidden=false;document.documentElement.style.overflow='hidden';fpage(pg);
 if(FS.requestFullscreen)FS.requestFullscreen().catch(()=>{});$('fsClose').focus()}
function closeFs(){if(FS.hidden)return;FS.hidden=true;document.documentElement.style.overflow='';if(document.fullscreenElement&&document.exitFullscreen)document.exitFullscreen().catch(()=>{});if(ret)ret.focus()}
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&!FS.hidden)closeFs()});
$('dpFsBtn').onclick=openFs;$('dpImg').closest('.dp-sheet').onclick=openFs;$('fsClose').onclick=closeFs;
$('fsPrev').onclick=()=>fpage(fp-1);$('fsNext').onclick=()=>fpage(fp+1);
$('fsIn').onclick=()=>zoomAt(1.4);$('fsOut').onclick=()=>zoomAt(1/1.4);$('fsFit').onclick=fit;
ST.addEventListener('wheel',e=>{e.preventDefault();const r=ST.getBoundingClientRect();zoomAt(e.deltaY<0?1.18:1/1.18,e.clientX-r.left,e.clientY-r.top)},{passive:false});
ST.addEventListener('dblclick',e=>{const r=ST.getBoundingClientRect();if(z>1.01)fit();else zoomAt(2.5,e.clientX-r.left,e.clientY-r.top)});
const P=new Map();let pd=0;
ST.addEventListener('pointerdown',e=>{ST.setPointerCapture(e.pointerId);P.set(e.pointerId,{x:e.clientX,y:e.clientY});ST.classList.add('drag');if(P.size===2){const[a,b]=[...P.values()];pd=Math.hypot(a.x-b.x,a.y-b.y)}});
ST.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;const o=P.get(e.pointerId);P.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(P.size===2){const[a,b]=[...P.values()],d=Math.hypot(a.x-b.x,a.y-b.y),r=ST.getBoundingClientRect();if(pd)zoomAt(d/pd,(a.x+b.x)/2-r.left,(a.y+b.y)/2-r.top);pd=d}
 else{tx+=e.clientX-o.x;ty+=e.clientY-o.y;clampPan();apply()}});
const up=e=>{P.delete(e.pointerId);if(P.size<2)pd=0;if(!P.size)ST.classList.remove('drag')};ST.addEventListener('pointerup',up);ST.addEventListener('pointercancel',up);
addEventListener('resize',()=>{if(!FS.hidden)fit()});
document.addEventListener('keydown',e=>{if(FS.hidden)return;if(e.key==='Escape'){closeFs();e.preventDefault()}else if(e.key==='ArrowRight'){fpage(fp+1);e.preventDefault()}else if(e.key==='ArrowLeft'){fpage(fp-1);e.preventDefault()}else if(e.key==='+'||e.key==='='){zoomAt(1.4)}else if(e.key==='-'){zoomAt(1/1.4)}else if(e.key==='0'){fit()}else if(e.key==='Home'){fpage(0);e.preventDefault()}else if(e.key==='End'){fpage(D[cur].pages.length-1);e.preventDefault()}
 else if(e.key==='Tab'){const f=[...FS.querySelectorAll('button,a')];const i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){f[f.length-1].focus();e.preventDefault()}else if(!e.shiftKey&&i===f.length-1){f[0].focus();e.preventDefault()}}});
document.querySelectorAll('.dp-viewset').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();pin=1;show(+a.dataset.i,1);$('dpView').scrollIntoView({behavior:R?'auto':'smooth',block:'center'});$('dpView').focus({preventScroll:true})}));
const HK={'project-construction-details':6,'project-cantilever-barn':7,'project-ubc-tallwood-house':8,'project-redfox-commons':9};function hk(){const h=location.hash.slice(1),m=h.match(/^project-house-0([1-6])$/);const k=m?+m[1]-1:HK[h];return k!=null&&D[k]?k:-1}function go(sm){const k=hk();if(k<0)return;show(k);$('dpView').scrollIntoView({behavior:sm&&!R?'smooth':'auto',block:'center'})}addEventListener('hashchange',()=>go(1));if(hk()>=0)setTimeout(()=>go(0),50);
D.forEach(d=>{const i=new Image();i.src=d.pages[0]});
document.querySelectorAll('#ipList .cw-r').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();pin=1;show(+a.dataset.v,1);$('dpView').focus()}));$('cwMode').onclick=()=>{pin=1;show(cur<N?cur+N:cur-N,1)};
const AL={'project-design360':'cw-3'},hs=AL[location.hash.slice(1)]||location.hash.slice(1);let hi=D.findIndex(d=>d.id&&d.id===hs);const hm=hs.match(/^cw-(\d+)$/);if(hi<0&&hm&&D[+hm[1]])hi=+hm[1];if(hi>=0){cur=-1;show(hi,1);setTimeout(()=>$('dpView').scrollIntoView({block:'center'}),50)}else{const S=+X.dataset.start||0;if(S&&D[S]){cur=-1;show(S,1)}}
addEventListener('hashchange',()=>{const h=AL[location.hash.slice(1)]||location.hash.slice(1),i=D.findIndex(d=>d&&d.id===h);if(i>=0){pin=1;show(i,1);$('dpView').scrollIntoView({behavior:R?'auto':'smooth',block:'center'})}});
})();
