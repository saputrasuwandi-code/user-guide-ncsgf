/* ===== User_Guide_Interaksi.js =====
   1) Guide tidak berputar sebelum Mulai diklik
   2) Klik kotak/isian → jeda + pop up pilihan isian + tips maskot
   3) Putar → lanjut dari langkah yang terhenti
   4) Info jenjang approval (spanduk pesawat)
   5) Find/Help/List → guide dijeda
   6) Langit pagi/siang/senja/malam
   7) Tahun baru, Imlek, malam tahun baru
   + kotak menempel di gambar (BoxFit) dan kotak biru di mode layar lebar */
(function(){
if(window.NX_INTERAKSI)return;window.NX_INTERAKSI=true;
function G(n){try{return eval(n)}catch(e){return undefined}}
if(typeof G('render')!=='function'||typeof G('speak')!=='function'){return}
var $i=function(id){return document.getElementById(id)};
var NX={cur:-1,res:null,shownAppr:{},festDone:{}};window.NX=NX;
/* ---------- waktu (bisa diuji dengan ?nxnow=2026-12-31T19:00) ---------- */
var NOWOFS=0;try{var q=(location.search.match(/[?&]nxnow=([^&]+)/)||[])[1];if(q){var t=new Date(decodeURIComponent(q));if(!isNaN(t))NOWOFS=t-new Date()}}catch(e){}
function now(){return new Date(Date.now()+NOWOFS)}
/* ===== Kamus isian (field) — daftar pilihan diambil langsung dari Core & FMS (26 Des 2026) =====
   [regex, app('MP'|'Core'|'FMS'|'*'), label, tipe, pilihan|null, catatan, regexJudulLayar(opsional)]
   tipe: dropdown | lookup | free | number | date | upload | check | auto | otp | secret | radio */
var L={
 fmsOrg:['KONVENSIONAL','SYARIAH'],
 payInDT:['AR Receipt','Penerimaan Collateral','Penerimaan Commission Fee','Penerimaan Deposit Agen','Penerimaan IJP','Penerimaan IJP Co-Guarantee','Penerimaan Investasi','Penerimaan Klaim Co-Guarantee','Penerimaan Klaim Reasuransi','Penerimaan Management Fee','Penerimaan Subrogasi','Penerimaan Wanprestasi'],
 payOutDT:['Admin Transfer','AP Payment','Pembayaran Broker (Fee) Reas','Pembayaran Collateral','Pembayaran Collection Fee','Pembayaran Fee Agent','Pembayaran Fee Based Bank','Pembayaran Fee Co-Guarantee / Fee Based','Pembayaran IJP Reas','Pembayaran Insentif Subrogasi','Pembayaran Klaim Bank','Pembayaran Klaim Co-Guarantee','Pembayaran Klaim Non Bank','Pembayaran Management Fee','Pembayaran Share IJP Co-Guarantee','Pembayaran Subrogasi','Refund kelebihan bayar'],
 apDT:['AP CreditMemo','AP Invoice','AP Invoice Standard','AP Kasbon','AP Petty Cash','Invoice AP Collateral','Invoice AP Collection Fee','Invoice AP Fee Agent','Invoice AP Fee Based Bank','Invoice AP Fee Broker (Reas)','Invoice AP IJP Reasuransi','Invoice AP Klaim Bank','Invoice AP Klaim Co-Guarantee (Member)','Invoice AP Klaim Non Bank','Invoice AP Management Fee','Invoice AP Share IJP Co-Guarantee','Invoice AP Subrogasi Co-Guarantee (Leader)','Invoice AP Subrogasi Reasuransi'],
 arDT:['AR Credit Memo','AR Invoice','AR Invoice Indirect','Invoice AR Collateral','Invoice AR Commission Fee','Invoice AR IJP','Invoice AR IJP Co-Guarantee (Member)','Invoice AR IJP Custom Bond','Invoice AR IJP Surety Bond','Invoice AR Klaim Co-Guarantee (Leader)','Invoice AR Klaim Reasuransi','Invoice AR Management Fee'],
 glDT:['GL Journal','GL Journal Batch','GL Journal Deposito','GL Journal Obligasi','Jurnal Amortisasi','Jurnal Cadangan Klaim','Jurnal Plotting Reasuransi','Budget Original'],
 glCat:['Amortisasi Penjaminan','AP Invoice','AP Payment','AR Invoice','AR Receipt','Cadangan Klaim','Cash/Payments','Distribution','Manual','Manufacturing','Material Management','None','Payroll','Plotting Reasuransi','Standard'],
 cfAcc:['Penerimaan Imbal Jasa Penjaminan_A01','Penerimaan Klaim dari Mitra Co-Guarantee/Perusahaan Penjaminan Ulang_A02','Penerimaan dari aktivitas operasi lainnya_A03','Pembayaran IJP co-guarantee/IJPU/premi reasuransi_A04','Pembayaran klaim kepada terjamin_A05','Pembayaran pajak_A06','Pembayaran dari aktivitas operasi lainnya_A07','Penghasilan Karyawan, BOD, BOC dan manfaatnya_A08','Biaya Sewa gedung, kendaraan dll_A09','Iklan, Promosi dan Partisipasi_A10','Agen_A11','Jasa Konsultan_A12','Iuran Koperasi_A13','Jasa layanan internet dan cloud_A14','Kustodian_A15','Pembayaran untuk aktivitas operasi lainnya_A16','Lainnya_A17','Pencairan deposito berjangka_A18','Pencairan obligasi_A19','Pencairan reksadana_A20','Penempatan deposito berjangka_A21','Penempatan obligasi_A22','Penempatan reksadana_A23','Penerimaan hasil investasi_A24','Penerimaan dari aktivitas investasi lainnya_A25','Pembayaran untuk aktivitas investasi lainnya_A26','Perolehan aset tetap_A27','Pembayaran deviden_A28','Penjualan Aset Tetap_A29'],
 cfFin:['B1 Fee base income','B2 Fee agen','B3 Reasuransi dan co-guarantee','B4 Klaim','B5 Restitusi / Pengembalian IJP-IJK','B5A Pengembalian IJP/IJK/Refund Cashcoll','B6 Pemasaran dan partisipasi','B7 Olahraga pemasaran','B8 Merchandise / souvenir','F1 Penambahan/Pengurangan Modal','F2 Pembayaran dividen','F3 Utang / Piutang Pemegang Saham','I1 Pencairan Deposito','I2 Penjualan Obligasi','I3 Penjualan Reksadana','I4 Penempatan Deposito','I5 Pembelian Obligasi','I6 Pembelian Reksadana','I7 Hasil deposito','I8 Hasil obligasi dan sukuk','I9 Pembelian aset tetap','I10 Pembelian aset tidak berwujud','I11 Hasil Reksadana','I12 Giro Spesial','I13 Hasil Giro Spesial','P1 IJP dan IJK/Cash Collateral','P2 Klaim bagian reas dan co-guarantee','P3 Komisi dari reas dan co-guarantee','P4 Subrogasi','P5 Jasa Giro','P6 Penerimaan Droping','P7 Pemindahbukuan','P8 Penerimaan lain-lain','S1 Gaji, transport, lembur dan cuti','S2 THR, Bonus, Tantiem, Jasprod','S3 Asuransi kesehatan dan pensiun','S4 Dinas dan pengembangan sdm','S5 Kontrak dan magang','S6 Potongan Karyawan','U1 Sewa','U2 Pemeliharaan Aset','U3 Bensin, tol & parkir','U4 Transport dan akomodasi','U5 Rapat','U6 Dapur dan konsumsi','U7 Jasa Profesional','U8 Utilitas (Telpon, listrik, internet dan cloud)','U9 Alat tulis kantor','U10 Sumbangan dan CSR','U11 Iuran dan langganan','U12 Bank dan Kustodian','U13 Pajak PPh 23','U14 Pajak PPh 21','U15 PPN','U16 Piutang/Hutang Lain-lain','U17 Pajak Jagir dan administrasi','U18 Pembayaran lain-lain','U19 Angsuran Pajak PPh 25','U20 Iklan, promosi, publikasi','U21 Pajak Daerah'],
 cfOjk:['Pendapatan IJP','Penerimaan Klaim Co-Guarantee','Penerimaan Klaim Penjaminan Ulang/Reasuransi','Penerimaan Operasional Lainnya','Penerimaan Non-Operasional','Penerimaan Lainnya','Penerimaan Hasil Investasi','Penerimaan Hasil Penjualan Investasi','Penerimaan Penjualan Aset Tetap','Penerimaan Setoran Modal','Penerbitan Obligasi Wajib Konversi','Pembayaran Klaim Kepada Penerima Jaminan','Pembayaran IJP Co-Guarantee /IJP Penjaminan Ulang/Premi Reasuransi','Pembayaran Beban Operasional Lainnya','Pembayaran Beban Non- Operasional Lainnya','Pembayaran Dividen','Penempatan Investasi Yang Diperkenankan','Perolehan Aset Tetap','Pengeluaran Lainnya'],
 bank:['Bank DKI (151 rekening, mis. Bank DKI a/c 101.08.09058.5 – Cabang Juanda)','BPR Bahtera Masyarakat (7)','Bank BRI (5)','Bank BSI / BSI (6)','KB Bank (Bukopin) (4)','Bank Mandiri (4) & Bank Mandiri Taspen (1)','Bank BJB Syariah (3)','Kospin Jasa (3)','Kas (3)','Bank CIMB Niaga (2)','Bank Kesejahteraan Ekonomi (2)','Bank MNC (2)','Bank Neo Commerce (2)','BPRS HIK Parahyangan (2)','Bank BNI (1) – a/c 132.746.973.6 Cabang Wahid Hasyim','BPR Bahana Ekonomi Sentosa (1)','Bank Raya (1)','BPRS Buana Mitra Perwira (1)','BPRS Mitra Cahaya Indonesia (1)'],
 charge:['Biaya Admin Transfer','Biaya Materai','Entertainment','Insentif Subrogasi','Pendapatan Bunga Deposito','Perjalanan Dinas','Refund Lebih Bayar','Subrogasi Co-Guarantee','Subrogasi Non Bank','Transfer Antar Bank'],
 tax:['NON PAJAK','PPh 23','PPH 2%','PPh 4.2 (10%)','PPN 11%','PPN 10%','PPN 2%','PPN 2,2%','PPN 0%','PPN 0% - (11)','PPN 0% - (12%)'],
 taxCat:['Non Pajak','PPN','Pajak Pertambahan Nilai','Pajak Penghasilan Ayat 23 (PPh 23)','PPH 21','PPH 2%','PPH 4.2'],
 assetGrp:['INVENTARIS','KENDARAAN','RENOVASI','SOFTWARE','TNH (Tanah)'],
 jenisPenj:['Produktif - Non UMKM_0001','Non Produktif_0002','Kredit Usaha Rakyat_KUR','Non-Kredit Usaha Rakyat_NON KUR'],
 period:['Jan-26','Feb-26','Mar-26','Apr-26','May-26','Jun-26','Jul-26','Aug-26','Sep-26','Oct-26','Nov-26','Dec-26'],
 finRep:['Balance Sheet (Konvensional)','Balance Sheet (Syariah)','Balance Sheet (OJK)','Income Statement (Konvensional)','Trial Balance','Imbal Jasa Penjaminan / Kafalah per Produk'],
 /* Core */
 jsp:['Penunjukan Penyedia Barang/Jasa','Perintah Kerja','Perjanjian Kontrak','Perjanjian Pekerjaan Konstruksi','Perjanjian Jual Beli','Perjanjian Kerjasama','Perjanjian Sewa Menyewa','Perjanjian Pinjam','Pesanan (SP)','Purchase Order','Penetapan Pemenang','Dokumen e-Tender','Undangan','Undangan Penjelasan Pengadaan','Permintaan Penawaran Harga','Addendum Perjanjian','Berita Acara Serah Terima Pekerjaan','Berita Acara Persetujuan Penambahan Waktu','Persetujuan Perpanjangan Waktu Pelaksanaan','Pengantar Pengajuan Perpanjangan Jaminan Pelaksanaan','Pengantar Jaminan Pemeliharaan','Penyerahan Jaminan Pemeliharaan','Jaminan Pembayaran','Pemberitahuan Impor Barang (PIB)','PIB','Pemberian atau Hibah','Persekutuan','Lainnya'],
 jenisProdukSB:['Jaminan Penawaran','Jaminan Uang Muka','Jaminan Pelaksanaan','Jaminan Pemeliharaan','Jaminan Pembayaran'],
 jenisProdukSyar:['Kafalah Konstruksi dan Pengadaan Barang/Jasa','Kafalah Usaha','Kafalah Pembiayaan Mikro','Kafalah Pembiayaan Multiguna','Kafalah Pembiayaan Talangan Haji'],
 jenisCB:['Angkut Lanjut','KITE','Kawasan Berikat (KABER)','PJT','PPJK','SPKPBM','TPS','Vooruitslag'],
 syaratUmum:['Copy KTP (Kartu Tanda Penduduk)','Copy Nomor Pokok Wajib Pajak (NPWP)','Profil Perusahaan Principal','Copy Akte Pendirian Perusahaan, berikut perubahannya (SK Kemenkumham terlampir)','Copy TDP (Tanda Daftar Perusahaan) / Nomor Induk Berusaha (NIB) beserta list KBLI','Surat Izin Usaha Perdagangan (SIUP) / Nomor Induk Berusaha (NIB) beserta list KBLI','Surat Izin Usaha Jasa Konstruksi (SIUJK)','Copy Tanda Keanggotaan dari Asosiasi Profesi GAPENSI/ARDIN','Surat Keterangan Domisili','Copy Neraca dan Rugi Laba Principal untuk 2 (dua) tahun terakhir dan tahun berjalan (ttd dan stempel)','List Pengalaman Pekerjaan (ttd dan stempel)'],
 sektor:['Agribisnis','Industri dan Pertambangan','Jasa','Konstruksi','Manufaktur','Migas','Perdagangan'],
 statusDok:['Belum di Verifikasi','Sudah di Verifikasi','Perlu Perbaikan','Permintaan Dokumen'],
 jenisPermintaan:['Dokumen Tambahan','Revisi Data'],
 statusRevisi:['Pengajuan Awal','Menunggu Revisi Mitra','Revisi Masuk','Digantikan'],
 prosesVer:['Call','WhatsApp / Call','Visit'],
 cover:['Rekomendasi','Di Rekomendasi dengan Exception','Tidak di Rekomendasikan'],
 jenisDok:['Syarat Umum','Syarat Khusus','Dokumen Tambahan','Dokumen Cogar','Dokumen Klaim','Lampiran Visit','Berita Acara','Cover','SP3','Sertifikat','Perorangan','Dokumen Invoice IJP FMS','Dokumen Invoice Collateral FMS','Dokumen Invoice Klaim FMS','Dokumen Payment FMS'],
 typeDok:['Surat Permohonan (TTD)','Surat Pernyataan Kesediaan Membayar Ganti Rugi (SPKMGR)','Surat Penunjukkan/Penetapan Pengumuman Lelang/SPK Kontrak Kerja','Copy Kontrak','Copy KTP (Kartu Tanda Penduduk)','Copy Nomor Pokok Wajib Pajak (NPWP)','Copy Akte Pendirian Perusahaan berikut perubahannya (SK Kemenkumham)','Copy TDP / Nomor Induk Berusaha (NIB) beserta list KBLI','Surat Izin Usaha Perdagangan (SIUP) / NIB','Surat Izin Usaha Jasa Konstruksi (SIUJK)','Copy Neraca dan Rugi Laba 2 tahun terakhir dan tahun berjalan','List Pengalaman Pekerjaan','Profil Perusahaan Principal','Surat Keterangan Domisili','Copy Tanda Keanggotaan Asosiasi (GAPENSI/ARDIN)','Undangan/Pengumuman Lelang dan Tanggal Dokumen Pengadaan','Copy SK Penunjukan Pemenang Lelang/Letter of Award/SPK/Kontrak','Copy Surat Perjanjian Jual Beli','Progress Report/Berita Acara Serah Terima','Surat Adendum','Penyerahan Cash Collateral (bila diperlukan)','Copy Surat Perintah Membayar (bila diperlukan)','Copy surat jawaban sanggahan Unit Layanan Pengadaan','Copy Surat Izin Usaha Pelayaran (sektor Migas)','Copy surat keterangan terdaftar Dirjen Migas/EBTKE','Lainnya'],
 jenisNasabah:['Instansi','Personal'],typeNasabah:['Nasabah','Debitur'],kategoriNasabah:['Perseroan Terbatas'],
 peranAcc:['Principal','Obligee','Agent Resmi','Agent Non Resmi','Agent Afiliate','Agent Cabang','Broker','Debitur','Mitra Penjaminan','Mitra Cogar','Mitra Reas'],
 badanUsaha:['PT','CV','Koperasi','Bank Umum','BPR','Multifinance'],kategoriUsaha:['Usaha Mikro','Usaha Kecil','Usaha Menengah','Usaha Besar'],
 jenisIdentitas:['KTP','NPWP','Paspor','SIM','Akta Kelahiran','Kartu Pelajar / Mahasiswa / Pegawai'],
 jenisBank:['BUMN','BPD','Swasta','Syariah'],jenisBankCab:['Cabang Utama','KC','KCP'],
 typeInvoice:['Penjaminan','Collateral','Claim','Subrogasi'],
 statusBayar:['Draft','Belum Lunas','Lunas'],
 kategoriBayar:['Pembayaran Invoice IJP','Pembayaran Invoice Collateral','Pembayaran Invoice Klaim','Pembayaran Invoice Subrogasi','Pembayaran Deposit','Pembayaran Denda','Pembayaran Refund','Pembayaran Lebih Bayar'],
 jenisBayar:['Transfer Bank','VA','Tunai','Cek','Giro','Auto Debit','Kartu Debit','Kartu Kredit','QRIS','Dompet Digital','Lainnya'],
 aktivitasTagih:['Telepon','Email','Kunjungan','Surat','Lainnya'],
 hasilTagih:['Janji bayar','Membayar lunas','Membayar sebagian','Menolak membayar','Tidak dapat dihubungi','Bantuan obligee'],
 pihakDihubungi:['Principal','Obligee/PPK'],
 klasSubro:['Belum Dinilai','Potensial','Tidak Potensial'],sumberSubro:['Setoran Principal','Cash Collateral','Uang Masuk','Lainnya'],
 kanalSubro:['MP','Staff Subrogasi','Mitra Penagihan'],tahapSubro:['Surat Perintah Kerja','Recovery','Saldo Hak Subrogasi','Close'],
 statusVerSubro:['Belum Diverifikasi','Terverifikasi','Revisi','Ditolak'],
 penyebabKlaim:['Kontrak Selesai','Kredit Macet','Meninggal Dunia','Pemutusan Hak Kerja'],coverage:['Macet','Meninggal','PAW','PHK'],
 tipeKlaim:['Registrasi','Banding'],kanalKlaim:['Mitra Portal','Core (input internal)'],
 skKlaim:['Surat Persetujuan Klaim','Surat Penolakan Klaim','Surat Pembayaran Klaim','Surat Permintaan Kelengkapan Data Klaim','Surat Persetujuan Banding Klaim','Surat Penolakan Banding Klaim','Surat Pembayaran Banding Klaim','Surat Permintaan Kelengkapan Data Banding Klaim','Surat Persetujuan Pembatalan Klaim','Surat Penolakan Pembatalan Klaim','Surat Permintaan Kelengkapan Data Pembatalan Klaim'],
 alasanBatalKlaim:['Lunas','Pekerjaan di-cut-off','Restrukturisasi atau Optimalisasi'],
 jenis5c:['Character','Capacity','Capital','Collateral','Condition','Penjaminan'],
 aspekMgmt:['Key Person','Pengalaman Kerja Perusahaan','Perusahaan baru berdiri (dibawah 2 tahun)','Pernah klaim','Pernah masuk DHN/ Blacklist','Issue negatif','Subkon atau Pinjem Bendera','Nasabah perpanjangan dari Perusahaan Penjaminan/ Asuransi lain'],
 jenisAgunan:['Bank Garansi','Logam Mulia','Tanah dan Bangunan'],
 apprStatus:['Positive (setuju)','Negative (tolak)','Revisi','Canceled','To set (menunggu)'],
 prinsip:['KONVENSIONAL','SYARIAH']
};
var KB=[
 /* ---------------- MITRA PORTAL ---------------- */
 [/username|mitra id/i,'MP','Username / Mitra ID','free',null,'Mitra ID atau username akun mitra yang terdaftar (bukan email).'],
 [/\bemail\b/i,'MP','Email admin','free',null,'Email akun Portal Admin Jamkrida (format nama@domain). OTP dikirim ke email ini.'],
 [/password/i,'*','Password','secret',null,'Diisi sendiri oleh pemilik akun. Jangan dibagikan atau dicatat.'],
 [/\botp\b|kode otp/i,'MP','Kode OTP','otp',null,'5 digit angka dari email terdaftar. Berlaku terbatas; bila habis, tunggu hitung mundur lalu Kirim Ulang.'],
 [/prinsip usaha|toggle.*syariah|mode syariah/i,'MP','Prinsip Usaha','radio',L.prinsip,'Menentukan produk yang tampil. Syariah memakai istilah Kafalah dan IJK.'],
 [/principal penjaminan|nama principal|cari nama principal/i,'MP','Principal Penjaminan','lookup',null,'Ketik sebagian nama perusahaan di kotak "Cari nama principal usaha", lalu pilih. Hanya principal terdaftar & aktif yang muncul.'],
 [/\bpenjamin\b/i,'MP','Penjamin','dropdown',['PT Jamkrida Jakarta (Konvensional)','Unit Usaha Syariah (mode Syariah)'],'Pilih penjamin yang tersedia untuk akun Anda.'],
 [/nama di sertifikat/i,'MP','Nama di sertifikat','free',null,'Nama yang tercetak di Sertifikat Penjaminan. Samakan dengan akta/NIB.'],
 [/\bdinas\b|instansi/i,'MP','Dinas / Instansi (Obligee)','lookup',null,'Dari master Dinas Instansi (dikelola Admin Jamkrida). Ketik nama dinas lalu pilih; bila belum ada, minta Admin menambah di Master Instansi Obligee.'],
 [/nama obligee/i,'MP','Nama Obligee','free',null,'Nama pejabat/pihak penerima jaminan, mis. PPK (Pejabat Pembuat Komitmen).'],
 [/alamat lengkap|alamat/i,'MP','Alamat Lengkap','free',null,'Alamat sesuai dokumen kontrak/obligee.'],
 [/provinsi, kabupaten|kabupaten\/kota|kecamatan|kelurahan/i,'MP','Provinsi → Kabupaten/Kota → Kecamatan → Kelurahan','dropdown',['Pilih berjenjang dari Provinsi','Contoh: DKI Jakarta → Jakarta Pusat → Gambir → Gambir'],'Daftar berikutnya terisi setelah level sebelumnya dipilih.'],
 [/kode pos/i,'MP','Kode Pos','number',null,'5 digit angka.'],
 [/no\. surat permohonan|nomor surat permohonan/i,'MP','No. Surat Permohonan','free',null,'Nomor surat permohonan principal, mis. 012/PT-ABC/XII/2026.'],
 [/tanggal surat permohonan/i,'MP','Tanggal Surat Permohonan','date',null,'Pilih dari kalender.'],
 [/jenis surat perjanjian/i,'MP','Jenis Surat Perjanjian','dropdown',L.jsp,'Daftar sinkron dari master Core (Jenis Surat Perjanjian).'],
 [/no\. surat perjanjian|nomor surat perjanjian|no\.? kontrak/i,'MP','No. Surat Perjanjian','free',null,'Nomor kontrak/SPK sesuai dokumen.'],
 [/\bbast\b|adendum/i,'MP','BAST / Adendum','check',null,'Centang bila ada BAST atau adendum; bila BAST dicentang, No dan Tanggal BAST wajib diisi.'],
 [/jenis bond|jenis jaminan|kartu surety bond|pilih produk/i,'MP','Jenis Jaminan / Produk','dropdown',L.jenisProdukSB.concat(['— Syariah: —']).concat(L.jenisProdukSyar).concat(['— Customs Bond: —']).concat(L.jenisCB),'Produk yang tampil mengikuti akad mitra (konvensional/syariah).'],
 [/sektor/i,'MP','Sektor','dropdown',L.sektor,'Sektor usaha proyek.'],
 [/jaminan perusahaan/i,'MP','Jaminan Perusahaan','check',null,'Centang bila principal memberi jaminan perusahaan.'],
 [/tanggal awal|tanggal akhir/i,'MP','Tanggal awal / akhir','date',null,'Rentang tanggal laporan.'],
 [/status klaim/i,'MP','Status klaim','dropdown',['Registrasi','Verifikasi','Revisi','Proses Analisa','Proses Approval','Disetujui','Ditolak','Dibayar','Dibatalkan','Kadaluarsa'],''],
 [/baris penjaminan|pilih data penjaminan/i,'MP','Data penjaminan','lookup',null,'Pilih sertifikat aktif yang akan diklaim.'],
 [/nama proyek/i,'MP','Nama Proyek','free',null,'Nama pekerjaan sesuai kontrak.'],
 [/nilai proyek/i,'MP','Nilai Proyek','number',null,'Angka Rupiah tanpa titik; sistem memformat otomatis.'],
 [/nilai bond/i,'MP','Nilai Bond (%)','number',null,'Persentase dari Nilai Proyek (mis. 5 atau 10). Nilai jaminan Rp terhitung otomatis.'],
 [/periode awal/i,'MP','Periode Awal Berlaku','date',null,'Tanggal mulai jaminan; periode akhir dihitung dari Jangka Waktu.'],
 [/jangka waktu/i,'MP','Jangka Waktu (Bulan)','number',null,'Jumlah bulan masa berlaku.'],
 [/provinsi proyek/i,'MP','Provinsi Proyek','dropdown',['38 provinsi Indonesia, mis. DKI Jakarta, Jawa Barat, Banten'],'Lokasi proyek; dipakai untuk wilayah kerja cabang.'],
 [/kuesioner/i,'MP','Kuesioner','radio',['Ya','Tidak'],'Jawab setiap pertanyaan sesuai kondisi principal.'],
 [/spk \/ kontrak|spk kontrak|copy kontrak/i,'MP','SPK / Kontrak Kerja','upload',['pdf','jpg','jpeg'],'Seret ke kotak atau klik Telusuri. Maks. 2 MB per file.'],
 [/surat permohonan \(ttd\)|spkmgr|bertanda tangan/i,'MP','Dokumen bertanda tangan','upload',['pdf','jpg','png'],'Unduh, tandatangani (bermeterai bila disyaratkan), unggah kembali. Maks. 2 MB.'],
 [/setiap kartu = satu dokumen|unggah dokumen/i,'MP','Dokumen persyaratan','upload',L.syaratUmum,'Dokumen Syarat Umum Principal (11 dokumen, sinkron dari Core) — ditambah Syarat Khusus sesuai jenis jaminan yang dipilih. Satu kartu = satu dokumen; jpg/jpeg/pdf, maks. 2 MB.'],
 [/unggah|choose file|drag|telusuri|copy ktp/i,'MP','Unggah dokumen','upload',['pdf','jpg','jpeg'],'Maks. 2 MB per file; beri nama file yang jelas.'],
 [/komentar/i,'MP','Komentar','free',null,'Wajib bila permohonan "Perlu Ditinjau". Tulis alasan keputusan Approve/Reject.'],
 [/nominal top-up/i,'MP','Nominal top-up','number',null,'Jumlah Rupiah yang ditransfer ke rekening Jamkrida.'],
 [/tanggal transfer/i,'MP','Tanggal transfer','date',null,'Tanggal sesuai bukti transfer.'],
 [/rekening tujuan/i,'MP','Rekening tujuan','dropdown',['Rekening Jamkrida sesuai prinsip usaha (Konvensional / Syariah)'],'Rekening penerima top-up deposit.'],
 [/bukti top-up|bukti bayar|unggah bukti/i,'MP','Bukti transfer','upload',['pdf','jpg','png'],'Foto/scan bukti transfer yang terbaca jelas.'],
 [/jenis pembayaran/i,'MP','Jenis pembayaran','dropdown',L.jenisBayar,'Daftar dari master Jenis Pembayaran Core.'],
 [/tanggal kejadian/i,'MP','Tanggal Kejadian','date',null,'Tanggal wanprestasi; tidak boleh di masa depan.'],
 [/\bpokok\b/i,'MP','Nilai Klaim (Pokok)','number',null,'Tidak boleh melebihi plafon/nilai jaminan.',/klaim/i],
 [/penyebab klaim/i,'MP','Penyebab Klaim','dropdown',L.penyebabKlaim,''],
 [/deskripsi alasan klaim/i,'MP','Deskripsi Alasan Klaim','free',null,'Kronologi singkat wanprestasi.'],
 [/rekening pembayaran klaim/i,'MP','Rekening Pembayaran Klaim','free',null,'Nomor rekening, nama bank, dan nama pemilik rekening obligee.'],
 [/minta revisi/i,'MP','Minta revisi','free',null,'Catatan bagian yang perlu diperbaiki.'],
 /* ---------------- CORE PENJAMINAN ---------------- */
 [/sudah di verifikasi|perlu perbaikan|status dokumen|status kelengkapan/i,'Core','Status Kelengkapan Dokumen','dropdown',L.statusDok,'Semua dokumen harus "Sudah di Verifikasi" sebelum Verified. "Perlu Perbaikan"/"Permintaan Dokumen" dikirim ke MP lewat Kirim Permintaan.'],
 [/jenis perbaikan|jenis permintaan/i,'Core','Jenis Permintaan','dropdown',L.jenisPermintaan,'Dipilih saat meminta dokumen tambahan atau revisi data ke mitra.'],
 [/revisi dokumen|status revisi/i,'Core','Status Revisi Dokumen','auto',L.statusRevisi,'Berubah otomatis mengikuti balasan mitra.'],
 [/\bvalid\b|revisi informasi/i,'Core','Hasil cek dokumen klaim','radio',['Valid','Revisi'],'Revisi mengembalikan klaim ke obligee di MP dengan catatan.'],
 [/catatan perbaikan|alasan pengembalian|catatan tambahan|\bcatatan\b/i,'Core','Catatan','free',null,'Wajib bila mengembalikan dokumen/permohonan. Tulis jelas apa yang harus diperbaiki.'],
 [/approval comment|komentar approval|\bapprove\b.*komentar/i,'Core','Approval comment','free',null,'Pendapat/alasan keputusan; tercatat di Approval Logs (Positive/Negative/Revisi).'],
 [/analisa kualitatif|aspek analisa|5c/i,'Core','Analisa Kualitatif (5C & Aspek Manajemen)','dropdown',['Jenis 5C: '+L.jenis5c.join(', ')].concat(L.aspekMgmt.map(function(x){return 'Aspek: '+x})),'Isi penilaian dan keterangan per aspek. Hanya Tim Bisnis yang bisa mengubah.'],
 [/pefindo/i,'Core','Pengecekan Pefindo','auto',['Kol 1 Lancar','Kol 2 Dalam Perhatian Khusus','Kol 3 Kurang Lancar','Kol 4 Diragukan','Kol 5 Macet'],'Hasil Pefindo VA menjadi parameter Scoring. Kol 3–5 = bermasalah.'],
 [/proses verifikasi|pengecekan lk|lk terjamin/i,'Core','Proses Verifikasi (Pengecekan LK)','dropdown',L.prosesVer,'Nilai s.d. Rp3 miliar cukup Call / WhatsApp; di atas Rp3 miliar wajib Visit (OTS).'],
 [/tanggal & jam|jam verifikasi/i,'Core','Tanggal & Jam verifikasi','date',null,'Tanggal dan jam pengecekan; wajib sebelum Verified.'],
 [/hasil rekomendasi|status cover|summary analisa/i,'Core','Hasil Rekomendasi (Status Cover)','dropdown',L.cover,'Wajib sebelum klik Verified. "dengan Exception" membutuhkan keputusan pejabat lebih tinggi.'],
 [/tahun yang dianalisis|tahun pembanding/i,'Core','Tahun analisa','dropdown',['Tahun laporan keuangan terakhir (mis. 2025)','Tahun pembanding (mis. 2024)'],'Untuk perbandingan neraca & laba rugi.'],
 [/analisa neraca|neraca/i,'Core','Data Neraca','number',null,'Angka dari laporan keuangan. Kolom Pemeriksaan Neraca otomatis OK/SALAH (Aset = Liabilitas + Ekuitas).'],
 [/cash collateral/i,'Core','Cash Collateral (%)','number',null,'Persentase dari nilai jaminan; nominal terhitung otomatis.'],
 [/agunan/i,'Core','Jenis Agunan','dropdown',L.jenisAgunan,''],
 [/lembar kerja visit/i,'Core','Lembar Kerja Visit','free',null,'Hasil kunjungan lapangan; wajib untuk nilai > Rp3 miliar.'],
 [/lampiran visit|unggah lampiran/i,'Core','Lampiran / foto','upload',['jpg','png','pdf'],'Maks. 5 MB per file, sertakan keterangan foto.'],
 [/jenis nasabah/i,'Core','Jenis Nasabah','dropdown',L.jenisNasabah,''],
 [/type nasabah/i,'Core','Type Nasabah','dropdown',L.typeNasabah,''],
 [/kategori nasabah/i,'Core','Kategori Nasabah','dropdown',L.kategoriNasabah,''],
 [/peran|role account/i,'Core','Peran Account','dropdown',L.peranAcc,'Peran nasabah dalam transaksi.'],
 [/badan usaha/i,'Core','Bentuk Badan Usaha','dropdown',L.badanUsaha,''],
 [/kategori usaha/i,'Core','Kategori Usaha','dropdown',L.kategoriUsaha,''],
 [/jenis identitas|\bnik\b/i,'Core','Identitas (NIK)','number',null,'NIK 16 digit sesuai KTP. Jenis identitas: '+L.jenisIdentitas.join(', ')+'.'],
 [/pengurus/i,'Core','Pengurus','free',null,'Nama, jabatan, dan NIK pengurus sesuai akta.'],
 [/jenis aktivitas/i,'Core','Jenis Aktivitas Penagihan','dropdown',L.aktivitasTagih,''],
 [/hasil penagihan/i,'Core','Hasil Penagihan','dropdown',L.hasilTagih,''],
 [/pihak dihubungi/i,'Core','Pihak Dihubungi','dropdown',L.pihakDihubungi,''],
 [/jenis bank cabang/i,'Core','Jenis Bank Cabang','dropdown',L.jenisBankCab,''],
 [/jenis bank|\bbank\b/i,'Core','Bank / Jenis Bank','lookup',L.jenisBank,'Pilih bank dari master Bank; jenis bank: BUMN, BPD, Swasta, Syariah.'],
 [/type invoice|jenis invoice/i,'Core','Type Invoice','dropdown',L.typeInvoice,'Satu pengajuan hanya satu invoice IJP (Type Penjaminan).'],
 [/kategori pembayaran/i,'Core','Kategori Pembayaran','dropdown',L.kategoriBayar,''],
 [/no pembayaran|nomor transaksi/i,'Core','No Pembayaran / Nomor Transaksi','auto',null,'Terisi otomatis dari Mitra Portal (PMB…).'],
 [/nilai pembayaran/i,'Core','Nilai Pembayaran','number',null,'Harus sama dengan nilai invoice; kurang/lebih bayar ditandai.'],
 [/status pembayaran|lunas/i,'Core','Status Pembayaran','auto',L.statusBayar,'Menjadi Lunas setelah diverifikasi Keuangan.'],
 [/dokumen bukti bayar/i,'Core','Dokumen Bukti Bayar','upload',['pdf','jpg'],'Bukti dari MP; cocokkan dengan rekening koran.'],
 [/klasifikasi subrogasi|potensial/i,'Core','Klasifikasi Subrogasi','dropdown',L.klasSubro,''],
 [/sumber subrogasi/i,'Core','Sumber Subrogasi','dropdown',L.sumberSubro,''],
 [/kanal/i,'Core','Kanal Penerimaan','dropdown',L.kanalSubro,'Asal penerimaan subrogasi.'],
 [/tahap subrogasi/i,'Core','Tahap Subrogasi','auto',L.tahapSubro,''],
 [/verifikasi pembayaran subrogasi|penerimaan subrogasi/i,'Core','Status Verifikasi Pembayaran Subrogasi','dropdown',L.statusVerSubro,''],
 [/staff subrogasi/i,'Core','Staff Subrogasi','lookup',null,'Pilih user dengan role Staf Subrogasi.'],
 [/\banalis\b/i,'Core','Analis','lookup',null,'Pilih user analis yang menangani.'],
 [/schedule penagihan/i,'Core','Schedule Penagihan','date',null,'Jadwal dan nominal penagihan; diajukan untuk approval.'],
 [/surat keputusan|surat persetujuan klaim|generate ba/i,'Core','Jenis Surat Keputusan Klaim','dropdown',L.skKlaim,''],
 [/pembatalan klaim/i,'Core','Alasan Pembatalan Klaim','dropdown',L.alasanBatalKlaim,''],
 [/penyebab klaim/i,'Core','Penyebab Klaim','dropdown',L.penyebabKlaim,''],
 [/coverage/i,'Core','Jenis Coverage','dropdown',L.coverage,''],
 [/jenis dokumen|tipe dokumen|type dokumen/i,'Core','Jenis / Type Dokumen','dropdown',L.jenisDok.slice(0,4).concat(['— Type Dokumen: —']).concat(L.typeDok),'Mengikuti master Dokumen Setup per produk.'],
 [/choose files/i,'Core','Unggah file','upload',['pdf','jpg','png'],'Pilih file dari komputer.'],
 [/✓|setuju|\btolak|\bapprove\b|reject|positive|negative/i,'Core','Keputusan approval','radio',L.apprStatus,'Klik ✓ hijau untuk setuju atau ✗ merah untuk tolak, lalu isi komentar. Status tercatat di Approval Logs.'],
 [/komentar/i,'Core','Komentar','free',null,'Wajib saat menolak/mengembalikan; tercatat di riwayat.'],
 [/rekomendasi analisa|pilih disetujui|hasil analisa klaim/i,'Core','Rekomendasi Analisa Klaim','dropdown',['Disetujui','Ditolak','Butuh Dokumen'],'Nilai disetujui maks. sebesar baki debet/plafon.'],
 [/analisa unit kerja|kronologi/i,'Core','Analisa Unit Kerja & Kronologi','free',null,'Uraikan analisa unit kerja; tabel kronologi berisi SP, kejadian, dokumen, dan batas penyelesaian.'],
 [/kantor, proyek|hari\/tanggal visit|pelaksana visit|posisi principal/i,'Core','Lembar Kerja Visit','free',['Kantor','Proyek','Hari/Tanggal Visit','Posisi Principal','Pelaksana Visit','Penjelasan proyek'],'Semua kolom free text kecuali tanggal; wajib untuk nilai > Rp3 miliar.'],
 [/nomor subrogasi|pilih subrogasi|centang subrogasi/i,'Core','Nomor Subrogasi','lookup',null,'Pilih subrogasi yang berstatus Registrasi/Penagihan.'],
 [/sumber pembayaran/i,'Core','Sumber Pembayaran','dropdown',L.sumberSubro,''],
 [/tanggal mulai|tanggal berakhir|start date|end date|\btanggal\b/i,'Core','Tanggal','date',null,'Pilih dari kalender.'],
 [/sub-tab|syarat umum, syarat khusus/i,'Core','Sub-tab dokumen','radio',L.jenisDok.slice(0,4),'Setiap sub-tab berisi dokumen sesuai Dokumen Setup produk.'],
 [/centang dokumen|dokumen yang perlu direvisi/i,'Core','Dokumen yang direvisi','check',null,'Centang dokumen yang perlu diperbaiki mitra.'],
 [/isi sertifikat|preview sertifikat/i,'Core','Isi sertifikat','auto',null,'Terisi otomatis dari data permohonan; periksa nama, nilai, dan periode.'],
 [/stage selesai|pilihan stage/i,'Core','Stage','auto',['Selesai','Ditolak','Dibatalkan'],'Stage berubah otomatis mengikuti proses; tidak dipilih manual.'],
 [/sektor/i,'Core','Sektor','dropdown',L.sektor,''],
 [/jenis surat perjanjian/i,'Core','Jenis Surat Perjanjian','dropdown',L.jsp,''],
 [/ringkasan item draft|\bdraft\b/i,'Core','Status Draft','auto',null,'Item masih draft sampai disimpan/diajukan.'],
 [/\bactive\b/i,'Core','Active','check',null,'Centang agar data bisa dipakai transaksi.'],
 [/\bname\b|\bnama\b/i,'Core','Nama','free',null,'Nama sesuai dokumen.'],
 [/search|cari/i,'*','Pencarian','free',null,'Ketik kata kunci (nomor permohonan, nama), lalu Enter.'],
 /* ---------------- FMS ---------------- */
 [/organization source|organization target/i,'FMS','Organization sumber/tujuan','dropdown',L.fmsOrg,'Untuk alokasi antar organisasi (Driver PnL: Konvensional → Syariah).'],
 [/organization/i,'FMS','Organization','dropdown',L.fmsOrg.concat(['* (semua – hanya untuk master)']),'Transaksi syariah wajib di org SYARIAH.'],
 [/document type|target document/i,'FMS','Document Type (Payment In)','dropdown',L.payInDT,'Pilih sesuai jenis penerimaan.',/payment in|penerimaan|receipt/i],
 [/document type|target document/i,'FMS','Document Type (Payment Out)','dropdown',L.payOutDT,'Pilih sesuai jenis pembayaran.',/payment out|pembayaran/i],
 [/document type|target document/i,'FMS','Target Document Type (Invoice Vendor)','dropdown',L.apDT,'Jenis hutang (AP).',/vendor|\bap\b|hutang|kasbon|petty/i],
 [/document type|target document/i,'FMS','Target Document Type (Invoice Customer)','dropdown',L.arDT,'Jenis piutang (AR).',/customer|\bar\b|piutang/i],
 [/document type|target document/i,'FMS','Document Type (GL Journal)','dropdown',L.glDT,'',/journal|jurnal/i],
 [/document type|target document/i,'FMS','Document Type','dropdown',['Payment In: '+L.payInDT.slice(0,5).join(', ')+' …','Payment Out: '+L.payOutDT.slice(1,6).join(', ')+' …','Invoice Vendor: AP Invoice, Invoice AP Klaim Non Bank …','Invoice Customer: Invoice AR IJP Surety Bond, Invoice AR Collateral …','GL Journal: '+L.glDT.slice(0,4).join(', ')+' …'],'Daftar menyesuaikan window yang dibuka.'],
 [/gl category/i,'FMS','GL Category','dropdown',L.glCat,''],
 [/posting type/i,'FMS','Posting Type','dropdown',['Actual','Budget','Commitment','Fiscal','Reservation','Statistical'],'Transaksi normal: Actual.'],
 [/business partner|bpartner/i,'FMS','Business Partner','lookup',null,'Ketik kode/nama lalu Tab, atau klik ikon cari. Akun hutang/piutang ikut dari BP.'],
 [/bank account/i,'FMS','Bank Account','dropdown',L.bank,'202 rekening, format "Bank … a/c nomor – cabang". Pilih rekening sesuai organisasi; rekening Syariah membuat dokumen ikut SYARIAH.'],
 [/group cashflow accounting/i,'FMS','Group Cashflow Accounting','dropdown',L.cfAcc,'Wajib. Kode A01–A29 untuk laporan arus kas akuntansi.'],
 [/group cashflow finance/i,'FMS','Group Cashflow Finance','dropdown',L.cfFin,'Wajib. Kode B/F/I/P/S/U untuk laporan arus kas keuangan.'],
 [/group cashflow ojk/i,'FMS','Group Cashflow OJK','dropdown',L.cfOjk,'Wajib. Untuk laporan arus kas OJK.'],
 [/group cashflow/i,'FMS','Group Cashflow (Accounting, Finance, OJK)','dropdown',['Accounting: '+L.cfAcc[0]+', '+L.cfAcc[2]+' … (29 kode)','Finance: '+L.cfFin[25]+', '+L.cfFin[3]+' … (60 kode)','OJK: '+L.cfOjk[0]+', '+L.cfOjk[11]+' … (19 kode)'],'Ketiganya wajib diisi.'],
 [/tender type/i,'FMS','Tender type','dropdown',['Account','Cash','Check','Credit Card','Direct Debit','Direct Deposit'],'Cara bayar/terima.'],
 [/cabang/i,'FMS','Cabang','dropdown',['Jakarta','Surabaya'],''],
 [/payment term/i,'FMS','Payment Term','dropdown',['Today','1 Hari','2 Hari','3 Hari','5 Hari','7 Hari','10 Hari','14 Hari','5/10 . N/30'],'Jangka waktu jatuh tempo.'],
 [/payment amount|entered amount|disposal amount|\bamount\b/i,'FMS','Amount','number',null,'Nominal; format IDR.'],
 [/\bprice\b/i,'FMS','Price','number',null,'Harga satuan.'],
 [/quantity/i,'FMS','Quantity','number',null,'Jumlah unit.'],
 [/tax category/i,'FMS','Tax Category','dropdown',L.taxCat,''],
 [/\btax\b|pajak/i,'FMS','Tax','dropdown',L.tax,'Tarif mengikuti master Tax Rate.'],
 [/\bcharge\b/i,'FMS','Charge','dropdown',L.charge,'Biaya non-produk; akun beban/pendapatan langsung.'],
 [/product category/i,'FMS','Product Category','dropdown',['ASET','PRODUKTIF - NON UMKM','NON PRODUKTIF','Standard'],''],
 [/\bproduct\b/i,'FMS','Product','lookup',null,'Produk/jasa dari master Product (cari dengan kode/nama).'],
 [/description|keterangan/i,'FMS','Description','free',null,'Keterangan transaksi; ringkas dan jelas.'],
 [/document date|account date|transaction date|date invoiced|tgl pengajuan|tanggal dibutuhkan|disposed date|in service date|payment date/i,'FMS','Tanggal','date',null,'Harus berada di periode yang masih Open.'],
 [/calendar year|\byear\b/i,'FMS','Year','dropdown',['2026','2027','2028'],''],
 [/\bperiod\b/i,'FMS','Period','dropdown',L.period,'Status periode per jenis dokumen: Open / Closed.'],
 [/account element|\baccount\b/i,'FMS','Account','lookup',null,'Akun COA; hanya akun detail (bukan summary) yang bisa dipilih.'],
 [/jenis penjaminan|department/i,'FMS','Jenis Penjaminan','dropdown',L.jenisPenj,'Dimensi laporan per produk.'],
 [/asset group/i,'FMS','Asset Group','dropdown',L.assetGrp,'Menentukan akun aset, akumulasi, dan beban penyusutan.'],
 [/source type/i,'FMS','Source Type','dropdown',['Manual','Invoice','Imported','Project'],''],
 [/capital\/expense/i,'FMS','Capital/Expense','dropdown',['Capital','Expense'],''],
 [/calculation method/i,'FMS','Calculation Method','dropdown',['Straight Line (garis lurus)','Declining Balance'],'Metode penyusutan.'],
 [/disposal reason|disposed reason/i,'FMS','Disposed Reason','dropdown',['Sold','Sold w/Trade','Scraped','Destroyed','Theft','Charity'],''],
 [/disposal method|disposed method/i,'FMS','Disposed Method','dropdown',['Cash','Simple','Trade','Partial'],''],
 [/asset status/i,'FMS','Asset Status','auto',['New','Activated','Depreciated','Disposed','Preservation','Retired','Sold'],''],
 [/delta use life/i,'FMS','Delta Use Life Years','number',null,'Tambahan/pengurangan umur manfaat (tahun).'],
 [/is fixed asset|\bowned\b|depreciate|prepayment|accrual|is calc on invoice/i,'FMS','Checkbox','check',null,'Centang sesuai kebutuhan transaksi.'],
 [/\blocator\b/i,'FMS','Locator','lookup',null,'Lokasi fisik aset.'],
 [/document action/i,'FMS','Document Action','dropdown',['Complete','Prepare','Void','Close','Reverse - Accrual','Reverse - Correct','Re-activate'],'Complete untuk memproses; Reverse untuk membatalkan dokumen yang sudah Completed.'],
 [/source debit|source credit/i,'FMS','Source Debit / Credit','number',null,'Nominal debit atau kredit baris jurnal; total debit harus sama dengan kredit.'],
 [/pilih asset|\basset\b\*?$/i,'FMS','Asset','lookup',null,'Cari aset dari daftar Fixed Asset.'],
 [/base type/i,'FMS','Base Type','dropdown',['Document','Line'],'Dasar perhitungan pemotongan.'],
 [/dokumen yang akan disetujui|workflow/i,'FMS','Workflow Activities','auto',null,'Pilih dokumen di daftar To Do, lalu Approve/Reject.'],
 [/format tampilan/i,'FMS','Format laporan','dropdown',['HTML','PDF','Excel'],''],
 [/driver pnl|jmk pnl/i,'FMS','Driver PnL','dropdown',['Driver Alokasi Konvensional to Syariah'],'Alokasi laba rugi Konvensional → Syariah.'],
 [/financial report/i,'FMS','Financial Report','dropdown',L.finRep,''],
 [/currency type/i,'FMS','Currency Type','dropdown',['Spot','Average','Company','Period End','Tax'],'Umumnya Spot.'],
 [/currency/i,'FMS','Currency','dropdown',['IDR'],'Default IDR.'],
 [/price list/i,'FMS','Price List','dropdown',['Beli (vendor)','Jual (customer)'],''],
 [/pengajuan anggaran|create line pengajuan|budget/i,'FMS','Pengajuan Anggaran','free',null,'Isi baris akun dan nominal anggaran yang diajukan; Jenis Penjaminan wajib.'],
 [/catatan persetujuan/i,'FMS','Catatan persetujuan','free',null,'Alasan approve/reject.'],
 [/search key/i,'FMS','Search Key','free',null,'Kode unik.'],
 [/\bname\b|\bnama\b/i,'FMS','Name','free',null,'Nama data.'],
 [/username/i,'FMS','Username','free',null,'Akun SSO Jamkrida.'],
 [/file name/i,'FMS','File Name','upload',['csv','xlsx'],'File impor.'],
 [/parameter/i,'FMS','Parameter','free',null,'Isi parameter proses/laporan.']
];
/* kolom yang umum diisi per layar (berdasarkan judul layar) */
var EXTRA=[
 [/payment in|penerimaan/i,'FMS',['organization','document type','bank account','business partner','group cashflow accounting','group cashflow finance','group cashflow ojk','payment amount','tender type','cabang','description','transaction date']],
 [/payment out|pembayaran/i,'FMS',['organization','document type','bank account','business partner','group cashflow accounting','group cashflow finance','group cashflow ojk','charge','payment amount','tender type','jenis penjaminan','description']],
 [/invoice/i,'FMS',['organization','target document','business partner','date invoiced','jenis penjaminan','product','charge','tax','price','quantity','description','payment term']],
 [/gl journal|jurnal/i,'FMS',['organization','document type','gl category','posting type','period','account','jenis penjaminan','description','document date']],
 [/asset|aset/i,'FMS',['asset group','source type','capital/expense','in service date','delta use life','description']],
 [/disposal|pelepasan/i,'FMS',['disposed date','disposed method','disposed reason','disposal amount']],
 [/anggaran|budget/i,'FMS',['tgl pengajuan','tanggal dibutuhkan','business partner','jenis penjaminan','description']],
 [/data bond|administrasi proyek/i,'MP',['jenis surat perjanjian','nama proyek','nilai proyek','nilai bond','periode awal','jangka waktu','provinsi proyek','sektor']],
 [/obligee/i,'MP',['dinas','nama obligee','alamat lengkap','kecamatan','kode pos']],
 [/top-up|deposit/i,'MP',['nominal top-up','tanggal transfer','rekening tujuan','bukti top-up']],
 [/klaim/i,'MP',['tanggal kejadian','penyebab klaim','pokok','deskripsi alasan klaim','rekening pembayaran klaim','copy ktp']],
 [/dokumen/i,'Core',['status dokumen','jenis permintaan','catatan perbaikan','jenis dokumen']],
 [/summary analisa|verified|cover/i,'Core',['hasil rekomendasi','proses verifikasi','tanggal & jam','catatan']],
 [/lk|data input|neraca|lamr/i,'Core',['tahun yang dianalisis','analisa neraca','cash collateral']],
 [/subrogasi/i,'Core',['klasifikasi subrogasi','sumber subrogasi','kanal','jenis aktivitas','hasil penagihan','pihak dihubungi']],
 [/klaim/i,'Core',['penyebab klaim','coverage','surat keputusan','catatan']],
 [/pembayaran|invoice/i,'Core',['type invoice','kategori pembayaran','nilai pembayaran','status pembayaran']],
 [/nasabah|principal|base data/i,'Core',['jenis nasabah','type nasabah','peran','badan usaha','kategori usaha','jenis identitas','pengurus']]
];

/* ---------- CSS ---------- */
var css=document.createElement('style');css.id='nxCss';css.textContent=[
'#hsL{position:absolute;left:0;top:0;pointer-events:none;z-index:5}#hsL .hs{box-sizing:border-box;pointer-events:auto}#hsL .cursor{pointer-events:none}.frame{max-height:none}',
'.hs{cursor:help}.hs:hover{box-shadow:0 0 0 3px rgba(255,255,255,.85),0 0 16px rgba(229,57,53,.75)}',
'.hs:hover::before{content:"ⓘ Klik untuk lihat isian";position:absolute;left:50%;top:100%;transform:translate(-50%,6px);background:#0b2a4a;color:#fff;font:600 11px/1 Segoe UI,Arial;padding:5px 8px;border-radius:6px;white-space:nowrap;z-index:9;pointer-events:none;box-shadow:0 4px 10px rgba(0,0,0,.25)}',
'.app.wide .hs{border-color:#1e6bff}.app.wide .hs .b{background:#1e6bff}.app.wide .hs.pulse::after{border-color:#1e6bff}.app.wide .hs:hover{box-shadow:0 0 0 3px rgba(255,255,255,.85),0 0 16px rgba(30,107,255,.8)}',
/* pop up isian */
'.nxPop{position:fixed;z-index:80;width:400px;max-width:calc(100vw - 20px);max-height:min(70vh,560px);overflow:auto;background:#fff;border-radius:14px;box-shadow:0 18px 50px rgba(6,24,44,.35);border:1px solid #cfdcea;font:13px/1.45 Segoe UI,Roboto,Arial,sans-serif;color:#1d2733;animation:nxIn .2s ease-out}',
'@keyframes nxIn{from{opacity:0;transform:translateY(6px) scale(.97)}to{opacity:1;transform:none}}',
'.nxPop .hd{position:sticky;top:0;background:linear-gradient(100deg,#0b2a4a,#1f5bd6);color:#fff;padding:10px 38px 10px 14px;border-radius:14px 14px 0 0;font-weight:700}',
'.nxPop .hd small{display:block;font-weight:400;opacity:.85;font-size:11.5px;margin-top:2px}',
'.nxPop .x{position:absolute;right:8px;top:8px;width:24px;height:24px;border-radius:50%;border:0;background:rgba(255,255,255,.18);color:#fff;font-size:14px;cursor:pointer}',
'.nxPop .bd{padding:10px 14px 4px}.nxPop .fld{border:1px solid #e3e9f0;border-radius:10px;padding:9px 11px;margin-bottom:9px;background:#fbfcfe}',
'.nxPop .fn{font-weight:700;color:#0b2a4a;display:flex;gap:6px;align-items:center;flex-wrap:wrap}',
'.nxPop .ty{font:700 10.5px/1 Segoe UI,Arial;padding:4px 7px;border-radius:20px;text-transform:uppercase;letter-spacing:.03em}',
'.ty.dropdown,.ty.radio{background:#e6f0ff;color:#1d4ed8}.ty.lookup{background:#efe7ff;color:#6d28d9}.ty.free{background:#fff4e0;color:#b45309}.ty.number{background:#e7f8ee;color:#15803d}.ty.date{background:#e8f7fb;color:#0e7490}.ty.upload{background:#fdeaea;color:#b91c1c}.ty.check{background:#eef2f6;color:#334155}.ty.auto{background:#f1f5f9;color:#64748b}.ty.otp,.ty.secret{background:#fde68a;color:#78350f}.ty.button{background:#e2e8f0;color:#0f172a}',
'.nxPop .op{display:flex;flex-wrap:wrap;gap:5px;margin-top:7px}.nxPop .op span{background:#fff;border:1px solid #c9d7e6;border-radius:7px;padding:3px 8px;font-size:12px}.nxPop .op b{flex-basis:100%;font-size:11px;color:#5f6b7a;margin-top:4px}.nxPop .op.long{max-height:170px;overflow:auto;padding-right:4px}.nxPop .cnt{margin-left:auto;font-size:11px;color:#5f6b7a;font-weight:600}.nxPop .flt{width:100%;margin-top:7px;border:1px solid #c9d7e6;border-radius:7px;padding:5px 8px;font:12px Segoe UI,Arial}',
'.nxPop .nt{color:#5f6b7a;font-size:12px;margin-top:6px}.nxPop .ft{position:sticky;bottom:0;background:#f6f9fc;border-top:1px solid #e3e9f0;padding:9px 14px;display:flex;gap:8px;align-items:center}',
'.nxPop .ft{flex-wrap:wrap;justify-content:flex-end}.nxPop .ft .m{flex-basis:100%;color:#5f6b7a;font-size:11.5px}.nxPop .ft button{border:0;border-radius:8px;padding:7px 12px;font-weight:700;cursor:pointer}.nxPop .go{background:#1f5bd6;color:#fff}.nxPop .cl{background:#e9eef5;color:#1d2733}',
'.nxPop .tip{margin:2px 0 8px;background:#fffbea;border-left:4px solid #f59e0b;border-radius:8px;padding:7px 10px;font-size:12px}',
'#nxScr{position:absolute;left:10px;top:10px;z-index:7;background:rgba(11,42,74,.88);color:#fff;border:0;border-radius:18px;padding:6px 12px;font:600 12px Segoe UI,Arial;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.25)}#nxScr:hover{background:#1f5bd6}',
/* spanduk approval */
'.nxPlane{position:absolute;top:8px;left:0;z-index:8;display:flex;align-items:center;pointer-events:auto;cursor:pointer;animation:nxFly 16s linear forwards;filter:drop-shadow(0 4px 8px rgba(0,0,0,.25))}',
'@keyframes nxFly{0%{transform:translateX(calc(-100% - 40px))}100%{transform:translateX(calc(100vw + 40px))}}',
'.nxPlane .ban{background:linear-gradient(180deg,#fffdf5,#fff3cf);color:#0b2a4a;border:2px solid #f59e0b;border-radius:4px;padding:6px 14px;font:700 12.5px/1.3 Segoe UI,Arial;white-space:nowrap;animation:nxWave 1.2s ease-in-out infinite;transform-origin:right center}',
'@keyframes nxWave{0%,100%{transform:skewY(-1.5deg)}50%{transform:skewY(1.5deg)}}',
'.nxPlane .rope{width:34px;height:2px;background:repeating-linear-gradient(90deg,#64748b 0 5px,transparent 5px 8px)}.nxPlane .pl{font-size:30px;transform:scaleX(1)}',
'#nxApprChip{position:absolute;right:10px;top:10px;z-index:7;background:#fff7e0;color:#7c4a03;border:1px solid #f59e0b;border-radius:18px;padding:5px 11px;font:700 12px Segoe UI,Arial;cursor:pointer;box-shadow:0 4px 10px rgba(0,0,0,.15)}',
'.nxTbl{width:100%;border-collapse:collapse;font-size:12px;margin:4px 0 8px}.nxTbl th{background:#0b2a4a;color:#fff;text-align:left;padding:5px 6px}.nxTbl td{border-bottom:1px solid #e3e9f0;padding:5px 6px;vertical-align:top}',
/* langit */
'.nxSky{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;transition:background 2s}',
'.nxSky .moon{position:absolute;right:7%;top:8%;width:58px;height:58px;border-radius:50%;background:radial-gradient(circle at 38% 38%,#fffef4 0 45%,#f4ecc8 70%,#e6d9a2 100%);box-shadow:0 0 40px 12px rgba(255,248,214,.35);transition:opacity 2s}',
'.nxSky .moon::after{content:"";position:absolute;left:30%;top:52%;width:9px;height:9px;border-radius:50%;background:rgba(200,188,140,.45);box-shadow:16px -18px 0 -2px rgba(200,188,140,.35),20px 8px 0 -3px rgba(200,188,140,.3)}',
'.nxSky .stars{position:absolute;inset:0;background-image:radial-gradient(1.5px 1.5px at 12% 18%,#fff 50%,transparent 51%),radial-gradient(1px 1px at 28% 8%,#fff 50%,transparent 51%),radial-gradient(1.5px 1.5px at 44% 22%,#fff 50%,transparent 51%),radial-gradient(1px 1px at 63% 12%,#fff 50%,transparent 51%),radial-gradient(1.5px 1.5px at 74% 30%,#fff 50%,transparent 51%),radial-gradient(1px 1px at 86% 6%,#fff 50%,transparent 51%),radial-gradient(1px 1px at 6% 34%,#fff 50%,transparent 51%),radial-gradient(1.2px 1.2px at 55% 36%,#fff 50%,transparent 51%);animation:nxTw 4s ease-in-out infinite alternate;transition:opacity 2s}',
'@keyframes nxTw{from{filter:brightness(.7)}to{filter:brightness(1.3)}}',
'.nxSky .cl{position:absolute;height:34px;border-radius:40px;background:#fff;opacity:.85;filter:blur(1px);animation:nxCl linear infinite}',
'.nxSky .cl::before,.nxSky .cl::after{content:"";position:absolute;background:inherit;border-radius:50%}.nxSky .cl::before{width:46%;height:150%;left:14%;top:-60%}.nxSky .cl::after{width:36%;height:120%;right:14%;top:-40%}',
'@keyframes nxCl{from{transform:translateX(-30vw)}to{transform:translateX(130vw)}}',
/* kembang api + atribut maskot */
'#nxFw{position:fixed;inset:0;z-index:90;pointer-events:none}',
'#nrt .nxAcc{position:absolute;z-index:3;pointer-events:none}',
'#nrt .nxHat{left:19px;top:-9px;width:42px}#nrt .nxTrp{left:56px;top:34px;font-size:26px;transform-origin:left center;animation:nxTr 1.1s ease-in-out infinite}',
'@keyframes nxTr{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(6deg) scale(1.08)}}',
'.nxToast{position:fixed;left:50%;top:76px;transform:translateX(-50%);z-index:91;background:linear-gradient(100deg,#b91c1c,#f59e0b);color:#fff;padding:10px 20px;border-radius:30px;font:700 15px Segoe UI,Arial;box-shadow:0 10px 30px rgba(0,0,0,.3);animation:nxIn .4s}',
'.nxToast.ny{background:linear-gradient(100deg,#1d4ed8,#7c3aed,#db2777)}'
].join('\n');document.head.appendChild(css);

/* ---------- 0) BoxFit (kotak selalu menempel pada gambar) ---------- */
if(!window.GUIDE_BOXFIT){try{
 var fitImg=function(){var st=$i('stage'),im=$i('img');if(!st||!im||!im.naturalWidth)return;var cs=getComputedStyle(st);
  var aw=st.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),ah=st.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom);
  if(aw<50||ah<50)return;var s=Math.min(aw/im.naturalWidth,ah/im.naturalHeight,1.5);
  im.style.maxWidth='none';im.style.maxHeight='none';im.style.width=Math.floor(im.naturalWidth*s)+'px';im.style.height=Math.floor(im.naturalHeight*s)+'px';syncL()};
 var layer=function(){var fr=$i('frame'),L=$i('hsL');if(!L){L=document.createElement('div');L.id='hsL'}if(L.parentNode!==fr)fr.appendChild(L);return L};
 var syncL=function(){var im=$i('img'),L=$i('hsL');if(!im||!L)return;L.style.left=im.offsetLeft+'px';L.style.top=im.offsetTop+'px';L.style.width=im.offsetWidth+'px';L.style.height=im.offsetHeight+'px'};
 window.placeHs=function(s){var fr=$i('frame');fr.querySelectorAll('.hs,.cursor').forEach(function(e){e.remove()});var L=layer();syncL();
  (s.acts||[]).forEach(function(a,k){if(!a.b)return;var d=document.createElement('div');d.className='hs';d.dataset.k=k;var x=a.b[0],y=a.b[1],w=a.b[2],h=a.b[3];
   d.style.left='calc('+x+'% - 3px)';d.style.top='calc('+y+'% - 3px)';d.style.width='calc('+w+'% + 6px)';d.style.height='calc('+h+'% + 6px)';
   d.innerHTML='<span class="b">'+(k+1)+'</span>';L.appendChild(d);setTimeout(function(){d.classList.add('show')},250+k*350)});
  var c=document.createElement('div');c.className='cursor';c.innerHTML='<svg viewBox="0 0 24 24" width="26" height="26"><path d="M3 2l7 19 2.6-7.4L20 11z" fill="#fff" stroke="#111" stroke-width="1.5"/></svg>';
  c.style.left='50%';c.style.top='105%';L.appendChild(c);
  if((s.acts||[]).some(function(a){return a.b})&&!G('voiceOn')()){G('(function(){actIdx=0})')();setTimeout(function(){G('runActs')()},600)}};
 var im0=$i('img');im0.addEventListener('load',fitImg);window.addEventListener('resize',fitImg);
 if(window.ResizeObserver)new ResizeObserver(fitImg).observe($i('stage'));
 var wb=$i('wideBtn');if(wb)wb.addEventListener('click',function(){setTimeout(fitImg,60)});
 setTimeout(fitImg,300);window.GUIDE_BOXFIT=true;
}catch(e){console.warn('BoxFit gagal',e)}}

/* ---------- helper state player ---------- */
function P(){return {S:G('S'),i:G('i'),playing:G('playing'),started:G('started'),FL:G('FL')}}
function plain(h){var d=document.createElement('div');d.innerHTML=h||'';return (d.textContent||'').replace(/\s+/g,' ').trim()}

/* ---------- 2/3) lacak langkah aktif + speak yang bisa dilanjutkan ---------- */
var _focus=G('focusAct');
window.focusAct=function(k,hover){if(!hover)NX.cur=k;return _focus(k,hover)};
var _render=G('render');
window.render=function(){NX.cur=-1;closePop();if(NX.res&&NX.res.i!==G('i'))NX.res=null;NX.sp=null;var r=_render.apply(this,arguments);try{afterRender()}catch(e){console.warn(e)}return r};
var _speak=G('speak');
function loginOpen(){return !!document.querySelector('.login')}
window.speak=function(s){
 var st=P();
 if(!st.started)return _speak(s);
 /* (1) kartu "Login sebagai…" tampil & belum diputar → tunggu Mulai */
 if(loginOpen()&&!st.playing){G('vcancel')();NX.pend=true;return}
 var r=NX.res;NX.res=null;
 if(r&&r.i===st.i&&st.S[st.i]===s)return speakFrom(s,r.seg||0,r.off||0,r.typ);
 return speakFrom(s,0,0)};
/* posisi bicara terakhir: segmen + detik audio / karakter TTS */
function capture(){var st=P();var sp=NX.sp;if(!sp||sp.i!==st.i||sp.s!==st.S[st.i])return {i:st.i,seg:NX.cur>=0?NX.cur+1:0,off:0};
 var off=0,typ=sp.typ;
 if(typ==='au'){var A=G('AU');off=A?Math.max(0,(A.currentTime||0)-0.35):0}
 else{off=sp.char||0;if(!sp.gotB&&sp.t0){var el=(performance.now()-sp.t0)/1000;off=Math.max(off,sp.cbase+Math.floor(el*12.5*(sp.rate||1)))}}
 return {i:st.i,seg:sp.k,off:off,typ:typ}}
function speakFrom(s,k0,off0,typ0){
 var vc=G('vcancel'),voiceOn=G('voiceOn');vc();if(!voiceOn())return;
 var tok=G('++spkToken');
 var segs=(s.vo&&s.vo.length)?s.vo:[s.narr].concat((s.acts||[]).map(function(a){return a.t}));
 var nA=(s.acts||[]).length;G('stopActs')();
 var AUV=G('AUV'),VOICES=G('VOICES')||[];var au=(AUV&&s.au&&s.au[AUV])||null;var tts=window.speechSynthesis&&VOICES.length;
 if(!au&&!tts)return;
 var curI=G('i');
 var play=function(k,off){if(tok!==G('spkToken'))return;
  if(k>=segs.length){NX.sp=null;if(G('playing')){G('timer=setTimeout(()=>{const o=i;step(1);if(i===o)togglePlay(false)},900/SPD)')}return}
  if(k>=1&&k<=nA)window.focusAct(k-1);else if(k===0)NX.cur=-1;
  var src=au&&au[k];
  if(src){var A=G('AU');if(!A){A=new Audio();G('(function(a){AU=a})')(A)}A.onended=null;A.src=src;A.preservesPitch=true;A.playbackRate=G('VRATE[SPD]');
   NX.sp={i:curI,s:s,k:k,typ:'au'};
   A.onended=function(){if(tok===G('spkToken'))setTimeout(function(){play(k+1,0)},220/G('SPD'))};
   var go=function(){if(off&&typ0!=='tts'){try{A.currentTime=off}catch(e){}}A.play().catch(function(){if(tok===G('spkToken'))setTimeout(function(){play(k+1,0)},1200)})};
   if(off&&A.readyState<1){A.addEventListener('loadedmetadata',function f(){A.removeEventListener('loadedmetadata',f);go()})}else go()}
  else if(tts){var full=G('say')(segs[k]);var start=0;
   if(off&&typ0!=='au'&&off<full.length-3){start=full.lastIndexOf(' ',Math.min(off,full.length-1));if(start<0)start=0;else start+=1}
   var txt=full.slice(start);var us=G('spkChunks')(txt,s.app);
   NX.sp={i:curI,s:s,k:k,typ:'tts',char:start,cbase:start,gotB:false,t0:0,rate:(us[0]&&us[0].rate)||1};
   var ptr=0;us.forEach(function(u){var ci=txt.indexOf(u.text,ptr);if(ci<0)ci=ptr;var base=start+ci;ptr=ci+u.text.length;
    u.onstart=function(){if(NX.sp&&NX.sp.k===k){NX.sp.cbase=base;NX.sp.char=base;NX.sp.t0=performance.now();NX.sp.rate=u.rate||1}};
    u.onboundary=function(e){if(NX.sp&&NX.sp.k===k&&typeof e.charIndex==='number'){NX.sp.char=base+e.charIndex;NX.sp.gotB=true}}});
   us[us.length-1].onend=function(){if(tok===G('spkToken'))play(k+1,0)};us.forEach(function(u){speechSynthesis.speak(u)})}
  else play(k+1,0)};
 play(k0||0,off0||0)}
/* (1) tombol Mulai pada kartu login = mulai memutar */
var _showLogin=G('showLogin');
window.showLogin=function(s,r){var out=_showLogin.apply(this,arguments);var b=document.querySelector('.login button');
 if(b){b.textContent='Mulai ▶';b.onclick=function(){var d=b.closest('.login');if(d)d.remove();NX.pend=false;if(!G('playing'))G('togglePlay')(true);else G('speak')(G('S')[G('i')])}}
 return out};
/* jeda dengan titik lanjut */
function pauseHere(){var st=P();if(!st.started)return;
 if(!NX.res)NX.res=capture();
 if(st.playing)G('togglePlay')(false);
 try{G('vcancel')();G('spkToken++')}catch(e){}
 try{var nb=document.querySelector('#nrt .nbub');if(nb&&!NX.tipOn)nb.classList.remove('on')}catch(e){}}
NX.pause=pauseHere;
var _toggle=G('togglePlay');
window.togglePlay=function(v){var will=(v===undefined||v===null)?!G('playing'):v;
 if(!will&&G('playing')&&!NX.res){NX.res=capture()}
 if(will){closePop();var l=document.querySelector('.login');if(l&&G('started'))l.remove()}
 return _toggle(v)};

/* ---------- 2) pop up isian ---------- */
function matchFields(text,app,ctx){var out=[];ctx=ctx||'';
 KB.forEach(function(e,ix){if(e[1]!=='*'&&e[1]!==app)return;if(e[6]&&!e[6].test(ctx))return;var m=e[0].exec(text);if(m)out.push({e:e,at:m.index,len:m[0].length,pr:e[6]?1:0,ix:ix})});
 out.sort(function(a,b){return b.len-a.len||b.pr-a.pr||a.ix-b.ix});
 var acc=[],seen={};out.forEach(function(o){var key=o.e[2].replace(/ \(.*\)$/,'');if(seen[key])return;if(acc.some(function(a){return o.at<a.at+a.len&&a.at<o.at+o.len}))return;acc.push(o);seen[key]=1});
 acc.sort(function(a,b){return a.at-b.at});return acc.slice(0,5).map(function(o){return o.e})}
function verbType(t){if(/^\s*(klik|tekan)\b/i.test(t))return 'button';if(/\bunggah|upload|seret\b/i.test(t))return 'upload';if(/\bcentang\b/i.test(t))return 'check';if(/\bpilih\b/i.test(t))return 'dropdown';if(/\b(isi|ketik|tulis)\b/i.test(t))return 'free';return null}
var TYL={dropdown:'Dropdown',radio:'Pilihan',lookup:'Cari & pilih',free:'Free text',number:'Angka',date:'Tanggal',upload:'Unggah file',check:'Centang',auto:'Otomatis',otp:'Kode OTP',secret:'Rahasia',button:'Tombol aksi'};
function fieldHTML(e){var o='<div class="fld"><div class="fn">'+e[2]+' <span class="ty '+e[3]+'">'+TYL[e[3]]+'</span>'+(e[4]&&e[4].length>3?'<span class="cnt">'+e[4].filter(function(x){return !/^—/.test(x)}).length+' pilihan</span>':'')+'</div>';
 if(e[4]&&e[4].length){if(e[4].length>10)o+='<input class="flt" placeholder="🔎 Cari pilihan…">';o+='<div class="op'+(e[4].length>10?' long':'')+'">'+e[4].map(function(x){return /^—/.test(x)?'<b>'+x.replace(/—/g,'').trim()+'</b>':'<span>'+x+'</span>'}).join('')+'</div>'}
 else if(e[3]==='free')o+='<div class="op"><span>✍ Free text – bebas diketik</span></div>';
 else if(e[3]==='lookup')o+='<div class="op"><span>🔍 Cari & pilih dari master data</span></div>';
 if(e[5])o+='<div class="nt">'+e[5]+'</div>';return o+'</div>'}
function closePop(){document.querySelectorAll('.nxPop').forEach(function(p){p.remove()});NX.tipOn=false}
var TIPS={
 free:['Kolom ini free text, ketik sesuai dokumen ya.','Isinya bebas, tapi samakan dengan dokumen sumber supaya tidak dikembalikan.','Free text! Tulis singkat dan jelas.'],
 dropdown:['Ini dropdown, tinggal pilih dari daftar. Tidak perlu mengetik.','Pilih salah satu dari daftar ya, isinya mengikuti master data.'],
 radio:['Pilih salah satu opsi yang sesuai.'],
 lookup:['Ketik sebagian nama, lalu pilih dari hasil pencarian.','Data ini diambil dari master, jadi cari dan pilih ya.'],
 number:['Isi angka saja, tanpa titik atau Rp. Sistem yang memformat.','Kolom angka. Cek lagi jumlah nolnya ya!'],
 date:['Pilih tanggal dari kalender.','Perhatikan tanggalnya, harus di periode yang masih terbuka.'],
 upload:['Siapkan file PDF atau JPG, perhatikan batas ukurannya.','Pastikan scan-nya terbaca jelas sebelum diunggah.'],
 check:['Cukup dicentang bila kondisinya sesuai.'],
 auto:['Kolom ini terisi otomatis, tidak perlu diubah.'],
 otp:['Kode OTP ada di email, 5 digit angka. Jangan dibagikan ke siapa pun ya.'],
 secret:['Password diisi sendiri dan jangan dibagikan ya.'],
 button:['Ini tombol aksi. Pastikan isian sebelumnya sudah lengkap sebelum diklik.','Sebelum klik, cek lagi datanya ya.']};
function R(a){return a[Math.floor(Math.random()*a.length)]}
function mascotTip(txt){try{var w=$i('nrt');if(!w||w.classList.contains('off'))return false;
  var useVoice=Math.random()<.4&&window.NARATOR_PHRASES&&window.NARATOR_DEBUG&&window.NARATOR_DEBUG.say;
  if(useVoice){window.NARATOR_PHRASES.nxtip=[txt];if(window.NARATOR_DEBUG.say('nxtip',true))return true}
  var b=w.querySelector('.nbub');if(!b)return false;b.textContent=txt;b.classList.add('on');NX.tipOn=true;clearTimeout(NX.tipT);NX.tipT=setTimeout(function(){b.classList.remove('on');NX.tipOn=false},Math.max(3200,txt.length*80));return true}catch(e){return false}}
function popAt(el,title,sub,body,tip){closePop();var p=document.createElement('div');p.className='nxPop';
 p.innerHTML='<div class="hd">'+title+(sub?'<small>'+sub+'</small>':'')+'<button class="x" title="Tutup">✕</button></div><div class="bd">'+(tip?'<div class="tip">💡 '+tip+'</div>':'')+body+'</div>'+
 '<div class="ft"><span class="m">⏸ Guide dijeda. Klik <b>Lanjutkan</b> atau <b>▶ Putar</b> untuk melanjutkan dari langkah ini.</span><button class="cl">Tutup</button><button class="go">▶ Lanjutkan</button></div>';
 document.body.appendChild(p);
 var r=el.getBoundingClientRect(),W=p.offsetWidth,H=p.offsetHeight,vw=innerWidth,vh=innerHeight;
 var x=r.right+12,y=r.top;if(x+W>vw-8)x=r.left-W-12;if(x<8)x=Math.min(vw-W-8,Math.max(8,r.left));if(x<8)x=8;
 if(r.left-W-12<8&&r.right+12+W>vw-8){y=r.bottom+10;if(y+H>vh-8)y=Math.max(8,r.top-H-10)}
 y=Math.max(8,Math.min(y,vh-H-8));p.style.left=x+'px';p.style.top=y+'px';
 p.querySelector('.x').onclick=p.querySelector('.cl').onclick=function(){closePop()};
 p.querySelector('.go').onclick=function(){closePop();G('togglePlay')(true)};
 p.querySelectorAll('.flt').forEach(function(inp){inp.oninput=function(){var q=inp.value.toLowerCase();inp.nextElementSibling.querySelectorAll('span').forEach(function(sp){sp.style.display=sp.textContent.toLowerCase().indexOf(q)>=0?'':'none'})}});return p}
function actInfo(s,k){var a=(s.acts||[])[k];if(!a)return null;var t=plain(a.t);
 var ctx=s.title+' '+plain(s.narr);var f=matchFields(t,s.app,ctx);var vt=verbType(t);
 if(!f.length){if(vt==='button'||!vt)f=[[null,s.app,'Aksi pada layar','button',null,t]];else f=[[null,s.app,'Isian pada langkah ini',vt,null,t]]}
 else if(/^\s*(klik|buka|cek|lihat|perhatikan|tekan)\b/i.test(t)&&!/\b(isi|pilih|ketik|centang|unggah)\b/i.test(t))f=[[null,s.app,'Aksi pada layar','button',null,t]].concat(f.slice(0,3));
 return {t:t,f:f}}
function openAct(k,el){var st=P();var s=st.S[st.i];pauseHere();var inf=actInfo(s,k);if(!inf)return;
 var tip=R(TIPS[inf.f[0][3]]||TIPS.free);
 popAt(el,'<span style="background:#e53935;border-radius:50%;padding:0 7px;margin-right:6px">'+(k+1)+'</span>'+s.app+' · Isian & pilihan',inf.t,inf.f.map(fieldHTML).join(''),mascotTip(tip)?'':tip)}
function screenFields(s){var t=[s.title,plain(s.narr)].concat((s.acts||[]).map(function(a){return plain(a.t)})).join(' · ');
 var ctx=s.title+' '+plain(s.narr);var list=matchFields(t,s.app,ctx);
 /* matchFields membatasi 4: ambil semua per act lalu gabung */
 var all=[],seen={};(s.acts||[]).forEach(function(a){matchFields(plain(a.t),s.app,ctx).forEach(function(e){if(!seen[e[2]]){seen[e[2]]=1;all.push(e)}})});
 list.forEach(function(e){if(!seen[e[2]]){seen[e[2]]=1;all.push(e)}});
 EXTRA.forEach(function(x){if(x[1]!==s.app||!x[0].test(s.title))return;x[2].forEach(function(key){var e=KB.find(function(k){return (k[1]===s.app||k[1]==='*')&&(!k[6]||k[6].test(ctx))&&k[0].test(key)});if(e&&!seen[e[2]]){seen[e[2]]=1;all.push(e)}})});
 return all}
function openScreen(el){var st=P();var s=st.S[st.i];pauseHere();var f=screenFields(s);
 var body=f.length?f.map(fieldHTML).join(''):'<div class="fld">Layar ini tidak memiliki isian; cukup ikuti tombol pada langkah.</div>';
 var tip=f.length?'Ada '+f.length+' kolom yang umum diisi di layar ini.':'';
 popAt(el,'📋 Isian di layar ini',s.title,body,mascotTip(tip||'Layar ini cukup dibaca dan klik tombol ya.')?'':tip)}
window.NXT={match:matchFields,screen:function(s){return screenFields(s)}};
document.addEventListener('click',function(e){var h=e.target.closest&&e.target.closest('.hs');if(!h)return;
 e.preventDefault();e.stopPropagation();openAct(+h.dataset.k,h)},true);
document.addEventListener('dblclick',function(e){var h=e.target.closest&&e.target.closest('.hs');if(h){e.preventDefault();e.stopPropagation()}},true);
document.addEventListener('keydown',function(e){if(e.key==='Escape')closePop()});

/* ---------- 4) info approval ---------- */
function tb(rows){return '<table class="nxTbl"><tr><th>Nilai</th><th>Urutan approval (✍ = penandatangan)</th></tr>'+rows.map(function(r){return '<tr><td><b>'+r[0]+'</b></td><td>'+r[1].split('|').map(function(x,i){return (i+1)+'. '+x}).join('<br>')+'</td></tr>'}).join('')+'</table>'}
var RULES='<div class="nt">Aturan analisa: nilai &gt;Rp100 juta wajib analisa risiko (LAMR) · s.d. Rp3 miliar verifikasi LK cukup Call/WhatsApp, &gt;Rp3 miliar wajib Visit (OTS) · Pejabat ditentukan otomatis dari <b>Setup Kewenangan Approval</b> (tidak dipilih manual) dan tugas muncul berurutan di Notifikasi → Approvals.</div>';
var T={
 sbK:tb([['s.d. Rp300 juta','Kabag. Manajemen Risiko|Kabag. Penjaminan Non Bank ✍'],['&gt;Rp300 juta – Rp1 miliar','Kabag. Manajemen Risiko|Kabag. Penjaminan Non Bank ✍|Kadiv. Manajemen Risiko dan Kepatuhan|Kadiv. Penjaminan Non Bank ✍'],['&gt;Rp1 – Rp5 miliar','Kabag. Manajemen Risiko|Kabag. Penjaminan Non Bank|Kabag. Kepatuhan dan Legal|Kadiv. Manajemen Risiko dan Kepatuhan|Kadiv. Penjaminan Non Bank ✍|Direktur Bisnis ✍|Direktur Manajemen Risiko dan Kepatuhan'],['&gt;Rp5 miliar','Kabag. Manajemen Risiko|Kabag. Penjaminan Non Bank|Kabag. Kepatuhan dan Legal|Kadiv. Manajemen Risiko dan Kepatuhan|Kadiv. Penjaminan Non Bank|Direktur Bisnis ✍|Direktur Manajemen Risiko dan Kepatuhan|Direktur Utama ✍']]),
 sbS:tb([['s.d. Rp300 juta','Kabag. Manajemen Risiko UUS|Kabag. Unit Usaha Syariah ✍'],['&gt;Rp300 juta – Rp1 miliar','Kabag. Manajemen Risiko UUS|Kabag. Unit Usaha Syariah ✍|Kadiv. Manajemen Risiko dan Kepatuhan UUS|Kadiv. Unit Usaha Syariah ✍'],['&gt;Rp1 – Rp5 miliar','Kabag. MR UUS|Kabag. UUS|Kabag. Kepatuhan dan Legal UUS|Kadiv. MR dan Kepatuhan UUS|Kadiv. UUS ✍|Direktur UUS ✍|Direktur MR dan Kepatuhan UUS'],['&gt;Rp5 miliar','Kabag. MR UUS|Kabag. UUS|Kabag. Kepatuhan dan Legal UUS|Kadiv. MR dan Kepatuhan UUS|Kadiv. UUS|Direktur UUS ✍|Direktur MR dan Kepatuhan UUS|Direktur Utama UUS ✍']]),
 cbK:tb([['s.d. Rp1 miliar','Kadiv. Penjaminan Non Bank ✍'],['&gt;Rp1 – Rp5 miliar','Direktur Bisnis ✍'],['&gt;Rp5 miliar','Direktur Bisnis ✍|Direktur Utama ✍']]),
 cbS:tb([['s.d. Rp1 miliar','Kadiv. Unit Usaha Syariah ✍'],['&gt;Rp1 – Rp5 miliar','Direktur Unit Usaha Syariah ✍'],['&gt;Rp5 miliar','Direktur UUS ✍|Direktur Utama UUS ✍']]),
 klK:tb([['s.d. Rp100 juta','Kabag. Klaim|Kadiv. Klaim dan Subrogasi ✍'],['&gt;Rp100 juta – Rp1 miliar','Kabag. Klaim|Kadiv. Klaim dan Subrogasi|Direktur Operasional ✍'],['&gt;Rp1 miliar','Kabag. Klaim|Kadiv. Klaim dan Subrogasi|Kadiv. Keuangan dan IT|Kadiv. Manajemen Risiko dan Kepatuhan|Direktur Keuangan|Direktur Manajemen Risiko dan Kepatuhan|Direktur Bisnis|Direktur Operasional ✍|Direktur Utama ✍']]),
 klS:tb([['s.d. Rp100 juta','Kabag. Klaim UUS|Kadiv. Klaim dan Subrogasi UUS ✍'],['&gt;Rp100 juta – Rp1 miliar','Kabag. Klaim UUS|Kadiv. Klaim dan Subrogasi UUS|Direktur Operasional UUS ✍'],['&gt;Rp1 miliar','Kabag. Klaim UUS|Kadiv. K&amp;S UUS|Kadiv. Keuangan dan IT UUS|Kadiv. MR dan Kepatuhan UUS|Direktur Keuangan UUS|Direktur MR dan Kepatuhan UUS|Direktur UUS|Direktur Operasional UUS ✍|Direktur Utama UUS ✍']])};
var APPR={
 sbK:{ban:'Approval Surety Bond berdasar nilai bond: ≤Rp300 jt Kabag MR → Kabag PNB  •  ≤Rp1 M + Kadiv MR&K → Kadiv PNB  •  ≤Rp5 M + Kabag Legal, Direktur Bisnis & Dir. MR&K  •  >Rp5 M + Direktur Utama',title:'Jenjang approval Surety Bond Konvensional',body:T.sbK+RULES,tip:'Di atas Rp1 miliar, Kabag Kepatuhan dan Legal ikut menyetujui ya.'},
 sbS:{ban:'Approval Surety Bond Syariah: ≤Rp300 jt Kabag MR UUS → Kabag UUS  •  ≤Rp1 M + Kadiv MR&K UUS → Kadiv UUS  •  ≤Rp5 M + Legal UUS & Direktur UUS  •  >Rp5 M + Direktur Utama UUS',title:'Jenjang approval Surety Bond Syariah',body:T.sbS+RULES,tip:'Alur syariah memakai pejabat Unit Usaha Syariah.'},
 cbK:{ban:'Approval Customs Bond berdasar nilai penjaminan: ≤Rp1 M Kadiv Penjaminan Non Bank  •  ≤Rp5 M Direktur Bisnis  •  >Rp5 M Direktur Bisnis + Direktur Utama',title:'Jenjang approval Customs Bond Konvensional',body:T.cbK+RULES,tip:'Customs Bond s.d. Rp1 miliar cukup diputus Kadiv Penjaminan Non Bank.'},
 cbS:{ban:'Approval Customs Bond Syariah: ≤Rp1 M Kadiv UUS  •  ≤Rp5 M Direktur UUS  •  >Rp5 M Direktur UUS + Direktur Utama UUS',title:'Jenjang approval Customs Bond Syariah',body:T.cbS+RULES,tip:'Customs Bond Syariah diputus pejabat Unit Usaha Syariah.'},
 claim:{ban:'Approval klaim berdasar nilai klaim disetujui: ≤Rp100 jt Kabag Klaim → Kadiv K&S  •  ≤Rp1 M + Direktur Operasional  •  >Rp1 M sampai Direktur Utama (9 level)',title:'Jenjang approval klaim',body:'<b>Konvensional</b>'+T.klK+'<b>Syariah</b>'+T.klS+'<div class="nt">Nilai disetujui = nilai terkecil antara pengajuan klaim dan baki debet/plafon. Setelah disetujui, pembayaran klaim diteruskan ke FMS (Payment Out) dengan Group Cashflow wajib.</div>',tip:'Makin besar nilai klaim, makin panjang jenjang approvalnya.'},
 subro:{ban:'Approval subrogasi & schedule penagihan mengikuti Setup Kewenangan Approval: Staf Subrogasi → Kabag → Kadiv Klaim dan Subrogasi',title:'Jenjang approval subrogasi',body:'<table class="nxTbl"><tr><th>Level</th><th>Peran</th></tr><tr><td>1</td><td>Staf Subrogasi – mengajukan penerimaan/schedule penagihan</td></tr><tr><td>2</td><td>Kabag Klaim/Subrogasi</td></tr><tr><td>3</td><td>Kadiv Klaim dan Subrogasi</td></tr></table>',tip:'Penagihan subrogasi dicatat per jadwal ya.'},
 mp:{ban:'Approval di Portal Admin: 1 tingkat oleh Admin Jamkrida  •  komentar wajib bila "Perlu Ditinjau"  •  setelah Approve, data tersinkron ke Core lalu approval berjenjang sesuai nilai',title:'Approval Admin Jamkrida (Mitra Portal)',body:'<div class="fld">Permohonan dari mitra diperiksa <b>Admin Jamkrida</b> (1 tingkat). Bila ada alasan <i>Perlu Ditinjau</i> (mis. principal punya klaim berjalan), komentar wajib diisi. Setelah Approve, <b>Status Sync Core</b> menjadi tersinkron dan proses lanjut di Core.</div><b>Lanjutan di Core – Surety Bond Konvensional</b>'+T.sbK,tip:'Setelah Admin approve, permohonan lanjut ke Core ya.'},
 fms:{ban:'Approval dokumen keuangan: ≤Rp5 jt Kabag  •  >Rp5–50 jt Kadiv  •  >Rp50–100 jt Direktur sesuai bidang  •  >Rp100 jt Direktur Utama',title:'Jenjang approval dokumen keuangan (FMS)',body:'<table class="nxTbl"><tr><th>Nominal</th><th>Pemutus</th></tr><tr><td>s.d. Rp5 juta</td><td>Kabag</td></tr><tr><td>&gt;Rp5 – 50 juta</td><td>Kadiv</td></tr><tr><td>&gt;Rp50 – 100 juta</td><td>Direktur sesuai bidang (Keuangan / Bisnis / IT)</td></tr><tr><td>&gt;Rp100 juta</td><td>Direktur Utama</td></tr></table><div class="nt">Berlaku untuk pengajuan anggaran, invoice vendor (AP), OPEX dan CAPEX sesuai matriks kewenangan keuangan. Dokumen di periode Closed tidak dapat diproses.</div>',tip:'Makin besar nominalnya, makin tinggi pejabat pemutusnya.'}};
var APRX=/approv|otorisasi|pemutus|persetujuan|grant the approval|legal review|komite|kabag|kadiv|direktur|berita acara/i;
function apprKind(s){var fl=(P().FL||{}).id||'';var t=s.title+' '+plain(s.narr);if(!APRX.test(t))return null;
 if(/claim/.test(fl))return 'claim';if(/subro/.test(fl))return 'subro';if(s.app==='FMS')return 'fms';if(s.app==='MP')return 'mp';if(s.app==='Core'){var sy=/syariah/.test(fl);if(/^cb/.test(fl))return sy?'cbS':'cbK';return sy?'sbS':'sbK'}return null}
function showApprPop(kind,el){var a=APPR[kind];pauseHere();popAt(el,'🏛 '+a.title,'Informasi jenjang & level approval',a.body,mascotTip(a.tip)?'':a.tip)}
function flyBanner(kind){var a=APPR[kind];nrtText('🏛 '+a.ban,Math.max(9000,a.ban.length*75))}
function nrtText(txt,ms){try{var w=$i('nrt');if(!w||w.classList.contains('off'))return false;var b=w.querySelector('.nbub');if(!b)return false;
 b.textContent=txt;b.style.maxWidth='300px';b.classList.add('on');NX.tipOn=true;clearTimeout(NX.tipT);NX.tipT=setTimeout(function(){b.classList.remove('on');b.style.maxWidth='';NX.tipOn=false},ms||8000);return true}catch(e){return false}}
/* ---------- setelah render: tombol isian, approval, langit ---------- */
function afterRender(){var st=P(),s=st.S&&st.S[st.i];if(!s)return;var fr=$i('frame'),stg=$i('stage');
 var b=$i('nxScr');if(!b){b=document.createElement('button');b.id='nxScr';b.onclick=function(){openScreen(b)}}
 if(b.parentNode!==stg)stg.appendChild(b);var n=screenFields(s).length;b.textContent='📋 Isian di layar ini'+(n?' ('+n+')':'');
 var kind=apprKind(s),c=$i('nxApprChip');
 if(kind){if(!c){c=document.createElement('button');c.id='nxApprChip'}c.textContent='🏛 Info approval';c.onclick=function(){showApprPop(kind,c)};if(c.parentNode!==stg)stg.appendChild(c);
  var key=(st.FL&&st.FL.id)+':'+st.i;if(!NX.shownAppr[key]){NX.shownAppr[key]=1;setTimeout(function(){if(P().i===st.i)flyBanner(kind)},1200)}}
 else if(c)c.remove();
 sky()}

/* ---------- 5) Find / Help / list → jeda ---------- */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button,a');if(!b)return;
 var t=(b.id||'')+' '+(b.textContent||'');
 if(/findBtn|helpBtn|Find|Help|SIT list|UAT list|Dashboard|Asisten|Lapor/i.test(t)&&!b.closest('.nxPop')&&!b.closest('#sitov .sh')){if(G('playing')||(window.speechSynthesis&&speechSynthesis.speaking))pauseHere()}},true);

/* ---------- 6) langit ---------- */
function mix(a,b,t){return a.map(function(v,i){return Math.round(v+(b[i]-v)*t)})}
function nightLevel(d){var m=d.getHours()*60+d.getMinutes();
 if(m>=18*60+30||m<4*60+45)return 1;if(m>=17*60+30)return (m-(17*60+30))/60;if(m<5*60+45)return 1-(m-(4*60+45))/60;return 0}
function sky(){var stg=$i('stage');if(!stg)return;var L=stg.querySelector('.nxSky');
 if(!L){L=document.createElement('div');L.className='nxSky';L.innerHTML='<div class="stars"></div><div class="moon"></div>'+
  [[8,26,150,95],[22,58,110,130],[14,70,180,160],[30,12,90,115]].map(function(c,i){return '<div class="cl" style="top:'+c[0]+'%;width:'+c[2]+'px;animation-duration:'+c[3]+'s;animation-delay:-'+(c[1]*1.3)+'s"></div>'}).join('');
  stg.insertBefore(L,stg.firstChild)}
 var n=nightLevel(now());
 var top=mix([196,224,250],[10,18,44],n),bot=mix([236,242,248],[34,48,86],n);var al=(.82+n*.1).toFixed(2);
 L.style.background='linear-gradient(180deg,rgba('+top+','+al+'),rgba('+bot+','+(.78+n*.12).toFixed(2)+'))';
 L.querySelector('.moon').style.opacity=n>.35?Math.min(1,(n-.35)/.5):0;L.querySelector('.stars').style.opacity=n>.5?(n-.5)*2:0;
 L.querySelectorAll('.cl').forEach(function(c,i){c.style.display=(n>.6&&i>1)?'none':'';c.style.opacity=n>.5?.22:.85;c.style.background=n>.5?'#c9d3e6':'#fff'});
 document.documentElement.classList.toggle('nxDusk',n>0&&n<1);document.documentElement.classList.toggle('nxNight',n>=1);
 var hs=$i('nxSkyCss');if(!hs){hs=document.createElement('style');hs.id='nxSkyCss';document.head.appendChild(hs)}
 var t2=mix([244,246,249],[128,146,188],n),m=n>.4?',radial-gradient(circle at 95% 40%,rgba(255,252,230,.95) 0 24px,rgba(255,248,214,.22) 25px 44px,transparent 45px),radial-gradient(1.5px 1.5px at 20% 45%,#fff 50%,transparent 51%),radial-gradient(1.5px 1.5px at 60% 55%,#fff 50%,transparent 51%),radial-gradient(1px 1px at 80% 70%,#fff 50%,transparent 51%),radial-gradient(1.5px 1.5px at 35% 80%,#fff 50%,transparent 51%)':'';
 hs.textContent=n>0?'.home:before{background:'+(m?m.slice(1)+',':'')+'linear-gradient(180deg,rgba('+t2+',.96) 45%,rgba('+mix([244,246,249],[72,88,134],n)+',.9))!important}':'';}
setInterval(sky,60000);

/* ---------- 7) momen spesial ---------- */
function fireworks(ms,intensity){var c=$i('nxFw');if(!c){c=document.createElement('canvas');c.id='nxFw';document.body.appendChild(c)}
 var x=c.getContext('2d'),W=c.width=innerWidth,H=c.height=innerHeight,P2=[],end=performance.now()+(ms||4500),last=0,cols=['#ff595e','#ffca3a','#8ac926','#1982c4','#6a4c93','#ff8fab','#fff'];
 function burst(){var cx=W*(.15+Math.random()*.7),cy=H*(.12+Math.random()*.38),col=R(cols),n=50+Math.random()*40;for(var k=0;k<n;k++){var a=Math.random()*6.283,v=1.5+Math.random()*3.6;P2.push({x:cx,y:cy,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,c:col})}}
 function f(t){x.clearRect(0,0,W,H);if(t<end&&t-last>(intensity||420)){last=t;burst()}
  P2.forEach(function(p){p.x+=p.vx;p.y+=p.vy;p.vy+=.045;p.vx*=.985;p.l-=.012;x.globalAlpha=Math.max(0,p.l);x.fillStyle=p.c;x.beginPath();x.arc(p.x,p.y,2.2,0,6.283);x.fill()});
  P2=P2.filter(function(p){return p.l>0});if(t<end||P2.length)requestAnimationFrame(f);else c.remove()}
 requestAnimationFrame(f)}
NX.fireworks=fireworks;
function toast(txt,cls){var d=document.createElement('div');d.className='nxToast '+(cls||'');d.textContent=txt;document.body.appendChild(d);setTimeout(function(){d.remove()},6000)}
function acc(kind){var w=$i('nrt');if(!w)return;var box=w.querySelector('.nbox')||w;box.querySelectorAll('.nxAcc').forEach(function(e){e.remove()});
 var e=document.createElement('div');e.className='nxAcc '+(kind==='hat'?'nxHat':'nxTrp');
 e.innerHTML=kind==='hat'?'<svg viewBox="0 0 60 34"><path d="M4 30 Q30 -6 56 30 Z" fill="#c8102e" stroke="#7a0a1c" stroke-width="1.5"/><rect x="2" y="28" width="56" height="5" rx="2.5" fill="#1f1f1f"/><circle cx="30" cy="5" r="4.5" fill="#f5c518" stroke="#a37c00"/><path d="M14 22 Q30 14 46 22" stroke="#f5c518" stroke-width="2" fill="none"/></svg>':'🎺';
 box.appendChild(e)}
function fest(){var d=now(),Y=d.getFullYear(),M=d.getMonth()+1,D=d.getDate(),m=d.getHours()*60+d.getMinutes();
 var ny=(Y===2027&&M===1&&D<=7),imlek=(Y===2027&&M===2&&D>=5&&D<=10),eve=(Y===2026&&M===12&&D===31);
 if(ny||imlek){var key=(ny?'ny':'im')+D;
  setTimeout(function(){acc(ny?'trumpet':'hat')},1500);
  if(!NX.festDone[key]){NX.festDone[key]=1;setTimeout(function(){fireworks(ny?6000:4500,ny?350:500);
   toast(ny?'🎉 Selamat Tahun Baru 2027!':'🧧 Gong Xi Fa Cai! Selamat Tahun Baru Imlek 2578',ny?'ny':'');
   var t=ny?R(['Selamat Tahun Baru 2027! Semoga proyek kita makin lancar ya!','Tahun baru, semangat baru! Selamat Tahun Baru 2027!']):R(['Gong Xi Fa Cai! Selamat Tahun Baru Imlek, semoga makin sukses!','Selamat Imlek! Semoga rezeki melimpah di tahun yang baru.']);
   if(window.NARATOR_PHRASES&&window.NARATOR_DEBUG){window.NARATOR_PHRASES.nxfest=[t];if(!window.NARATOR_DEBUG.say('nxfest',true))mascotTip(t)}else mascotTip(t);
   if(window.MASCOT&&MASCOT.say)try{MASCOT.say(t,4000)}catch(e){}},2500)}}
 if(eve){if(Math.random()<.08)fireworks(2500,700);
  if(m>=13*60+30&&m<=20*60&&Math.random()<.25){mascotTip(R(['Malam tahun baru nih, lanjut tahun depan yuk ^^','Sudah sore di malam tahun baru, istirahat dulu yuk ^^','Besok sudah 2027! Lanjut belajarnya tahun depan ya ^^','Jangan lupa siapkan terompet, malam tahun baru nih ^^']))}}}
setTimeout(fest,3000);setInterval(function(){var d=now();if(d.getMonth()===11&&d.getDate()===31)fest()},90000);
document.addEventListener('visibilitychange',function(){if(!document.hidden)sky()});
sky();
})();
