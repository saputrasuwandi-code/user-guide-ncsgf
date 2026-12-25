/* User_Guide_Mascot.js — Maskot narator reaktif untuk List SIT, List UAT, Find & Help.
   Menampilkan karakter robot yang sama seperti narator, lalu bereaksi saat TC diklik:
   TC hijau/biru (Pass) -> roket / jempol; TC merah (Fail) -> minta maaf / tangan menyilang.
   Buka filter Pass -> kembang api; buka filter Fail -> menangis. Di Find/Help -> sapaan acak.
   (c) 2026 Berca x PT Jamkrida Jakarta (Perseroda). FP:cb18ec00b8610684fa451ae676b0d76c */
(function(){
if(window.MASCOT_ON)return;window.MASCOT_ON=true;
var O={mid:'#e2effb',edge:'#9fc0e4',dark:'#6f97c6',line:'#9bb5d1',acc1:'#57abff',acc2:'#1a56b8',ear:'#2f8cff'};
var C='#4ff0ff',P='mm';
var R=function(a){return a[Math.floor(Math.random()*a.length)]};
function eyes(state){
 var arc=function(x){return '<path d="M'+x+' 55 q6 -7.5 12 0" stroke="'+C+'" stroke-width="3.6" fill="none" stroke-linecap="round"/>'};
 var op=function(x){return '<rect x="'+(x+2.5)+'" y="48" width="7" height="10" rx="3.5" fill="'+C+'"/><circle cx="'+(x+5)+'" cy="51" r="1.4" fill="#fff" opacity=".9"/>'};
 var cl=function(x){return '<path d="M'+x+' 54 h12" stroke="'+C+'" stroke-width="3" stroke-linecap="round"/>'};
 var wide=function(x){return '<circle cx="'+(x+6)+'" cy="53" r="6" fill="none" stroke="'+C+'" stroke-width="2.6"/><circle cx="'+(x+6)+'" cy="53" r="2.2" fill="'+C+'"/>'};
 var heart=function(x){return '<path d="M'+(x+6)+' 59 l-5 -5 a3 3 0 0 1 5 -4 a3 3 0 0 1 5 4z" fill="#ff5fa2"/>'};
 var sad=function(x){return '<path d="M'+x+' 58 q6 -6 12 0" stroke="'+C+'" stroke-width="3.2" fill="none" stroke-linecap="round" transform="translate(0,-2)"/>'};
 var angry=function(x,l){return '<path d="M'+x+' '+(l?'49':'46')+' l12 '+(l?'3':'3')+'" stroke="'+C+'" stroke-width="2.4" stroke-linecap="round"/><rect x="'+(x+2.5)+'" y="50" width="7" height="8" rx="3.5" fill="'+C+'"/>'};
 var f={open:[op,op],happy:[arc,arc],closed:[cl,cl],wide:[wide,wide],heart:[heart,heart],sad:[sad,sad]}[state];
 if(state==='angry')return '<g class="neyein">'+angry(41,false)+angry(67,true)+'</g>';
 if(!f)f=[op,op];
 return '<g class="neyein">'+f[0](41)+f[1](67)+'</g>';
}
function robot(){
 var p=P,o=O;
 var helm='<path d="M24 44 Q26 20 60 18 Q94 20 96 44 Q90 30 60 28 Q30 30 24 44Z" fill="url(#'+p+'a)"/><path d="M32 33 Q45 23 62 22" stroke="#bfe0ff" stroke-width="2" fill="none" opacity=".8" stroke-linecap="round"/><rect x="57" y="8" width="6" height="12" rx="3" fill="url(#'+p+'m)"/><circle class="nant" cx="60" cy="7" r="4.4" fill="#46c8ff" filter="url(#'+p+'gl)"/>';
 var arm=function(cls,x){return '<g class="'+cls+'"><rect x="'+x+'" y="99" width="14" height="30" rx="7" fill="url(#'+p+'b)" stroke="'+o.line+'" stroke-width=".8"/><path d="M'+(x+3)+' 103 v18" stroke="#fff" stroke-width="2" opacity=".7" stroke-linecap="round"/><circle cx="'+(x+7)+'" cy="131" r="6.2" fill="url(#'+p+'h)" stroke="'+o.line+'" stroke-width=".8"/></g>'};
 return '<svg viewBox="0 0 120 150" xmlns="http://www.w3.org/2000/svg" class="nr_'+p+'">'+
 '<defs>'+
 '<radialGradient id="'+p+'b" cx=".32" cy=".25" r=".9"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="'+o.mid+'"/><stop offset=".85" stop-color="'+o.edge+'"/><stop offset="1" stop-color="'+o.dark+'"/></radialGradient>'+
 '<radialGradient id="'+p+'h" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="'+o.edge+'"/></radialGradient>'+
 '<linearGradient id="'+p+'a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+o.acc1+'"/><stop offset="1" stop-color="'+o.acc2+'"/></linearGradient>'+
 '<linearGradient id="'+p+'m" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7f93a8"/><stop offset=".5" stop-color="#e6eef5"/><stop offset="1" stop-color="#7f93a8"/></linearGradient>'+
 '<radialGradient id="'+p+'v" cx=".4" cy=".25" r=".95"><stop offset="0" stop-color="#2c3f70"/><stop offset=".7" stop-color="#0c1530"/><stop offset="1" stop-color="#03060f"/></radialGradient>'+
 '<radialGradient id="'+p+'e" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#d4fbff"/><stop offset="1" stop-color="'+o.ear+'"/></radialGradient>'+
 '<filter id="'+p+'gl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="1.3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>'+
 '<filter id="'+p+'ds" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="3" stdDeviation="2.4" flood-color="#0b2a4a" flood-opacity=".32"/></filter>'+
 '</defs>'+
 '<ellipse class="nshadow" cx="60" cy="146" rx="30" ry="4.5" fill="#06222e" opacity=".22"/>'+
 '<g class="nbob"><g class="nfig" filter="url(#'+p+'ds)">'+
 arm('narmL',21)+arm('narmR',85)+
 '<path d="M35 98 Q60 88 85 98 L83 130 Q60 143 37 130Z" fill="url(#'+p+'b)" stroke="'+o.line+'" stroke-width=".9"/>'+
 '<path d="M40 102 Q46 99 52 99" stroke="#fff" stroke-width="2.4" opacity=".8" fill="none" stroke-linecap="round"/>'+
 '<circle cx="60" cy="116" r="11.5" fill="#fff" stroke="'+o.line+'" stroke-width=".8"/><circle cx="60" cy="116" r="9.6" fill="#d7191f"/><circle cx="60" cy="116" r="9.6" fill="none" stroke="#fff" stroke-width="1"/>'+
 '<text x="60" y="117.8" font-family="Arial,sans-serif" font-size="4.5" font-weight="900" fill="#fff" text-anchor="middle" textLength="14.5" lengthAdjust="spacingAndGlyphs">BERCA</text>'+
 '<rect x="52" y="86" width="16" height="9" rx="4" fill="url(#'+p+'m)"/>'+
 '<ellipse cx="60" cy="92" rx="22" ry="3.5" fill="#0b2a4a" opacity=".12"/>'+
 '<g class="nhead">'+
  '<ellipse cx="19" cy="56" rx="7.5" ry="12" fill="url(#'+p+'a)"/><ellipse cx="17.5" cy="56" rx="3.2" ry="6" fill="url(#'+p+'e)" filter="url(#'+p+'gl)"/>'+
  '<ellipse cx="101" cy="56" rx="7.5" ry="12" fill="url(#'+p+'a)"/><ellipse cx="102.5" cy="56" rx="3.2" ry="6" fill="url(#'+p+'e)" filter="url(#'+p+'gl)"/>'+
  '<rect x="21" y="22" width="78" height="66" rx="30" fill="url(#'+p+'b)" stroke="'+o.line+'" stroke-width=".9"/>'+
  '<ellipse cx="42" cy="32" rx="12" ry="5" fill="#fff" opacity=".75" transform="rotate(-18 42 32)"/>'+
  helm+
  '<rect x="29" y="35" width="62" height="42" rx="19" fill="url(#'+p+'v)"/>'+
  '<g filter="url(#'+p+'gl)">'+
   '<g class="neyes">'+eyes('open')+'</g>'+
   '<ellipse class="nmouth" cx="60" cy="67" rx="5.5" ry="1.6" fill="#4ff0ff"/>'+
   '<path class="nsmile" d="M54 66 q6 5 12 0" stroke="#4ff0ff" stroke-width="2.2" fill="none" stroke-linecap="round" style="display:none"/>'+
   '<path class="nfrown" d="M54 69 q6 -5 12 0" stroke="#4ff0ff" stroke-width="2.2" fill="none" stroke-linecap="round" style="display:none"/>'+
  '</g>'+
 '</g>'+
 '</g></g>'+
 '<g class="nfx"></g>'+
 '</svg>';
}
var css=
'#msc{position:fixed;right:18px;bottom:16px;z-index:88;width:96px;user-select:none;pointer-events:auto;transition:opacity .3s,transform .35s}'+
'#msc.off{opacity:0;transform:translateY(26px) scale(.7);pointer-events:none}'+
'#msc .mbox{position:relative;width:96px;height:118px;cursor:pointer}'+
'#msc .mbox:before{content:"";position:absolute;left:0;top:14px;width:96px;height:96px;border-radius:50%;background:radial-gradient(circle at 50% 42%,rgba(255,255,255,.96) 0 55%,rgba(207,230,246,.55) 74%,transparent 86%);z-index:-1}'+
'#msc svg{position:absolute;left:8px;top:0;width:80px;height:100px;overflow:visible}'+
'#msc .nfig{transform-box:fill-box;transform-origin:50% 100%}'+
'#msc .nhead{transform-box:fill-box;transform-origin:50% 92%}'+
'#msc .narmL,#msc .narmR{transform-box:fill-box;transform-origin:50% 12%}'+
'#msc .nbob{transform-box:fill-box;transform-origin:50% 100%;animation:mbob 3s ease-in-out infinite}'+
'@keyframes mbob{50%{transform:translateY(-3px)}}'+
'#msc .nshadow{transform-box:fill-box;transform-origin:50% 50%;animation:msh 3s ease-in-out infinite}'+
'@keyframes msh{50%{transform:scaleX(.86);opacity:.14}}'+
'#msc .nant{animation:mant 1.4s infinite}@keyframes mant{50%{opacity:.4}}'+
'#msc .mbub{position:absolute;bottom:120px;right:2px;width:max-content;max-width:230px;background:#fff;color:#0b2a4a;font:600 12px/1.35 "Segoe UI",Arial,sans-serif;padding:8px 11px;border-radius:12px;box-shadow:0 8px 22px rgba(6,24,43,.28);opacity:0;transform:translateY(6px) scale(.96);transition:.22s;pointer-events:none;border:1.5px solid #cfe3f1}'+
'#msc .mbub.on{opacity:1;transform:none}'+
'#msc .mbub:after{content:"";position:absolute;bottom:-7px;right:24px;width:12px;height:12px;background:#fff;border-right:1.5px solid #cfe3f1;border-bottom:1.5px solid #cfe3f1;transform:rotate(45deg)}'+
'#msc .mflame{position:absolute;left:34px;bottom:4px;width:28px;height:40px;opacity:0;pointer-events:none;background:radial-gradient(ellipse at 50% 20%,#fff 0 18%,#ffd24a 30%,#ff8a1e 60%,rgba(255,80,0,0) 85%);border-radius:50% 50% 50% 50%/30% 30% 70% 70%;filter:blur(1px)}'+
'#mscfw{position:fixed;inset:0;z-index:87;pointer-events:none}'+
'@media(prefers-reduced-motion:reduce){#msc *{animation:none!important}}'+
'#msc .mmute{position:absolute;top:-4px;left:-4px;width:22px;height:22px;border-radius:50%;border:0;background:#123a63;color:#fff;font-size:11px;line-height:22px;padding:0;cursor:pointer;pointer-events:auto;box-shadow:0 2px 6px rgba(0,0,0,.3);z-index:3;opacity:0;transition:opacity .2s}'+
'#msc:hover .mmute{opacity:1}'+
'#sitov .pill,#uatov .pill{cursor:pointer;transition:transform .12s}#sitov .pill:hover,#uatov .pill:hover{transform:scale(1.12)}';

var w,SV,bub,box,flame,hideT=0,ctx=null,lastReact=0,bubT=null;
var mMuted=false;try{mMuted=localStorage.getItem('msc_mute')==='1'}catch(e){}
var mVoices=[];
function loadVoices(){try{mVoices=(window.speechSynthesis&&speechSynthesis.getVoices())||[]}catch(e){mVoices=[]}}
if(window.speechSynthesis){loadVoices();try{speechSynthesis.addEventListener('voiceschanged',loadVoices)}catch(e){try{speechSynthesis.onvoiceschanged=loadVoices}catch(x){}}}
function pickVoice(){if(!mVoices.length)loadVoices();return mVoices.find(function(v){return /id[-_]?id/i.test(v.lang)})||mVoices.find(function(v){return /indones/i.test(v.name)})||mVoices.find(function(v){return /^id/i.test(v.lang)})||null}
var mAudio=null;
function ttsSpeak(t){if(!window.speechSynthesis)return;try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(String(t).replace(/[🎉👍🚀🙏😢🎆🔎💪🤖🧪🧭]/g,''));var v=pickVoice();if(v){u.voice=v;u.lang=v.lang}else{u.lang='id-ID'}u.rate=1;u.pitch=1.03;speechSynthesis.speak(u)}catch(e){}}
function speak(t){if(mMuted||!t||ctx==='sit'||ctx==='uat')return;try{var au=window.MASCOT_AU&&window.MASCOT_AU[t];if(au){if(!mAudio)mAudio=new Audio();try{mAudio.pause()}catch(e){}try{if(window.speechSynthesis)speechSynthesis.cancel()}catch(e){}mAudio.src=au;mAudio.play().catch(function(){ttsSpeak(t)});return}ttsSpeak(t)}catch(e){ttsSpeak(t)}}
function build(){
 if(document.getElementById('msc'))return;
 var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 w=document.createElement('div');w.id='msc';w.className='off';
 w.innerHTML='<div class="mbub"></div><div class="mbox" title="Maskot panduan">'+robot()+'<div class="mflame"></div></div>';
 document.body.appendChild(w);
 SV=w.querySelector('.nr_'+P);bub=w.querySelector('.mbub');box=w.querySelector('.mbox');flame=w.querySelector('.mflame');
 var mb=document.createElement('button');mb.className='mmute';mb.title='Suara maskot on/off';mb.textContent=mMuted?'🔇':'🔊';w.appendChild(mb);
 mb.onclick=function(e){e.stopPropagation();mMuted=!mMuted;mb.textContent=mMuted?'🔇':'🔊';try{localStorage.setItem('msc_mute',mMuted?'1':'0')}catch(x){}if(mMuted&&window.speechSynthesis){try{speechSynthesis.cancel()}catch(y){}}else{speak('Suara maskot aktif')}};
 box.addEventListener('click',function(){ if(Math.random()<.5)G.wave(); else G.cheer(); say(R(SAY.tap)); });
}
function q(s){return SV.querySelector(s)}
function setEyes(s){q('.neyes').innerHTML=eyes(s)}
function setMouth(m){ // 'smile' | 'frown' | 'neutral'
 q('.nsmile').style.display=m==='smile'?'':'none';
 q('.nfrown').style.display=m==='frown'?'':'none';
 q('.nmouth').style.display=(m==='smile'||m==='frown')?'none':'';
}
function A(sel,kf,o){var el=q(sel);if(!el)return null;try{return el.animate(kf,Object.assign({duration:1000,easing:'ease-in-out',fill:'none'},o))}catch(e){return null}}
function fxSvg(html,ms){var g=q('.nfx');var e=document.createElementNS('http://www.w3.org/2000/svg','g');e.innerHTML=html;g.appendChild(e);setTimeout(function(){e.remove()},ms||1600)}
function reset(){setEyes('open');setMouth('neutral')}

var SAY={
 tap:['Halo! Butuh bantuan?','Semangat ya testing-nya!','Saya temani cek list-nya.'],
 pass:['Mantap! TC ini Pass 🎉','Lolos! Kerja bagus 👍','Hijau! Aman ini.','Pass! Lanjut yang berikutnya.','Keren! Satu lagi lolos.','Sip, ini aman di-deliver.','Lanjut, performanya bagus!','Lolos tanpa drama 👏','Oke, kualitasnya mantap.','Hijau lagi — makin dekat selesai!','Pass! Kerja keras tim terbayar.','Bersih, tidak ada temuan 🙌'],
 fail:['Maaf, yang ini masih Fail 🙏','Hmm, TC ini belum lolos.','Belum berhasil, tim kita perbaiki ya.','Yah, Fail. Jangan menyerah!','Catat ya, ini perlu diperbaiki.','Jangan patah semangat, kita fix bareng.','Ada yang perlu dibenahi di sini.','Fail dulu, nanti retest pasti hijau.','Belum lolos, tapi tim pasti bisa.','Tenang, ini bagian dari proses.','Kita temukan bug — itu bagus untuk diperbaiki!','Sabar, perbaiki lalu uji ulang ya.'],
 hold:['TC ini Hold / Blocked dulu ya.','Ditahan dulu, menunggu perbaikan.','Masih diblokir, sabar ya.','Menunggu dependensi lain selesai.','Belum bisa lanjut, ada yang menghalangi.'],
 partial:['Bukti masih sebagian, perlu uji lanjutan.','Separuh jalan — lanjutkan ya.','Hampir, tinggal lengkapi buktinya.','Baru sebagian terbukti, mari lengkapi.','Lumayan, sedikit lagi tuntas.'],
 notrun:['Belum dijalankan — ayo kita coba!','Ini masih antre untuk diuji.','Belum diuji, giliranmu nih!','Masih kosong, yuk mulai uji.','Siap diuji kapan saja.','Ayo mulai, jangan ditunda ya.'],
 passList:['Semua Pass! Luar biasa! 🎆','Daftar hijau — kerja tim hebat! 🎇','Bersih! Tidak ada yang merah 🎉','Semua hijau, mantap betul! ✨','Hebat, satu modul full Pass!','Sempurna! Lanjutkan ritmenya 🚀'],
 failList:['Masih ada yang Fail… huhu 😢','Beberapa belum lolos, kita benahi ya.','Ada yang merah, yuk tuntaskan.','Masih ada PR, semangat benahi ya.','Jangan menyerah, perbaiki satu-satu.','Tim kita pasti bisa membereskan ini 💪'],
 help:['Ada kendala? Ketik saja, saya bantu cari.','Tenang, kita cari solusinya bersama 💪','Butuh bantuan? Rekomendasi Berca siap membantu.'],
 find:['Cari menu atau flow? Ketik kata kuncinya ya.','Saya bantu temukan yang Anda cari 🔎','Ketik apa saja, nanti saya arahkan.']
};
function say(txt,ms){
 if(!txt)return;speak(txt);bub.textContent=txt;bub.classList.add('on');clearTimeout(bubT);
 bubT=setTimeout(function(){bub.classList.remove('on')},ms||Math.max(2600,txt.length*70));
}

var G={
 wave:function(){setEyes('happy');setMouth('smile');A('.narmR',[{transform:'rotate(0)'},{transform:'rotate(-150deg)'},{transform:'rotate(-120deg)'},{transform:'rotate(-150deg)'},{transform:'rotate(0)'}],{duration:1300});setTimeout(reset,1500)},
 cheer:function(){setEyes('happy');setMouth('smile');A('.narmL',[{transform:'rotate(0)'},{transform:'rotate(150deg)'},{transform:'rotate(150deg)'},{transform:'rotate(0)'}],{duration:1200});A('.narmR',[{transform:'rotate(0)'},{transform:'rotate(-150deg)'},{transform:'rotate(-150deg)'},{transform:'rotate(0)'}],{duration:1200});A('.nfig',[{transform:'translateY(0)'},{transform:'translateY(-8px)'},{transform:'translateY(0)'},{transform:'translateY(-5px)'},{transform:'translateY(0)'}],{duration:1200});setTimeout(reset,1400)},
 thumbs:function(){setEyes('happy');setMouth('smile');A('.narmR',[{transform:'rotate(0)'},{transform:'rotate(-120deg)'},{transform:'rotate(-120deg)'},{transform:'rotate(0)'}],{duration:1500});A('.nhead',[{transform:'rotate(0)'},{transform:'rotate(-6deg)'},{transform:'rotate(0)'}],{duration:1000});fxSvg('<text x="92" y="60" font-size="18" style="opacity:0"><tspan>👍</tspan><animate attributeName="opacity" values="0;1;1;0" dur="1.5s"/><animateTransform attributeName="transform" type="translate" values="0 6;0 -14" dur="1.5s"/></text>',1600);setTimeout(reset,1700)},
 rocket:function(){setEyes('wide');setMouth('smile');
  flame.style.opacity='1';flame.animate([{opacity:0,height:'10px'},{opacity:1,height:'44px'},{opacity:.9,height:'40px'},{opacity:0,height:'12px'}],{duration:1400,easing:'ease-out'});
  A('.nfig',[{transform:'translateY(0) rotate(0)'},{transform:'translateY(6px) scale(1.02,.96)'},{transform:'translateY(-30px) rotate(-3deg)'},{transform:'translateY(-120px) rotate(2deg)'},{transform:'translateY(-120px)',offset:.8},{transform:'translateY(0)'}],{duration:1500,easing:'cubic-bezier(.3,.9,.3,1)'});
  [0,1,2,3,4].forEach(function(k){fxSvg('<circle cx="'+(52+Math.random()*16)+'" cy="132" r="'+(2+Math.random()*2)+'" fill="#ffce54"><animate attributeName="cy" from="132" to="150" dur="1s"/><animate attributeName="opacity" values="1;0" dur="1s"/></circle>',1100)});
  fxSvg('<text x="74" y="40" font-size="16" style="opacity:0"><tspan>🚀</tspan><animate attributeName="opacity" values="0;1;0" dur="1.4s"/></text>',1500);
  setTimeout(function(){flame.style.opacity='0';reset()},1550)},
 apolog:function(){setEyes('sad');setMouth('frown');
  A('.nfig',[{transform:'rotate(0) translateY(0)'},{transform:'rotate(0) translateY(2px)'},{transform:'perspective(200px) rotateX(24deg) translateY(6px)'},{transform:'perspective(200px) rotateX(24deg) translateY(6px)',offset:.7},{transform:'rotate(0) translateY(0)'}],{duration:1800});
  A('.narmL',[{transform:'rotate(0)'},{transform:'rotate(62deg)'},{transform:'rotate(62deg)'},{transform:'rotate(0)'}],{duration:1800});
  A('.narmR',[{transform:'rotate(0)'},{transform:'rotate(-62deg)'},{transform:'rotate(-62deg)'},{transform:'rotate(0)'}],{duration:1800});
  fxSvg('<text x="46" y="38" font-size="15" style="opacity:0"><tspan>🙏</tspan><animate attributeName="opacity" values="0;1;1;0" dur="1.8s"/></text>',1900);
  setTimeout(reset,1950)},
 cross:function(){setEyes('angry');setMouth('frown');
  A('.narmL',[{transform:'rotate(0)'},{transform:'rotate(86deg)'},{transform:'rotate(86deg)'},{transform:'rotate(0)'}],{duration:1700});
  A('.narmR',[{transform:'rotate(0)'},{transform:'rotate(-86deg)'},{transform:'rotate(-86deg)'},{transform:'rotate(0)'}],{duration:1700});
  A('.nhead',[{transform:'rotate(0)'},{transform:'rotate(5deg)'},{transform:'rotate(-5deg)'},{transform:'rotate(0)'}],{duration:1100});
  setTimeout(reset,1800)},
 cry:function(){setEyes('sad');setMouth('frown');
  A('.nhead',[{transform:'rotate(0)'},{transform:'rotate(-3deg) translateY(1px)'},{transform:'rotate(3deg) translateY(1px)'},{transform:'rotate(0)'}],{duration:1400,iterations:2});
  A('.nfig',[{transform:'translateY(0)'},{transform:'translateY(2px)'},{transform:'translateY(0)'}],{duration:700,iterations:3});
  [0,1,2].forEach(function(k){setTimeout(function(){
    fxSvg('<ellipse cx="47" cy="58" rx="2.4" ry="3.4" fill="#7fe3ff"><animate attributeName="cy" from="58" to="86" dur="900ms"/><animate attributeName="opacity" values="1;1;0" dur="900ms"/></ellipse>'+
          '<ellipse cx="73" cy="58" rx="2.4" ry="3.4" fill="#7fe3ff"><animate attributeName="cy" from="58" to="86" dur="900ms"/><animate attributeName="opacity" values="1;1;0" dur="900ms"/></ellipse>',1000);
  },k*520)});
  setTimeout(reset,2300)},
 think:function(){setEyes('open');A('.nhead',[{transform:'rotate(0)'},{transform:'rotate(8deg)'},{transform:'rotate(8deg)'},{transform:'rotate(0)'}],{duration:1400});A('.narmR',[{transform:'rotate(0)'},{transform:'rotate(-120deg)'},{transform:'rotate(-120deg)'},{transform:'rotate(0)'}],{duration:1400});fxSvg('<text x="94" y="30" font-size="13" fill="#64748b" style="opacity:0"><tspan>?</tspan><animate attributeName="opacity" values="0;1;0" dur="1.4s"/></text>',1500);setTimeout(reset,1500)}
};

function fireworks(){
 var cv=document.getElementById('mscfw');
 if(!cv){cv=document.createElement('canvas');cv.id='mscfw';document.body.appendChild(cv)}
 var dpr=Math.min(window.devicePixelRatio||1,2);
 cv.width=innerWidth*dpr;cv.height=innerHeight*dpr;cv.style.width=innerWidth+'px';cv.style.height=innerHeight+'px';
 var c=cv.getContext('2d');c.scale(dpr,dpr);
 var W=innerWidth,H=innerHeight,parts=[],cols=['#ffd54a','#ff5e8a','#6ad1ff','#8affb0','#c79bff','#ff9f40'],t0=performance.now(),dur=1700;
 function burst(x,y){var col=R(cols),n=26+Math.floor(Math.random()*16);for(var i=0;i<n;i++){var a=Math.PI*2*i/n,sp=1.8+Math.random()*2.6;parts.push({x:x,y:y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,c:col,life:1})}}
 [[W*0.5,H*0.32],[W*0.28,H*0.42],[W*0.72,H*0.4]].forEach(function(p,i){setTimeout(function(){burst(p[0],p[1])},i*230)});
 setTimeout(function(){burst(W*0.4,H*0.3);burst(W*0.62,H*0.5)},800);
 function fr(t){var e=t-t0;c.clearRect(0,0,W,H);
  parts.forEach(function(p){p.vy+=0.045;p.x+=p.vx;p.y+=p.vy;p.vx*=0.985;p.life-=0.016;
   if(p.life>0){c.globalAlpha=Math.max(p.life,0);c.fillStyle=p.c;c.beginPath();c.arc(p.x,p.y,2.4,0,7);c.fill()}});
  c.globalAlpha=1;
  if(e<dur)requestAnimationFrame(fr);else{c.clearRect(0,0,W,H);setTimeout(function(){if(cv&&cv.parentNode)cv.parentNode.removeChild(cv)},80)}}
 requestAnimationFrame(fr);
}

// ---------- reaksi ----------
function reactStatus(statusText){
 var s=(statusText||'').toLowerCase(),now=performance.now();
 if(now-lastReact<300)return;lastReact=now;
 if(/pass/.test(s)){ (Math.random()<.5?G.rocket:G.thumbs)(); say(R(SAY.pass)); }
 else if(/fail/.test(s)){ (Math.random()<.5?G.apolog:G.cross)(); say(R(SAY.fail)); }
 else if(/hold|block/.test(s)){ G.think(); say(R(SAY.hold)); }
 else if(/sebagian|partial/.test(s)){ G.think(); say(R(SAY.partial)); }
 else { G.think(); say(R(SAY.notrun)); }
}
window.MASCOT={
 react:reactStatus, fireworks:fireworks, say:say, G:G,
 passList:function(){G.cheer();fireworks();say(R(SAY.passList),3000)},
 failList:function(){G.cry();say(R(SAY.failList),3000)},
 progress:function(msg){ (Math.random()<.5?G.apolog:G.cross)(); say(msg||R(['Maaf, guide-nya masih dalam proses 🙏','Guide on progress — sabar ya, sedang disiapkan.','Belum siap, tim sedang menyiapkan guide-nya.']),3200); },
 cheerUp:function(msg){ (Math.random()<.5?G.rocket:G.thumbs)(); if(msg)say(msg); },
 onUatView:function(v){ if(v==='dash'){ setTimeout(function(){G.think();say('Dashboard UAT terisi dari hasil input UAT. Mulai input Pass/Fail di tab UAT list ya.',3400)},150) } }
};

// ---------- visibilitas ----------
function show(c){ctx=c;clearTimeout(hideT);w.classList.remove('off');try{document.body.classList.add('msc-on')}catch(e){}}
function hide(){ctx=null;w.classList.add('off');try{document.body.classList.remove('msc-on')}catch(e){}}
function anyVisible(){
 var sv=document.getElementById('sitov'),uv=document.getElementById('uatov'),fp=document.getElementById('findP'),hp=document.getElementById('helpP');
 if(sv&&getComputedStyle(sv).display!=='none')return 'sit';
 if(uv&&getComputedStyle(uv).display!=='none')return 'uat';
 if(hp&&hp.classList.contains('on'))return 'help';
 if(fp&&fp.classList.contains('on'))return 'find';
 return null;
}
var lastCtx=null;
function sync(){
 var v=anyVisible();
 if(v&&v!==lastCtx){ show(v);
   if(v==='help'){G.wave();say(R(SAY.help),3600)}
   else if(v==='find'){G.wave();say(R(SAY.find),3600)}
   else if(v==='uat'){setTimeout(function(){G.wave();say('Ini daftar UAT. Klik status untuk lihat reaksi saya 🙂',3600)},200)}
   else if(v==='sit'){setTimeout(function(){G.wave();say('Klik status TC (hijau/merah) — saya kasih reaksi! 🙂',3600)},200)}
 } else if(!v&&lastCtx){ hide() }
 lastCtx=v;
}

function bindOverlay(id){
 var el=document.getElementById(id);if(!el||el.__msc)return;el.__msc=1;
 // klik status pill -> reaksi (cegah navigasi baris)
 el.addEventListener('click',function(e){
  var pill=e.target.closest('.pill');
  if(pill){e.stopPropagation();e.preventDefault();reactStatus(pill.textContent);}
 },true);
 // filter Pass/Fail -> kembang api / menangis
 el.addEventListener('change',function(e){
  var inp=e.target;if(!inp||inp.type!=='checkbox')return;var lab=inp.closest('label');if(!lab)return;
  if(!/sl-f|filter/i.test((lab.parentNode&&lab.parentNode.className)||'')&&!lab.closest('.sl-f'))return;
  if(!inp.checked)return;var txt=lab.textContent.toLowerCase();
  if(/fail/.test(txt))window.MASCOT.failList();
  else if(/pass/.test(txt))window.MASCOT.passList();
 },true);
}

function init(){
 build();
 // amati perubahan tampil overlay/panel
 try{
  var mo=new MutationObserver(function(){sync();bindOverlay('sitov');bindOverlay('uatov')});
  mo.observe(document.body,{attributes:true,subtree:true,attributeFilter:['style','class']});
 }catch(e){}
 setInterval(function(){sync();bindOverlay('sitov');bindOverlay('uatov')},700);
 // quip saat mengetik di find/help
 ['findQ','helpQ'].forEach(function(id){var t=0;document.addEventListener('input',function(e){
   if(e.target&&e.target.id===id){var n=performance.now();if(n-t>9000&&Math.random()<.5){t=n;G.think();}}
 },true)});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
