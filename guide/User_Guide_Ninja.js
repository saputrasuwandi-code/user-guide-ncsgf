/* User_Guide_Ninja.js — Maskot rahasia NINJA (berjubah hitam, berkaki, lari).
   Jalan di semua halaman (portal, finding, guide). Muncul acak-jarang & saat klik logo apa pun.
   Berca/#lgB → aksi bawah; Jamkrida/#lgJ → aksi atas; logo lain → acak.
   (c) 2026 Berca x PT Jamkrida Jakarta (Perseroda). FP:cb18ec00b8610684fa451ae676b0d76c */
(function(){
if(window.NINJA_ON)return;window.NINJA_ON=true;
var R2=function(a){return a[Math.floor(Math.random()*a.length)]};

function char(){return ''+
'<svg viewBox="0 0 80 104" class="njsvg" xmlns="http://www.w3.org/2000/svg">'+
'<defs>'+
'<radialGradient id="njb" cx=".4" cy=".3" r=".85"><stop offset="0" stop-color="#394150"/><stop offset="1" stop-color="#121722"/></radialGradient>'+
'<linearGradient id="njh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b313d"/><stop offset="1" stop-color="#0d1017"/></linearGradient>'+
'<filter id="njgl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>'+
'</defs>'+
'<ellipse class="njsh" cx="40" cy="100" rx="19" ry="3.4" fill="#000" opacity=".28"/>'+
'<path class="njscarf" d="M30 42 q-22 3 -32 18 q17 -2 33 -8z" fill="#b01e23"/>'+
'<g class="njThr njThrL"><path d="M30 88 q3.5 10 2 15 q-2 -2.5 -4 0 q-1.5 -5 2 -15z" fill="#ff8a1e"/><path d="M30.5 89 q2 7 1.2 11 q-1.2 -1.4 -2.4 0 q-0.8 -3.6 1.2 -11z" fill="#ffe59a"/></g>'+
'<g class="njThr njThrR"><path d="M46 88 q3.5 10 2 15 q-2 -2.5 -4 0 q-1.5 -5 2 -15z" fill="#ff8a1e"/><path d="M46.5 89 q2 7 1.2 11 q-1.2 -1.4 -2.4 0 q-0.8 -3.6 1.2 -11z" fill="#ffe59a"/></g>'+
'<rect x="28" y="72" width="11" height="15" rx="4" fill="url(#njh)"/><rect x="41" y="72" width="11" height="15" rx="4" fill="url(#njh)"/>'+
'<ellipse cx="33.5" cy="87" rx="5.2" ry="2.3" fill="#0a0d13"/><ellipse cx="46.5" cy="87" rx="5.2" ry="2.3" fill="#0a0d13"/>'+
'<circle class="njrep" cx="33.5" cy="86.5" r="2.4" fill="#7bf3ff" filter="url(#njgl)"/><circle class="njrep" cx="46.5" cy="86.5" r="2.4" fill="#7bf3ff" filter="url(#njgl)"/>'+
'<g class="njArmL"><rect x="17" y="46" width="8" height="22" rx="4" fill="url(#njh)"/><circle cx="21" cy="69" r="4.6" fill="#191d26"/></g>'+
'<g class="njArmR"><rect x="55" y="46" width="8" height="22" rx="4" fill="url(#njh)"/><circle cx="59" cy="69" r="4.6" fill="#191d26"/></g>'+
'<g class="njbody">'+
'<path d="M25 44 Q40 35 55 44 L59 76 Q40 85 21 76 Z" fill="url(#njb)" stroke="#000" stroke-width=".8"/>'+
'<rect x="23" y="62" width="34" height="6.5" rx="2" fill="#b01e23"/><rect x="37" y="62" width="6" height="6.5" fill="#8a161a"/>'+
'<g class="njhead">'+
'<rect x="25" y="10" width="30" height="31" rx="14" fill="url(#njh)" stroke="#000" stroke-width=".8"/>'+
'<rect x="27" y="21" width="26" height="9.5" rx="4" fill="#070a0e"/>'+
'<ellipse class="njeye" cx="35" cy="26" rx="3" ry="2.1" fill="#4ff0ff" filter="url(#njgl)"/>'+
'<ellipse class="njeye" cx="47" cy="26" rx="3" ry="2.1" fill="#4ff0ff" filter="url(#njgl)"/>'+
'<rect x="24" y="15" width="32" height="6" rx="2" fill="#c0272d"/><circle cx="40" cy="18" r="2.4" fill="#fff"/><path d="M37.6 18 h4.8 M40 15.6 v4.8" stroke="#c0272d" stroke-width=".9"/>'+
'<path class="njtail njt1" d="M55 16 q17 1 27 9 q-14 0 -28 -3z" fill="#c0272d"/>'+
'<path class="njtail njt2" d="M55 20 q14 4 23 13 q-13 -2 -24 -7z" fill="#9e1f24"/>'+
'</g>'+
'</g>'+
'</svg>';}

var css=
'#nrtNinja,.njGhost{position:fixed;z-index:2147483000;width:62px;height:82px;left:-170px;bottom:40px;pointer-events:none;display:none;will-change:transform}'+
'#nrtNinja .njsvg,.njGhost .njsvg{width:62px;height:82px;overflow:visible}'+
'.njThr,.njArmL,.njArmR,.njbody,.njtail,.njscarf,.njhead,.njrep{transform-box:fill-box}'+
'.njThr{transform-origin:50% 0%;opacity:0}.njArmL,.njArmR{transform-origin:50% 12%}.njbody{transform-origin:50% 100%}.njhead{transform-origin:50% 100%}'+
'.njtail{transform-origin:0% 50%;animation:njtail .5s ease-in-out infinite alternate}.njt2{animation-duration:.42s}'+
'.njscarf{transform-origin:100% 50%;animation:njtail .6s ease-in-out infinite alternate}'+
'@keyframes njtail{from{transform:rotate(-10deg)}to{transform:rotate(18deg)}}'+
'.njrep{animation:njpulse 1.1s ease-in-out infinite}@keyframes njpulse{0%,100%{opacity:.7}50%{opacity:1}}'+
'.njboost .njThr{opacity:1;animation:njflame .11s linear infinite}'+
'@keyframes njflame{0%{transform:scaleY(.9) scaleX(1.05)}50%{transform:scaleY(1.45) scaleX(.76)}100%{transform:scaleY(1) scaleX(1)}}'+
'.njboost .njbody{animation:njhover .5s ease-in-out infinite}@keyframes njhover{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}'+
'.njboost .njArmL{transform:rotate(15deg)}.njboost .njArmR{transform:rotate(-15deg)}'+
'@media(prefers-reduced-motion:reduce){#nrtNinja *{animation:none!important}}';

var nj,njBusy=false;
function build(){
 if(document.getElementById('nrtNinja'))return;
 var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 nj=document.createElement('div');nj.id='nrtNinja';nj.innerHTML=char();document.body.appendChild(nj);
}
function resetPos(){nj.style.left='-170px';nj.style.right='auto';nj.style.top='auto';nj.style.bottom='40px'}
function end(){nj.style.display='none';nj.classList.remove('njboost');resetPos();njBusy=false}
function star(txt,x){var e=document.createElement('div');e.textContent=txt;e.style.cssText='position:absolute;top:-6px;left:'+(x||32)+'px;font-size:15px;pointer-events:none';nj.appendChild(e);e.animate([{opacity:0,transform:'translateY(5px)'},{opacity:1,offset:.3},{opacity:0,transform:'translateY(-15px)'}],{duration:900});setTimeout(function(){try{e.remove()}catch(x){}},950)}
function fly(txt,x,y,dx,dy,spin,dur,size){var s=document.createElement('div');s.textContent=txt;s.style.cssText='position:fixed;z-index:2147483001;font-size:'+(size||18)+'px;left:'+x+'px;top:'+y+'px;pointer-events:none';document.body.appendChild(s);s.animate([{transform:'translate(0,0) rotate(0)'},{transform:'translate('+dx+'px,'+dy+'px) rotate('+spin+'deg)'}],{duration:dur,easing:'ease-out'});setTimeout(function(){try{s.remove()}catch(x){}},dur+40)}
function rock(x,y){var e=document.createElement('div');e.textContent='🪨';e.style.cssText='position:fixed;z-index:2147482999;font-size:20px;left:'+x+'px;top:'+y+'px;pointer-events:none';document.body.appendChild(e);e.animate([{opacity:0,transform:'scale(.5)'},{opacity:1,transform:'scale(1)'}],{duration:180,fill:'forwards'});setTimeout(function(){e.animate([{opacity:1},{opacity:0}],{duration:420,fill:'forwards'});setTimeout(function(){try{e.remove()}catch(x){}},440)},1200)}
function anim(kf,opt){var a=nj.animate(kf,opt);return a}

// ---------- aksi BAWAH ----------
function dash(){if(njBusy)return;njBusy=true;var W=innerWidth;nj.style.top='auto';nj.style.bottom='46px';nj.style.left='-170px';nj.style.display='block';
 anim([{transform:'translate(0,0)'},{transform:'translate(150px,0)'}],{duration:600,easing:'ease-out',fill:'forwards'}).onfinish=function(){star('👀',40);
  setTimeout(function(){nj.classList.add('njboost');anim([{transform:'translate(150px,0)'},{transform:'translate(130px,0)',offset:.12},{transform:'translate('+(W+210)+'px,-4px) rotate(8deg)'}],{duration:1700,easing:'ease-in',fill:'forwards'}).onfinish=end},650)}}
function shuriken(){if(njBusy)return;njBusy=true;var W=innerWidth;nj.style.top='auto';nj.style.bottom='46px';nj.style.left='-170px';nj.style.display='block';nj.classList.add('njboost');
 anim([{transform:'translate(0,0)'},{transform:'translate(160px,0)'}],{duration:900,easing:'linear',fill:'forwards'}).onfinish=function(){nj.classList.remove('njboost');
  var r=nj.getBoundingClientRect();fly('✴️',r.left+r.width*0.7,r.top+r.height*0.38,W,0,1440,760,18);
  setTimeout(function(){nj.classList.add('njboost');anim([{transform:'translate(160px,0)'},{transform:'translate('+(W+210)+'px,-4px) rotate(8deg)'}],{duration:1400,easing:'ease-in',fill:'forwards'}).onfinish=end},420)}}
function flip(){if(njBusy)return;njBusy=true;var W=innerWidth;nj.style.top='auto';nj.style.bottom='46px';nj.style.left='-170px';nj.style.display='block';nj.classList.add('njboost');
 anim([{transform:'translate(0,0)'},{transform:'translate(170px,0)'}],{duration:800,easing:'linear',fill:'forwards'}).onfinish=function(){nj.classList.remove('njboost');
  anim([{transform:'translate(170px,0) rotate(0)'},{transform:'translate('+Math.round(W*0.42)+'px,-78px) rotate(-360deg)',offset:.55},{transform:'translate('+Math.round(W*0.66)+'px,0) rotate(-720deg)',offset:.8},{transform:'translate('+(W+210)+'px,-6px) rotate(-720deg)'}],{duration:1500,easing:'ease-in-out',fill:'forwards'}).onfinish=end}}
function smoke(){if(njBusy)return;njBusy=true;nj.style.top='auto';nj.style.bottom='46px';nj.style.left='-170px';nj.style.display='block';nj.classList.add('njboost');
 anim([{transform:'translate(0,0)'},{transform:'translate(185px,0)'}],{duration:900,easing:'linear',fill:'forwards'}).onfinish=function(){nj.classList.remove('njboost');star('👀',40);
  setTimeout(function(){var r=nj.getBoundingClientRect();var p=document.createElement('div');p.textContent='💨';p.style.cssText='position:fixed;z-index:2147483001;font-size:30px;left:'+r.left+'px;top:'+(r.top+6)+'px;pointer-events:none';document.body.appendChild(p);p.animate([{opacity:0,transform:'scale(.5)'},{opacity:1,transform:'scale(1.7)',offset:.4},{opacity:0,transform:'scale(2.4)'}],{duration:820});setTimeout(function(){try{p.remove()}catch(x){}},840);
   anim([{transform:'translate(185px,0)',opacity:1},{transform:'translate(185px,0)',opacity:0}],{duration:260,fill:'forwards'}).onfinish=end},700)}}
function duo(){if(njBusy)return;njBusy=true;var W=innerWidth;nj.style.top='auto';nj.style.bottom='46px';nj.style.left='-170px';nj.style.display='block';nj.classList.add('njboost');
 anim([{transform:'translate(0,0)'},{transform:'translate('+(W+210)+'px,0)'}],{duration:2500,easing:'linear',fill:'forwards'}).onfinish=end;
 var g=nj.cloneNode(true);g.id='';g.className='njGhost njboost';g.style.display='block';g.style.left='-250px';g.style.bottom='46px';document.body.appendChild(g);
 g.animate([{transform:'translate(0,0)'},{transform:'translate('+(W+290)+'px,0)'}],{duration:2500,easing:'linear'});
 setTimeout(function(){try{g.remove()}catch(x){}},2600)}

// ---------- aksi ATAS ----------
function top(){if(njBusy)return;njBusy=true;var W=innerWidth,mid=Math.round(W*0.5);nj.style.bottom='auto';nj.style.top='12px';nj.style.left='-170px';nj.style.display='block';nj.classList.add('njboost');
 anim([{transform:'translate(0,0) rotate(0)'},{transform:'translate('+(mid-110)+'px,0) rotate(0)'}],{duration:1100,easing:'linear',fill:'forwards'}).onfinish=function(){
  nj.classList.remove('njboost');var r=nj.getBoundingClientRect();rock(r.left+r.width*0.82,r.top+r.height-8);
  anim([{transform:'translate('+(mid-110)+'px,0) rotate(0)'},{transform:'translate('+(mid-78)+'px,30px) rotate(80deg)'}],{duration:440,easing:'ease-in',fill:'forwards'}).onfinish=function(){star('💫',28);
   setTimeout(function(){anim([{transform:'translate('+(mid-78)+'px,30px) rotate(80deg)'},{transform:'translate('+(mid-60)+'px,0) rotate(0)'}],{duration:500,easing:'ease-out',fill:'forwards'}).onfinish=function(){
    nj.classList.add('njboost');anim([{transform:'translate('+(mid-60)+'px,0) rotate(0)'},{transform:'translate('+(W+210)+'px,-6px) rotate(6deg)'}],{duration:1400,easing:'ease-in',fill:'forwards'}).onfinish=end}},900)}}}
function topFlip(){if(njBusy)return;njBusy=true;var W=innerWidth,mid=Math.round(W*0.5);nj.style.bottom='auto';nj.style.top='12px';nj.style.left='-170px';nj.style.display='block';nj.classList.add('njboost');
 anim([{transform:'translate(0,0) rotate(0)'},{transform:'translate('+(mid-100)+'px,0) rotate(0)'}],{duration:1000,easing:'linear',fill:'forwards'}).onfinish=function(){nj.classList.remove('njboost');
  anim([{transform:'translate('+(mid-100)+'px,0) rotate(0)'},{transform:'translate('+mid+'px,-34px) rotate(-360deg)',offset:.5},{transform:'translate('+(mid+74)+'px,0) rotate(-360deg)',offset:.68},{transform:'translate('+(W+210)+'px,-8px) rotate(-352deg)'}],{duration:1700,easing:'ease-in-out',fill:'forwards'}).onfinish=end}}
function wall(){if(njBusy)return;njBusy=true;var H=innerHeight;nj.style.left='auto';nj.style.right='8px';nj.style.top='auto';nj.style.bottom='-90px';nj.style.display='block';nj.classList.remove('njboost');
 anim([{transform:'translate(0,0) rotate(-90deg)'},{transform:'translate(-6px,-'+Math.round(H*0.4)+'px) rotate(-90deg)',offset:.4},{transform:'translate(2px,-'+Math.round(H*0.65)+'px) rotate(-90deg)',offset:.65},{transform:'translate(-4px,-'+(H+130)+'px) rotate(-90deg)'}],{duration:3400,easing:'ease-in-out',fill:'forwards'}).onfinish=end}

var BOT=[dash,dash,shuriken,flip,smoke,duo],TOPV=[top,top,topFlip,wall];
function bottom(){R2(BOT)()}
function topv(){R2(TOPV)()}
function anyAct(){R2([bottom,bottom,topv])()}

// ---------- bind semua logo di halaman ini ----------
function bind(){
 var els=document.querySelectorAll('#lgJ,#lgB,.logo,.logos,[class*="logo"],[id*="logo"],img[alt*="Jamkrida" i],img[alt*="Berca" i]');
 els.forEach(function(el){if(el.__nj)return;el.__nj=1;el.style.cursor='pointer';
  el.addEventListener('click',function(){if(el.id==='lgB')bottom();else if(el.id==='lgJ')topv();else anyAct()})});
}

function init(){
 build();bind();setInterval(bind,3000);
 setInterval(function(){if(njBusy||document.hidden)return;var h=new Date().getHours();var night=(h>=22||h<5);var ch=night?0.06:0.015;if(Math.random()<ch)anyAct()},45000);
 window.NINJA={bottom:bottom,top:topv,dash:dash,shuriken:shuriken,flip:flip,smoke:smoke,duo:duo,topFlip:topFlip,wall:wall,anyAct:anyAct};
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
