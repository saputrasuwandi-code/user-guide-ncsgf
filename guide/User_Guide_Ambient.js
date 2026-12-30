/* User_Guide_Ambient.js — backsound music box (kotak musik) lembut & pelan saat layar idle.
   Disintesis via WebAudio (tanpa file, bebas hak cipta): nada music box yang dipetik pelan + kicau burung sesekali.
   Nyala saat idle (tak ada interaksi), meredup/berhenti saat ada aktivitas atau saat narasi berbunyi.
   Volume kecil agar tidak mengganggu. Tombol 🐦/🔇 untuk on/off (localStorage 'amb_off'). */
(function(){
  "use strict";
  try{
    if(window.AMBIENT_READY) return; window.AMBIENT_READY=true;

    var IDLE_MS=20000;      // mulai setelah 20 detik tanpa interaksi
    var FADE_IN=3.0;        // detik
    var FADE_OUT=1.2;       // detik
    var VOL=0.075;          // volume master (kecil)
    var BIRD_VOL=0.05;      // volume kicau

    var AC=null, master=null, running=false, idleTimer=null, birdTimer=null, melTimer=null, pollTimer=null;
    var started=false;      // apakah graph audio sudah dibuat
    var mi=0;               // posisi melodi
    function off(){ try{return localStorage.getItem('amb_off')==='1';}catch(e){return false;} }

    // ----- Tombol kontrol -----
    var btn=document.createElement('button');
    btn.id='ambBtn';
    btn.title='Backsound music box (saat layar diam)';
    btn.style.cssText='position:fixed;top:12px;right:12px;z-index:2147482000;width:36px;height:36px;border-radius:50%;'
      +'border:1px solid rgba(255,255,255,.5);background:rgba(15,42,74,.55);color:#fff;font-size:17px;cursor:pointer;'
      +'opacity:.5;transition:opacity .2s;backdrop-filter:blur(3px);line-height:1;padding:0';
    btn.onmouseenter=function(){btn.style.opacity='1';};
    btn.onmouseleave=function(){btn.style.opacity='.5';};
    function paint(){ btn.textContent=off()?'🔇':'🎵'; btn.style.filter=off()?'grayscale(1)':'none'; }
    btn.onclick=function(){
      try{ localStorage.setItem('amb_off', off()?'0':'1'); }catch(e){}
      paint();
      if(off()){ stopAmbient(true); }       // matikan sekarang
      else { bump(); }                        // reset timer idle
    };
    function addBtn(){ if(!document.getElementById('ambBtn')&&document.body){ document.body.appendChild(btn); paint(); } }
    if(document.body) addBtn(); else document.addEventListener('DOMContentLoaded',addBtn);

    // ----- Deteksi narasi sedang berbunyi (jangan tabrakan) -----
    function narasiAktif(){
      try{ if(window.speechSynthesis && window.speechSynthesis.speaking) return true; }catch(e){}
      try{
        var a=document.getElementsByTagName('audio');
        for(var i=0;i<a.length;i++){ if(!a[i].paused && !a[i].ended && a[i].currentTime>0) return true; }
      }catch(e){}
      return false;
    }

    // ----- Graph audio -----
    function ensureAC(){
      if(AC) return AC;
      try{
        var C=window.AudioContext||window.webkitAudioContext; if(!C) return null;
        AC=new C();
      }catch(e){ return null; }
      return AC;
    }
    function buildGraph(){
      if(started) return; started=true;
      master=AC.createGain(); master.gain.value=0;
      // low-pass lembut agar nada music box tidak terlalu tajam
      var lp=AC.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=4200; lp.Q.value=0.3;
      lp.connect(master); master.connect(AC.destination);
      master._in=lp;
    }

    // ----- Nada music box (bell/plucked, cepat meluruh dengan ekor lembut) -----
    // tangga nada pentatonik A mayor lintas dua oktaf
    var SCALE=[220.00,277.18,329.63,369.99,440.00,554.37,659.25,739.99,880.00];
    // pola melodi pelan & menenangkan (-1 = jeda/istirahat)
    var MELPAT=[4,2,0,2, 4,6,4,2, 3,2,0,-1, 4,5,6,5, 4,2,0,-1, 2,4,2,0, -1,4,6,8, 6,4,2,-1];
    function mbNote(freq,t0){
      if(!AC||!running) return;
      try{
        var g=AC.createGain();
        g.gain.setValueAtTime(0.0001,t0);
        g.gain.exponentialRampToValueAtTime(0.85,t0+0.006);           // petik cepat
        g.gain.exponentialRampToValueAtTime(0.0002,t0+1.7+Math.random()*0.7); // ekor meluruh
        g.connect(master._in||master);
        // partial sedikit inharmonik khas music box
        var parts=[[1,1.0,'triangle'],[2,0.5,'sine'],[3.01,0.26,'sine'],[4.2,0.14,'sine'],[5.4,0.07,'sine']];
        parts.forEach(function(p){
          var o=AC.createOscillator(); o.type=p[2]; o.frequency.value=freq*p[0];
          var pg=AC.createGain(); pg.gain.value=p[1];
          o.connect(pg); pg.connect(g);
          o.start(t0); o.stop(t0+2.8);
        });
      }catch(e){}
    }
    function melody(){
      if(!AC||!running) return;
      try{
        var t=AC.currentTime+0.06;
        var idx=MELPAT[mi%MELPAT.length]; mi++;
        if(idx>=0){
          mbNote(SCALE[idx%SCALE.length],t);
          // sesekali tambah nada harmoni satu oktaf/ters di atas, pelan
          if(Math.random()<0.22){ var h=SCALE[(idx+2)%SCALE.length]; mbNote(h,t+0.015); }
        }
      }catch(e){}
      // pelan: nada berikutnya 1,2–2,1 detik; sesekali jeda lebih panjang
      var gap=1200+Math.random()*900; if(Math.random()<0.18) gap+=1000;
      melTimer=setTimeout(melody, gap);
    }

    // ----- Kicau burung (dipertahankan) -----
    function chirp(){
      if(!AC||!running) return;
      try{
        var t=AC.currentTime;
        var n=1+Math.floor(Math.random()*3);        // 1–3 kicau beruntun
        for(var k=0;k<n;k++){
          var t0=t+k*(0.12+Math.random()*0.12);
          var o=AC.createOscillator(); o.type='sine';
          var bp=AC.createBiquadFilter(); bp.type='bandpass'; bp.frequency.value=3000; bp.Q.value=6;
          var g=AC.createGain();
          var base=2200+Math.random()*1400;
          o.frequency.setValueAtTime(base,t0);
          o.frequency.linearRampToValueAtTime(base+500+Math.random()*700,t0+0.05);
          o.frequency.linearRampToValueAtTime(base-200,t0+0.14);
          g.gain.setValueAtTime(0.0001,t0);
          g.gain.exponentialRampToValueAtTime(BIRD_VOL,t0+0.02);
          g.gain.exponentialRampToValueAtTime(0.0001,t0+0.16);
          o.connect(bp); bp.connect(g); g.connect(master);
          o.start(t0); o.stop(t0+0.2);
        }
      }catch(e){}
      // jadwal kicau berikutnya (acak 5–12 detik)
      birdTimer=setTimeout(chirp, 5000+Math.random()*7000);
    }

    function startAmbient(){
      if(running||off()) return;
      var ac=ensureAC(); if(!ac) return;
      if(ac.state==='suspended'){ try{ac.resume();}catch(e){} }
      buildGraph();
      running=true;
      try{
        var now=AC.currentTime;
        master.gain.cancelScheduledValues(now);
        master.gain.setValueAtTime(Math.max(master.gain.value,0.0001),now);
        master.gain.linearRampToValueAtTime(VOL, now+FADE_IN);
      }catch(e){}
      melTimer=setTimeout(melody, 400);
      birdTimer=setTimeout(chirp, 2500+Math.random()*3000);
    }
    function stopAmbient(immediate){
      if(!running) return;
      running=false;
      if(birdTimer){ clearTimeout(birdTimer); birdTimer=null; }
      if(melTimer){ clearTimeout(melTimer); melTimer=null; }
      try{
        var now=AC.currentTime;
        master.gain.cancelScheduledValues(now);
        master.gain.setValueAtTime(master.gain.value,now);
        master.gain.linearRampToValueAtTime(0.0001, now+(immediate?0.15:FADE_OUT));
      }catch(e){}
    }

    // ----- Idle & aktivitas -----
    function bump(){
      if(running) stopAmbient(false);
      if(idleTimer) clearTimeout(idleTimer);
      if(off()) return;
      idleTimer=setTimeout(function(){
        if(!off() && !narasiAktif()) startAmbient();
      }, IDLE_MS);
    }
    ['mousemove','mousedown','keydown','wheel','touchstart','click','scroll'].forEach(function(ev){
      window.addEventListener(ev, bump, {passive:true, capture:true});
    });
    document.addEventListener('visibilitychange', function(){
      if(document.hidden) stopAmbient(true); else bump();
    });
    pollTimer=setInterval(function(){
      if(off()) return;
      if(running && narasiAktif()){ stopAmbient(false); }
    }, 700);

    window.AMBIENT={on:function(){try{localStorage.setItem('amb_off','0')}catch(e){};paint();bump();},
                    offNow:function(){try{localStorage.setItem('amb_off','1')}catch(e){};paint();stopAmbient(true);}};
    bump();
  }catch(e){ try{console&&console.warn&&console.warn('Ambient gagal',e);}catch(_){} }
})();
