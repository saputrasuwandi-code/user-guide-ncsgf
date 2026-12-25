/* User_Guide_Assistant.js — Asisten Pencarian Pintar "Rekomendasi Berca".
   Dipasang di menu Help. Menjawab pertanyaan pengguna dari basis pengetahuan yang sudah
   disaring aman untuk publik (tanpa kredensial, infrastruktur, atau data internal sensitif),
   lalu memberi rekomendasi langkah/menu yang relevan.
   (c) 2026 Berca x PT Jamkrida Jakarta (Perseroda). FP:cb18ec00b8610684fa451ae676b0d76c */
(function(){
if(window.ASSIST_ON)return;window.ASSIST_ON=true;

/* ---------- Basis pengetahuan (AMAN UNTUK PUBLIK) ----------
   Hanya informasi yang memang ditujukan untuk pengguna akhir panduan.
   Tidak memuat: kata sandi, token, alamat server/infrastruktur, kredensial, atau data uji sensitif. */
var KB=[
 {k:['login','masuk','akses','email','kata sandi','password','tidak bisa masuk'],
  t:'Masuk ke panduan',
  a:'Masuk memakai email tim Anda (format nama@berca.co.id) dan kata sandi akses yang dibagikan admin materi. Setelah masuk, centang/ Setujui Syarat Penggunaan lalu klik "Buka Panduan". Jika email belum terdaftar atau kata sandi salah, hubungi admin materi — demi keamanan, kata sandi tidak pernah ditampilkan.',
  rec:[{l:'Lapor kendala login',find:'login'}]},
 {k:['lupa password','lupa kata sandi','reset'],
  t:'Lupa kata sandi',
  a:'Kata sandi akses panduan dikelola oleh admin materi (bukan reset sendiri). Hubungi admin materi untuk mendapatkannya kembali. Kata sandi login aplikasi Mitra Portal / Core berbeda dan diatur oleh admin aplikasi masing-masing.'},
 {k:['role','peran','siapa','aktor','pengguna','hak akses'],
  t:'Peran / role dalam proses',
  a:'Proses penjaminan melibatkan beberapa peran: Mitra (lewat Mitra Portal / MP) mengajukan, Core Penjaminan (Maker, Checker, Approval) memproses dan menyetujui, serta FMS (Keuangan) untuk pembayaran/akuntansi. Di panduan, gunakan filter role dan kartu "Login sebagai …" untuk melihat langkah per peran.',
  rec:[{l:'Cari menu per role',find:'role'}]},
 {k:['surety bond','sb','penjaminan','sertifikat bond','pengajuan'],
  t:'Alur Surety Bond',
  a:'Surety Bond: mitra mengajukan dari MP, Core memverifikasi (Maker → Checker → Approval), menerbitkan sertifikat, lalu invoice/IJP dan pencatatan di FMS. Buka flow "Surety Bond" di panduan untuk langkah lengkap end-to-end.',
  rec:[{l:'Buka panduan Surety Bond',find:'surety bond'}]},
 {k:['custom bond','cb','kontra bank garansi','kbg'],
  t:'Alur Custom Bond',
  a:'Custom Bond (CB) alurnya serupa Surety Bond namun untuk produk kontra bank garansi. Tersedia versi Konvensional dan Syariah. Buka flow "Custom Bond" di panduan.',
  rec:[{l:'Buka panduan Custom Bond',find:'custom bond'}]},
 {k:['syariah','sb syariah','cb syariah','kafalah'],
  t:'Produk Syariah',
  a:'Produk Syariah (Surety/Custom Bond Syariah) memiliki flow tersendiri dengan istilah dan akad syariah. Pilih grup "Syariah" pada menu, lalu pilih flow yang diinginkan.',
  rec:[{l:'Cari flow syariah',find:'syariah'}]},
 {k:['klaim','claim','pengajuan klaim','bayar klaim'],
  t:'Alur Klaim',
  a:'Klaim diajukan atas penjaminan yang sudah terbit. Core memverifikasi dokumen dan kelayakan, menyetujui, lalu pembayaran klaim dicatat di FMS. Buka flow "Klaim" untuk detail tiap langkah.',
  rec:[{l:'Buka panduan Klaim',find:'klaim'}]},
 {k:['subrogasi','recovery','tagih balik','outstanding subrogasi'],
  t:'Alur Subrogasi',
  a:'Subrogasi adalah penagihan kembali setelah klaim dibayar. Dashboard subrogasi menampilkan outstanding dan aging sesuai data. Buka flow "Klaim & Subrogasi" di panduan.',
  rec:[{l:'Buka panduan Subrogasi',find:'subrogasi'}]},
 {k:['non penjaminan','aset','asset','fixed asset','depresiasi','akuntansi'],
  t:'Non Penjaminan / Aset (FMS)',
  a:'Modul Non Penjaminan mencakup pencatatan aset tetap (fixed asset), depresiasi, dan akuntansi di FMS. Buka flow "Non Penjaminan" / "Fixed Asset" di panduan.',
  rec:[{l:'Buka panduan Non Penjaminan',find:'non penjaminan'}]},
 {k:['master','master produk','menu master','data master','parameter'],
  t:'Menu Master',
  a:'Menu Master berisi data acuan seperti master produk, mitra, dan parameter. Di panduan, Menu Master ada di paling kiri daftar flow dengan sub-pilihan MP / Core / FMS.',
  rec:[{l:'Cari menu master',find:'master'}]},
 {k:['putar','play','jalankan','mulai','narasi','suara'],
  t:'Cara memakai panduan interaktif',
  a:'Klik "▶ Mulai panduan" lalu "Putar" untuk narasi otomatis. Anda bisa Next/Prev, atur kecepatan 1×/2×/3×, memfilter per role, dan mengaktifkan "Sertakan negative test". Narator muncul di pojok dan menjelaskan tiap langkah.',
  rec:[]},
 {k:['suara tidak keluar','tidak ada suara','audio','bisu','narasi tidak bunyi'],
  t:'Suara narasi tidak keluar',
  a:'Pastikan opsi "Suara narasi" tercentang dan volume perangkat menyala. Suara bahasa Indonesia paling stabil di browser Microsoft Edge atau Google Chrome versi terbaru. Bila tetap senyap, coba muat ulang halaman.',
  rec:[]},
 {k:['negative','negatif','skenario gagal','validasi','error'],
  t:'Negative test',
  a:'Centang "Sertakan negative test" untuk melihat skenario validasi yang muncul di layar (mis. data belum lengkap ditolak). Kasus negative disisipkan setelah layar terkait dengan badge merah.',
  rec:[{l:'Cari negative test',find:'negative'}]},
 {k:['find','cari','pencarian','temukan menu','temukan flow'],
  t:'Fitur Find',
  a:'Gunakan tombol "🔎 Find" untuk mencari menu, proses, atau flow dengan kata kunci (mis. "master produk", "invoice", "role"). Hasil mengarahkan Anda langsung ke layar yang sesuai.',
  rec:[{l:'Buka Find',find:''}]},
 {k:['help','bantuan','kendala','masalah'],
  t:'Fitur Help',
  a:'Tombol "❓ Help" berisi daftar kendala yang sering dialami pengguna beserta solusinya, dikelompokkan per aplikasi (Core / MP / FMS). Asisten ini juga membaca katalog Help untuk menjawab pertanyaan Anda.',
  rec:[]},
 {k:['sit list','sit','test case','bukti','status pengujian'],
  t:'SIT list & Dashboard SIT',
  a:'SIT list menampilkan test case SIT beserta status (Pass/Fail/Hold/Sebagian/Belum) dan tautan ke langkah panduan. Dashboard SIT (tab di dalam SIT list) meringkas progres dan status defect. Klik status TC untuk melihat reaksi maskot.',
  rec:[]},
 {k:['uat list','uat','user acceptance','uji penerimaan'],
  t:'UAT list & Dashboard UAT',
  a:'UAT list menampilkan test case UAT dan kaitannya ke langkah panduan. Dashboard UAT (tab di dalam UAT list) akan terisi setelah UAT dijalankan — saat ini masih kosong karena UAT belum berjalan.',
  rec:[]},
 {k:['lapor','finding','temuan','bug','screenshot','issue'],
  t:'Melaporkan finding',
  a:'Dari portal, klik "Lapor / Lihat Finding". Isi halaman yang bermasalah, keterangan issue, dan lampirkan minimal 1 screenshot (bisa tempel Ctrl+V). Laporan tersimpan dan statusnya bisa Anda pantau di bagian "Finding Saya & Status".',
  rec:[]},
 {k:['invoice','ijp','tagihan','pembayaran','bayar'],
  t:'Invoice / IJP / Pembayaran',
  a:'Setelah penjaminan disetujui, sistem membentuk invoice/IJP; pembayaran dan pencatatan dilakukan di FMS. Status pembayaran memengaruhi aktifnya penjaminan. Lihat langkahnya di flow terkait (Surety/Custom Bond).',
  rec:[{l:'Cari invoice',find:'invoice'}]},
 {k:['maker','checker','approval','approve','verifikasi','otorisasi'],
  t:'Maker–Checker–Approval',
  a:'Transaksi di Core melalui alur Maker (membuat) → Checker (memeriksa) → Approval (menyetujui). Data yang belum disetujui checker tidak dipakai transaksi. Panduan menunjukkan tiap peran ini per langkah.',
  rec:[]}
];

var POP=['Alur Surety Bond','Cara melapor finding','Suara narasi tidak keluar','Apa itu SIT list','Alur Klaim'];

/* ---------- indeks Help pack bila tersedia (sudah aman untuk pengguna) ---------- */
function indexHelp(){
 try{
  if(!window.HELP_PACK||!HELP_PACK.items||indexHelp.done)return;indexHelp.done=true;
  HELP_PACK.items.forEach(function(it){
   var words=((it.q||'')+' '+(it.a||'')).toLowerCase().replace(/[^a-z0-9\s]/g,' ').split(/\s+/).filter(function(x){return x.length>3});
   KB.push({k:words.slice(0,12),t:it.q||'Bantuan',a:(it.a||'')+(it.steps&&it.steps.length?(' Langkah: '+it.steps.join('; ')):''),rec:[],_help:1});
  });
 }catch(e){}
}
function ensureHelp(){ try{ if(window.HELP_PACK){indexHelp();return} if(typeof loadHelp==='function')loadHelp(function(){indexHelp()}); }catch(e){} }

/* ---------- mesin pencocokan sederhana ---------- */
var STOP={'yang':1,'dan':1,'di':1,'ke':1,'dari':1,'untuk':1,'apa':1,'itu':1,'adalah':1,'cara':1,'bagaimana':1,'saya':1,'tidak':1,'bisa':1,'ada':1,'the':1,'a':1};
function toks(s){return (s||'').toLowerCase().replace(/[^a-z0-9\s]/g,' ').split(/\s+/).filter(function(x){return x.length>2&&!STOP[x]})}
function score(q,e){
 var qt=toks(q),hay=(e.t+' '+e.k.join(' ')+' '+e.a).toLowerCase(),sc=0;
 qt.forEach(function(w){
  if(e.k.some(function(kw){return kw.indexOf(w)>=0||w.indexOf(kw)>=0}))sc+=3;
  else if(e.t.toLowerCase().indexOf(w)>=0)sc+=2.2;
  else if(hay.indexOf(w)>=0)sc+=1;
 });
 if(e._help)sc*=0.9;
 return sc;
}
function search(q){
 ensureHelp();
 var res=KB.map(function(e){return {e:e,s:score(q,e)}}).filter(function(x){return x.s>0}).sort(function(a,b){return b.s-a.s});
 return res.slice(0,3);
}

/* ---------- UI ---------- */
var css=
'#asstBtn{border:1px solid rgba(255,255,255,.55)!important;background:rgba(255,255,255,.14)!important;color:#fff!important;font:700 12.5px inherit;border-radius:14px;padding:5px 11px;cursor:pointer;margin-right:6px}'+
'#asstBtn:hover{background:rgba(255,255,255,.26)!important}'+
'#asstov{position:fixed;inset:0;z-index:95;background:rgba(6,20,36,.55);display:none;align-items:flex-end;justify-content:center;padding:0}'+
'#asstov.on{display:flex}'+
'#asstC{width:min(560px,100%);max-height:86vh;background:#f3f7fc;border-radius:18px 18px 0 0;display:flex;flex-direction:column;box-shadow:0 -14px 50px rgba(0,0,0,.4);overflow:hidden}'+
'@media(min-width:620px){#asstov{align-items:center}#asstC{border-radius:18px}}'+
'#asstC .ah{display:flex;align-items:center;gap:10px;background:linear-gradient(135deg,#123a63,#1d6fb8);color:#fff;padding:13px 16px}'+
'#asstC .ah .ava{width:30px;height:30px;border-radius:50%;background:#fff;display:grid;place-items:center;font-size:17px}'+
'#asstC .ah b{font-size:15px;display:block}#asstC .ah small{font-size:11px;opacity:.85}'+
'#asstC .ah button{margin-left:auto;background:transparent;border:0;color:#fff;font-size:20px;cursor:pointer}'+
'#asstM{flex:1;overflow:auto;padding:14px;display:flex;flex-direction:column;gap:10px}'+
'.am{max-width:86%;padding:10px 13px;border-radius:14px;font-size:13.5px;line-height:1.5;white-space:pre-wrap}'+
'.am.u{align-self:flex-end;background:#1d6fb8;color:#fff;border-bottom-right-radius:4px}'+
'.am.b{align-self:flex-start;background:#fff;color:#102a44;border:1px solid #e1e8f1;border-bottom-left-radius:4px}'+
'.am.b .tt{font-weight:800;color:#123a63;display:block;margin-bottom:3px}'+
'.arec{display:flex;flex-wrap:wrap;gap:7px;margin-top:8px}'+
'.arec button{border:1px solid #1d6fb8;background:#eaf3fc;color:#1d6fb8;border-radius:16px;padding:5px 11px;font:700 12px inherit;cursor:pointer}'+
'.arec button:hover{background:#1d6fb8;color:#fff}'+
'.achips{display:flex;flex-wrap:wrap;gap:7px;margin-top:4px}'+
'.achips button{border:1px solid #cbd7e6;background:#fff;color:#334155;border-radius:16px;padding:5px 11px;font:600 12px inherit;cursor:pointer}'+
'.achips button:hover{border-color:#1d6fb8;color:#1d6fb8}'+
'#asstF{display:flex;gap:8px;padding:10px 12px;background:#fff;border-top:1px solid #e1e8f1}'+
'#asstQ{flex:1;border:1.5px solid #cdd9e6;border-radius:12px;padding:10px 13px;font:14px inherit;outline:none}'+
'#asstQ:focus{border-color:#1d6fb8}'+
'#asstS{border:0;background:#123a63;color:#fff;border-radius:12px;padding:0 16px;font:700 14px inherit;cursor:pointer}';

var ov,msgs,inp;
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function addU(t){var d=document.createElement('div');d.className='am u';d.textContent=t;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight}
function addB(html){var d=document.createElement('div');d.className='am b';d.innerHTML=html;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;return d}
function runFind(term){
 try{closeAsst();
  var fp=document.getElementById('findP'),hp=document.getElementById('helpP'),fq=document.getElementById('findQ');
  if(hp)hp.classList.remove('on');
  if(fp)fp.classList.add('on');
  if(fq){fq.value=term||'';fq.dispatchEvent(new Event('input',{bubbles:true}));fq.focus()}
 }catch(e){}
}
function recBtns(rec){
 if(!rec||!rec.length)return '';
 return '<div class="arec">'+rec.map(function(r,i){return '<button data-ri="'+i+'">👉 '+esc(r.l)+'</button>'}).join('')+'</div>';
}
function answer(q){
 var hits=search(q);
 if(!hits.length){
  var d=addB('<span class="tt">🤖 Rekomendasi Berca</span>Maaf, saya belum menemukan jawaban yang pas. Coba kata kunci lain, atau gunakan fitur <b>🔎 Find</b> untuk mencari menu/flow. Topik populer:'+
    '<div class="achips">'+POP.map(function(p){return '<button data-pop="'+esc(p)+'">'+esc(p)+'</button>'}).join('')+'</div>');
  wirePop(d);return;
 }
 var top=hits[0].e;
 var d=addB('<span class="tt">🤖 '+esc(top.t)+'</span>'+esc(top.a)+recBtns(top.rec)+
  (hits.length>1?'<div class="achips"><span style="font-size:11.5px;color:#64748b;align-self:center">Terkait:</span>'+hits.slice(1).map(function(h,i){return '<button data-rel="'+esc(h.e.t)+'">'+esc(h.e.t)+'</button>'}).join('')+'</div>':''));
 // wire recommendation chips
 d.querySelectorAll('.arec button').forEach(function(b){b.onclick=function(){var r=top.rec[+b.dataset.ri];if(r&&typeof r.find!=='undefined')runFind(r.find)}});
 d.querySelectorAll('.achips button[data-rel]').forEach(function(b){b.onclick=function(){addU(b.dataset.rel);setTimeout(function(){answer(b.dataset.rel)},120)}});
}
function wirePop(d){d.querySelectorAll('button[data-pop]').forEach(function(b){b.onclick=function(){addU(b.dataset.pop);setTimeout(function(){answer(b.dataset.pop)},120)}})}
function submit(){var q=(inp.value||'').trim();if(!q)return;addU(q);inp.value='';setTimeout(function(){answer(q)},140)}

function buildOv(){
 if(document.getElementById('asstov'))return;
 var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 ov=document.createElement('div');ov.id='asstov';
 ov.innerHTML='<div id="asstC"><div class="ah"><div class="ava">🤖</div><div><b>Asisten Pencarian Pintar</b><small>Rekomendasi Berca · basis pengetahuan panduan</small></div><button id="asstX">&times;</button></div>'+
  '<div id="asstM"></div>'+
  '<div id="asstF"><input id="asstQ" placeholder="Tanya apa saja… (mis. alur klaim, cara lapor finding)"/><button id="asstS">Kirim</button></div></div>';
 document.body.appendChild(ov);
 msgs=document.getElementById('asstM');inp=document.getElementById('asstQ');
 document.getElementById('asstX').onclick=closeAsst;
 document.getElementById('asstS').onclick=submit;
 inp.addEventListener('keydown',function(e){if(e.key==='Enter')submit()});
 ov.addEventListener('click',function(e){if(e.target===ov)closeAsst()});
}
function openAsst(){
 buildOv();ensureHelp();ov.classList.add('on');
 if(!msgs.childElementCount){
  var d=addB('<span class="tt">🤖 Halo, saya Asisten Rekomendasi Berca</span>Tanyakan apa saja soal panduan dan proses NCSGF — mis. alur Surety Bond, cara melapor finding, atau kenapa suara narasi tidak keluar. Topik populer:'+
   '<div class="achips">'+POP.map(function(p){return '<button data-pop="'+esc(p)+'">'+esc(p)+'</button>'}).join('')+'</div>');
  wirePop(d);
 }
 setTimeout(function(){inp.focus()},80);
}
function closeAsst(){if(ov)ov.classList.remove('on')}
window.ASSISTANT={open:openAsst,close:closeAsst};

/* ---------- pasang tombol di menu Help ---------- */
function injectBtn(){
 var hd=document.querySelector('#helpP .hd');
 if(!hd||hd.querySelector('#asstBtn'))return;
 var b=document.createElement('button');b.id='asstBtn';b.type='button';b.innerHTML='🤖 Asisten';b.title='Asisten Pencarian Pintar — Rekomendasi Berca';
 b.onclick=openAsst;
 var x=hd.querySelector('button[data-x]');
 if(x)hd.insertBefore(b,x);else hd.appendChild(b);
}
function init(){
 injectBtn();
 setInterval(injectBtn,900);
 try{var mo=new MutationObserver(injectBtn);mo.observe(document.body,{childList:true,subtree:true})}catch(e){}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
