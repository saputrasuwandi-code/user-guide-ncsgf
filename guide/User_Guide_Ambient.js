/* User_Guide_Ambient.js — backsound ambient lembut saat layar idle.
   Disintesis via WebAudio (tanpa file, bebas hak cipta): pad instrumen pelan + kicau burung sesekali.
   Nyala saat idle (tak ada interaksi), meredup/berhenti saat ada aktivitas atau saat narasi berbunyi.
   Volume kecil agar tidak mengganggu. Tombol 🐦/🔇 untuk on/off (localStorage 'amb_off'). */
(function(){
  "use strict";
  try{
    if(window.AMBIENT_READY) return; window.AMBIENT_READY=true;

    var IDLE_MS=20000;      // mulai setelah 20 detik tanpa interaksi
    var FADE_IN=3.0;        // detik
    var FADE_OUT=1.0;       // detik
    var VOL=0.055;          // volume master (kecil)
    var BIRD_VOL=0.05;      // volume kicau

    var AC=null, master=null, padGain=null, running=false, idleTimer=null, birdTimer=null, pollTimer=null;
    var started=false;      // apakah graph pad sudah dibuat
    function off(){ try{return localStorage.getItem('amb_off')==='1';}catch(e){return false;} }

    // ----- Tombol kontrol -----
    var btn=document.createElement('button');
    btn.id='ambBtn';
    btn.title='Backsound suasana (saat layar diam)';
    btn.style.cssText='position:fixed;top:12px;right:12px;z-index:2147482000;width:36px;height:36px;border-radius:50%;'
      +'border:1px solid rgba(255,255,255,.5);background:rgba(15,42,74,.55);color:#fff;font-size:17px;cursor:pointer;'
      +'opacity:.5;transition:opacity .2s;backdrop-filter:blur(3px);line-height:1;padding:0';
    btn.onmouseenter=function(){btn.style.opacity='1';};
    btn.onmouseleave=function(){btn.style.opacity='.5';};
    function paint(){ btn.textContent=off()?'🔇':'🐦'; btn.style.filter=off()?'grayscale(1)':'none'; }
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
    function buildPad(){
      if(started) return; started=true;
      master=AC.createGain(); master.gain.value=0; master.connect(AC.destination);
      // low-pass biar lembut
      var lp=AC.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=900; lp.Q.value=0.4; lp.connect(master);
      padGain=AC.createGain(); padGain.gain.value=0.9; padGain.connect(lp);
      // chord lembut (pentatonik A): A2, E3, A3, C#4 — sine, sedikit detune
      var freqs=[110.0,164.81,220.0,277.18];
      freqs.forEach(function(f,idx){
        var o=AC.createOscillator(); o.type='sine'; o.frequency.value=f; o.detune.value=(idx%2?4:-4);
        var g=AC.createGain(); g.gain.value=idx===0?0.5:(idx===3?0.14:0.26);
        // LFO "bernapas" pelan di tiap suara
        var lfo=AC.createOscillator(); lfo.type='sine'; lfo.frequency.value=0.05+idx*0.017;
        var lg=AC.createGain(); lg.gain.value=g.gain.value*0.4;
        lfo.connect(lg); lg.connect(g.gain);
        o.connect(g); g.connect(padGain);
        try{o.start();lfo.start();}catch(e){}
      });
    }
    // kicau burung: beberapa osilator pendek dengan sapuan frekuensi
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
      buildPad();
      running=true;
      try{
        var now=AC.currentTime;
        master.gain.cancelScheduledValues(now);
        master.gain.setValueAtTime(Math.max(master.gain.value,0.0001),now);
        master.gain.linearRampToValueAtTime(VOL, now+FADE_IN);
      }catch(e){}
      birdTimer=setTimeout(chirp, 2500+Math.random()*3000);
    }
    function stopAmbient(immediate){
      if(!running) return;
      running=false;
      if(birdTimer){ clearTimeout(birdTimer); birdTimer=null; }
      try{
        var now=AC.currentTime;
        master.gain.cancelScheduledValues(now);
        master.gain.setValueAtTime(master.gain.value,now);
        master.gain.linearRampToValueAtTime(0.0001, now+(immediate?0.15:FADE_OUT));
      }catch(e){}
    }

    // ----- Idle & aktivitas -----
    function bump(){
      // ada aktivitas → hentikan ambient & jadwalkan ulang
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
    // saat tab tak terlihat → stop; saat kembali → reset
    document.addEventListener('visibilitychange', function(){
      if(document.hidden) stopAmbient(true); else bump();
    });
    // polling: duck saat narasi berbunyi, resume saat idle lagi
    pollTimer=setInterval(function(){
      if(off()) return;
      if(running && narasiAktif()){ stopAmbient(false); }
    }, 700);

    window.AMBIENT={on:function(){try{localStorage.setItem('amb_off','0')}catch(e){};paint();bump();},
                    offNow:function(){try{localStorage.setItem('amb_off','1')}catch(e){};paint();stopAmbient(true);}};
    // mulai hitung idle
    bump();
  }catch(e){ try{console&&console.warn&&console.warn('Ambient gagal',e);}catch(_){} }
})();
