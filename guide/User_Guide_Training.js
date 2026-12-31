/* User_Guide_Training.js — Modul "Training" (percobaan: Surety Bond Syariah) — OPSI 1: SANDBOX REPLIKA.
   Layar kiri = form replika milik kita sendiri (same-origin) sehingga asisten "Chi" benar-benar pintar:
   membaca kolom aktif, memberi info isian, memvalidasi, menandai hijau, auto-maju ke kolom berikut,
   mendeteksi error + rekomendasi, kembang api saat 1 langkah selesai, dan Chi bertumbuh (level).
   Progres & nomor transaksi disimpan di localStorage (per komputer). Mandiri & opsional — tidak mengubah modul lama. */
(function(){
"use strict";
try{
/* ===== Data alur (disisipkan saat build) ===== */
var TRNF={"id":"sbsy","title":"Surety Bond Syariah","sub":"Pengajuan Surety Bond Syariah end-to-end (MP → Core → FMS)","apps":{"MP":{"name":"Mitra Portal (MP)","url":"https://jamkrida-mp-dev.opusb.co.id/web"},"Core":{"name":"Core Penjaminan","url":"https://jamkrida-core-dev.opusb.co.id"},"FMS":{"name":"FMS (Financial Management System)","url":"https://jamkrida-project-dev.opusb.co.id"}},"roles":{"mitra":{"name":"Mitra (Principal / Agen)","short":"Mitra","app":"MP","task":"Mengajukan Surety Bond Syariah, menandatangani dokumen, membayar tagihan, mengunduh Sertifikat Kafalah.","login":["Buka halaman <b>Login Mitra</b> Mitra Portal.","Isi Username akun mitra, klik <b>Masuk</b>, lalu isi password bila diminta.","Masukkan kode OTP 5 digit yang dikirim ke email terdaftar."]},"adminmp":{"name":"Admin Jamkrida (Portal Admin MP)","short":"Admin MP","app":"MP (Portal Admin)","task":"Meninjau dan menyetujui permohonan dari mitra sebelum dikirim ke Core.","login":["Di halaman login Mitra Portal, klik <b>Login Ke Halaman Admin</b>.","Isi Email dan Password admin, klik <b>Masuk</b>.","Masukkan kode OTP yang dikirim ke email admin."]},"verif":{"name":"Verifikator — Div. Penjaminan Non Bank","short":"Verifikator","app":"Core","task":"Memverifikasi data & dokumen, meminta dokumen tambahan, melakukan analisa kualitatif/Pefindo/LK, mengajukan ke Otorisasi Approval.","login":[]},"analis":{"name":"Analis Underwriting — Div. Manajemen Risiko","short":"Analis UW","app":"Core","task":"Mengisi Analisa Underwriting: scoring, analisa laporan keuangan, kunjungan, rekomendasi cash collateral.","login":[]},"pemutus":{"name":"Pejabat Pemutus (sesuai matriks kewenangan)","short":"Pemutus","app":"Core","task":"Menyetujui/menolak permohonan, mereview SP3 dan Berita Acara Komite.","login":[]},"keu":{"name":"Staf Keuangan","short":"Keuangan","app":"Core","task":"Memantau invoice IJP & collateral, memverifikasi bukti bayar dari mitra.","login":[]},"akt":{"name":"Staf Keuangan / Akuntansi (FMS)","short":"FMS","app":"FMS","task":"Mengecek invoice, penerimaan (Payment In) dan jurnal (posting) di FMS.","login":[]},"terbit":{"name":"Staf Penjaminan — Penerbitan","short":"Penerbitan","app":"Core","task":"Menerbitkan Sertifikat Penjaminan (SP) setelah IJP & collateral lunas.","login":[]}},"steps":[{"no":1,"title":"Login & pilih Prinsip Usaha Syariah","app":"MP","actor":"Mitra","ref":"Flow 1","screens":[{"t":"Halaman Login Mitra","p":["Isi <b>Username</b> akun mitra.","Klik <b>Masuk</b>, lalu isi kode OTP dari email."]},{"t":"Pilih Prinsip Usaha Syariah","p":["Klik inisial profil di pojok kanan atas.","Pada <b>Prinsip Usaha</b>, pilih <b>Syariah</b>."],"tip":"Mode Konvensional dan Syariah memakai daftar permohonan dan saldo deposit yang terpisah."}],"rk":"mitra"},{"no":2,"title":"Buat Pengajuan Surety Bond Syariah","app":"MP","actor":"Mitra","ref":"Flow 2","screens":[{"t":"Daftar Pengajuan Penjaminan Syariah","p":["Menu <b>Pengajuan Penjaminan</b>.","Nomor permohonan Syariah: <b>PNJS-…</b>","Klik <b>Buat Baru</b>."]},{"t":"Pilih Produk Syariah","p":["Kartu <b>Surety Bond Syariah</b>.","Klik <b>Buat Penjaminan</b>."]},{"t":"Langkah 1 — Data Principal","p":["Klik kolom <b>Principal Penjaminan</b>.","<b>Nama di Sertifikat Kafalah</b> terisi otomatis dari principal.","Urutan 6 langkah pengisian."]},{"t":"Cari Principal","p":["Ketik nama principal.","Klik nama principal yang sesuai."]},{"t":"Principal Terpilih","p":["Principal terpilih.","Detail perusahaan dari master."]},{"t":"Langkah 2 — Data Obligee","p":["Pilih <b>Instansi</b> dari daftar dinas.","Isi <b>Nama Obligee</b> dan <b>Alamat Lengkap</b>.","Pilih Provinsi, Kota, Kecamatan, Kelurahan.","Isi <b>Kode Pos</b>, lalu <b>Selanjutnya</b>."]},{"t":"Langkah 3 — Jenis Bond Syariah","p":["Daftar <b>Jenis Bond</b> Syariah."]},{"t":"Lengkapi Data Bond","p":["Jenis Bond.","Skema Penalty: <b>Flat</b> atau <b>Idemnity</b>.","Sektor usaha.","<b>Simpan sebagai Draft</b> bila belum selesai, atau <b>Selanjutnya</b>."]},{"t":"Langkah 4 — Administrasi","p":["No. dan Tanggal Surat Permohonan.","Jenis dan No. Surat Perjanjian.","Tanggal Surat Perjanjian dan Tanggal Terbit Sertifikat.","Centang bila ada <b>BAST</b> atau <b>adendum</b>."],"warn":"Tanggal Surat Permohonan dan Tanggal Surat Perjanjian wajib diisi walau sistem belum menolak bila kosong."},{"t":"Data Proyek & Nilai Jaminan","p":["Isi <b>Nilai Proyek</b> dan <b>Nilai Bond (%)</b>.","<b>Nilai Bond</b> terhitung otomatis.","Isi <b>Jangka Waktu</b> dan <b>Periode Awal</b>; Periode Akhir otomatis.","Pilih <b>Provinsi Proyek</b>, lalu <b>Selanjutnya</b>."]},{"t":"Langkah 5 — Kuesioner Administrasi","p":["Isi setiap jawaban kuesioner.","Klik <b>Selanjutnya</b>."]},{"t":"Langkah 6 — Dokumen Syarat Umum","p":["Dokumen syarat umum yang sudah tersimpan.","Klik <b>Ganti</b> bila dokumen perlu diperbarui."]},{"t":"Unggah SPK & Submit","p":["Unggah <b>SPK Kontrak Kerja</b> (jpg/jpeg/pdf).","<b>Status Unggahan</b>: 1 file.","Klik <b>Submit</b>."]},{"t":"Konfirmasi Kirim","p":["Klik <b>Kirim</b>."]},{"t":"Permohonan Tercatat","p":["Status <b>Menunggu Dokumen Bertanda Tangan</b>."]}],"rk":"mitra"},{"no":3,"title":"Tanda tangan & unggah dokumen permohonan","app":"MP","actor":"Mitra","ref":"Flow 2","screens":[{"t":"Menu Aksi Permohonan","p":["Menu aksi permohonan.","Pilih <b>Unggah Dokumen Bertanda Tangan</b>."]},{"t":"Unduh & Tanda Tangan Dokumen","p":["Klik <b>Unduh</b> untuk tiap dokumen.","Unggah Surat Permohonan bertanda tangan.","Unggah SPKMGR bertanda tangan."]},{"t":"Submit Dokumen Bertanda Tangan","p":["File bertanda tangan terunggah.","Klik <b>Submit Dokumen</b>."]},{"t":"Menunggu Approval Admin","p":["Status <b>Need Approval</b>."],"tip":"Pengajuan yang belum diproses dapat dibatalkan lewat menu ⋯ › Batalkan pengajuan."}],"rk":"mitra"},{"no":4,"title":"Approval Admin Jamkrida","app":"MP","actor":"Admin MP","ref":"Flow 2","screens":[{"t":"Login Portal Admin","p":["Isi <b>Email</b> admin.","Klik <b>Masuk</b>, lalu isi password."]},{"t":"Verifikasi OTP Admin","p":["Ketik kode OTP.","<b>Kirim ulang OTP</b> bila kode belum masuk."],"tip":"Kode OTP bersifat rahasia, jangan dibagikan ke siapa pun."},{"t":"Penjaminan Perlu Ditinjau","p":["Daftar penjaminan perlu ditinjau beserta alasannya.","<b>Ingatkan Saya Nanti</b> untuk menutup sementara."]},{"t":"Approval Penjaminan (Syariah)","p":["Menu <b>Approval Penjaminan</b>.","Permohonan Syariah yang menunggu approval.","Klik <b>⋯</b> › <b>Lihat Detail</b>."],"tip":"Ganti Prinsip Usaha lewat inisial profil di kanan atas › Syariah."},{"t":"Periksa Data & Dokumen","p":["Dokumen syarat umum principal.","Langkah 6 <b>Unggah Dokumen</b>."]},{"t":"Approve Permohonan","p":["Status dokumen: semua <b>Tersedia</b>.","Klik <b>Approve</b>.","<b>Reject</b> bila dokumen tidak sesuai."]},{"t":"Verifikasi Admin Penjaminan","p":["Tulis komentar keputusan.","Klik <b>Ya</b>."],"warn":"Bila status belum berubah setelah Ya, buka ulang detail dan ulangi Approve; saat diuji, approve pertama sempat tidak tersimpan."},{"t":"Status Diajukan ke Core","p":["Status <b>Diajukan</b>."]}],"rk":"adminmp"},{"no":5,"title":"Analisa Underwriting","app":"Core","actor":"Analis UW","ref":"Flow 4","screens":[{"t":"Daftar Analisa Underwriting","p":["Klik menu <b>Analisa Underwriting</b>.","Klik <b>Nomor LAMR</b> (…/LAMR/SBd/PIK/…) sesuai nomor permohonan.","Kolom <b>Status</b>: Permohonan Masuk → Proses Underwriting → Underwriting Selesai."]},{"t":"Scoring Risiko","p":["Daftar modul analisa underwriting — isi berurutan dari atas.","<b>Scoring</b>: tabel Risk Scoring dihitung otomatis dari data input.","Hasil <b>Total Skoring Risiko</b> dan kategori risiko (mis. Moderate Risk — Perlu Mitigasi).","<b>Cash Collateral (%)</b> sebagai rekomendasi jaminan tunai."]},{"t":"Analisa Neraca & Laba Rugi","p":["Pilih modul <b>Analisa Neraca</b> (lalu Analisa L/R, Rasio Keuangan).","Pilih <b>Tahun yang dianalisis</b> dan <b>Tahun pembanding</b>.","Perbandingan dihitung otomatis; isi <b>Catatan tambahan</b> bila perlu."]},{"t":"Lembar Kerja Visit (Kontraktor)","p":["Pilih <b>Lembar Kerja Visit (Kontraktor)</b>.","Isi Kantor, Proyek, Hari/Tanggal Visit, Posisi Principal, Pelaksana Visit, penjelasan proyek, pihak yang ditemui, dll."]},{"t":"Lampiran Visit","p":["Pilih <b>Lampiran Visit</b>.","Klik <b>Choose Files</b> (PDF/JPG/PNG, maks 5 MB per file) dan isi keterangan.","Klik <b>Unggah Lampiran</b>."]},{"t":"Underwriting Selesai","p":["Klik <b>OK</b>."],"ok":"Tahap berubah menjadi <b>Underwriting Selesai</b>; hasil kembali ke verifikator."}],"rk":"analis"},{"no":6,"title":"Verifikasi data & dokumen","app":"Core","actor":"Verifikator","ref":"Flow 3","screens":[{"t":"Daftar Verifikasi dan Analisa","p":["Workplace <b>Analisa Bisnis</b> › <b>Verifikasi dan Analisa</b>.","Permohonan Syariah <b>PNJS-…</b> berstatus Permohonan Masuk.","Klik nomor permohonan untuk membuka."]},{"t":"Tab Dokumen","p":["Tab <b>DOKUMEN</b>.","Sub-tab Syarat Umum, Syarat Khusus, Dokumen Tambahan, COGAR.","Status awal <b>Belum di Verifikasi</b>.","Dokumen bertanda tangan dari MP."]},{"t":"Data Permohonan Syariah","p":["Nomor permohonan PNJS.","<b>Nilai Penjaminan</b>.","<b>Nilai Imbal Jasa</b> (IJK).","Jangka waktu (bulan)."]},{"t":"Preview & Verifikasi Dokumen","p":["Periksa isi dokumen; gunakan zoom bila perlu.","Ubah <b>Status</b> menjadi <b>Sudah di Verifikasi</b>.","Klik <b>Save</b>.","<b>Download</b> / <b>Buka di tab baru</b> bila perlu."]}],"rk":"verif"},{"no":7,"title":"Request dokumen tambahan","app":"Core","actor":"Verifikator","ref":"Flow 5","screens":[{"t":"Tambah Item Perbaikan","p":["Pilih <b>Jenis Perbaikan</b> (mis. Dokumen Tambahan).","Isi <b>Catatan Perbaikan</b> (mis. Tolong tambahkan KTP).","Pilih <b>Jenis Dokumen</b> dan <b>Tipe Dokumen</b> yang diminta.","Klik <b>Simpan Item</b>."]},{"t":"Kirim Permintaan Perbaikan ke Mitra","p":["Klik tombol <b>Kirim Permintaan</b> pada Daftar Revisi dan Kelengkapan.","Isi <b>Alasan Pengembalian</b> dan cek <b>Ringkasan Item Draft</b>.","Klik <b>Kirim Permintaan</b>."],"ok":"Status di MP berubah menjadi <b>Revisi Data Permohonan</b>; mitra mendapat notifikasi."}],"rk":"verif"},{"no":8,"title":"Melengkapi dokumen tambahan","app":"MP","actor":"Mitra","ref":"Flow 6","screens":[{"t":"Permohonan Perlu Revisi","p":["Status <b>Revisi Data Permohonan</b>.","Klik <b>…</b> (Aksi) → <b>Revisi</b>."]},{"t":"Baca Catatan Revisi","p":["Baca catatan revisi (siapa yang meminta dan apa yang harus diperbaiki).","Klik <b>Selanjutnya</b> sampai langkah Unggah Dokumen."],"tip":"Data principal tidak dapat diubah saat revisi; perbaiki hanya yang diminta."},{"t":"Unggah Dokumen yang Diminta","p":["Lihat dokumen yang diminta (mis. Copy KTP) dan catatannya.","Seret file ke kotak <b>Drag & Drop</b> atau klik <i>Browse</i>."]},{"t":"Kirim Revisi","p":["Klik <b>Kirim Revisi</b>.","Pada konfirmasi, klik <b>Kirim</b>."],"ok":"Dokumen tambahan masuk ke Core; status kembali diproses Jamkrida."}],"rk":"mitra"},{"no":9,"title":"Review dokumen tambahan","app":"Core","actor":"Verifikator","ref":"Flow 7","screens":[{"t":"Review Dokumen Tambahan","p":["Dokumen baru (mis. Copy KTP) berstatus <b>Sudah di Verifikasi</b> setelah diperiksa (caranya sama seperti Step 6).","Item di <b>Daftar Revisi dan Kelengkapan</b> menunjukkan apa yang sudah diminta."],"ok":"Semua dokumen Syarat Umum & Dokumen Tambahan berstatus Sudah di Verifikasi."}],"rk":"verif"},{"no":10,"title":"Analisa Kualitatif, Pefindo & LK","app":"Core","actor":"Verifikator","ref":"Flow 3","screens":[{"t":"Modul Analisis — Analisa Kualitatif","p":["Daftar modul analisis.","Tabel Analisa Kualitatif per aspek.","Status revisi analisis."]},{"t":"Pengecekan Pefindo","p":["Keterangan Pefindo Gateway.","<b>Isi pengurus secara manual</b> / <b>+ Tambah pengurus</b>.","<b>Periksa semua yang belum selesai</b>."]},{"t":"Pengecekan LK Terjamin/Principal","p":["Pilih <b>Proses Verifikasi</b> dan <b>Tanggal & Jam</b>.","Nomor telepon & pihak yang dihubungi (angka saja)."]},{"t":"Analisa Selesai","p":["Klik <b>OK</b>.","Bar tahap berubah hijau sampai <b>Analisa Selesai</b>."],"ok":"Analisa tim Bisnis selesai. Hasil Analisa Underwriting sudah tersedia."}],"rk":"verif"},{"no":11,"title":"Ajukan ke Otorisasi Approval","app":"Core","actor":"Verifikator","ref":"Flow 8","screens":[{"t":"Siap Diajukan ke Otorisasi","p":["Semua dokumen berstatus <b>Sudah di Verifikasi</b>.","Klik tombol <b>Otorisasi Approval</b> di kanan atas."]},{"t":"Konfirmasi Pengajuan","p":["Klik <b>Ajukan</b>."]},{"t":"Alur Approval Terbentuk","p":["Klik <b>OK</b>."],"ok":"Tugas persetujuan muncul pada pejabat pemutus sesuai limit/matriks kewenangan."}],"rk":"verif"},{"no":12,"title":"Otorisasi Approval, SP3 & BA Komite","app":"Core","actor":"Pemutus","ref":"Flow 8–9","screens":[{"t":"Daftar Otorisasi Approval","p":["Klik menu <b>Otorisasi Approval</b>.","Klik nomor permohonan berstatus <b>Proses Approval</b>."]},{"t":"Periksa & Putuskan","p":["Tab <b>DATA PERMOHONAN / MODUL ANALISIS / DOKUMEN / APPROVAL LOGS</b>.","Panel <b>Approvals</b>: klik ✓ hijau untuk <b>setuju</b> atau ✗ merah untuk <b>tolak</b>.","Positive / Negative / Pending menunjukkan progres persetujuan berjenjang."]},{"t":"Grant the Approval","p":["Isi <b>Approval comment</b>.","Klik <b>Approve</b>."],"tip":"Untuk nilai di atas batas kewenangan, persetujuan berlanjut ke komite secara berurutan sesuai matriks."},{"t":"Legal Review (> Rp1 M): Tugas Kabag Kepatuhan & Legal","p":["Klik ikon <b>notifikasi</b> (lonceng).","Buka tab <b>Approvals</b>.","Pastikan <b>Show only my approvals</b> tercentang.","Klik nomor permohonan untuk membuka <b>Otorisasi Approval</b>.","Periksa data, lalu klik ✓ hijau (setuju) atau ✗ merah (tolak) dan isi komentar."],"tip":"Contoh: permohonan Rp1,2 M melewati Kabag. Manajemen Risiko, Kabag. Penjaminan Non Bank, lalu Kabag. Kepatuhan dan Legal sebelum naik ke Kadiv."},{"t":"Legal Review: Cek Approval Logs","p":["Buka tab <b>APPROVAL LOGS</b>.","Level <b>Kabag. Kepatuhan dan Legal</b>: komentar tercatat, status <b>Positive</b>.","Level berikutnya <b>Kadiv. Manajemen Risiko dan Kepatuhan</b> berstatus <b>To set</b>.","Progres: Positive bertambah, Pending menunjukkan level yang menunggu."],"ok":"Legal review tercatat; persetujuan berlanjut ke Kadiv sesuai matriks kewenangan.","warn":"Hanya pejabat pada level yang sedang aktif yang boleh memutus. Jangan menyetujui level milik pejabat lain.","tip":"Layar diambil dari uji SIT 23 Des (PNJ-2026-12-0244, Rp1,2 M)."},{"t":"Review SP3","p":["Pratinjau dokumen <b>Penerbitan SP3</b>.","Klik <b>Verifikasi SP3</b> bila sudah sesuai.","Klik <b>Revisi SP3</b> bila perlu perbaikan."]},{"t":"Berita Acara Komite","p":["Nama dokumen Berita Acara Komite.","Klik <b>Download</b> untuk menyimpan."]},{"t":"Disetujui & Kirim SP3","p":["Bar tahap hijau <b>Disetujui</b>.","Sub-tab <b>SP3 / BERITA ACARA / SERTIFIKAT</b>.","<b>Kirim SP3 ke Mitra Portal</b> agar mitra bisa meninjau dan menandatangani SP3."],"ok":"SP3 dan tagihan (Invoice IJP & Invoice Collateral) terbit dan tampil di Mitra Portal."}],"rk":"pemutus"},{"no":13,"title":"Cek invoice IJP & Collateral di Core","app":"Core","actor":"Keuangan","ref":"Flow 9","screens":[{"t":"Invoice IJP & Collateral di Core","p":["Klik menu <b>Invoice</b>.","Cari baris dengan <b>Nomor Transaksi</b> = PNJ-… Kolom <b>Type Invoice</b>: Penjaminan / Collateral; status <b>Draft</b> = belum dibayar.","Ikon lonceng → <b>System messages</b> menampilkan bila ada invoice/pembayaran yang gagal diproses FMS."],"warn":"Jika muncul pesan <i>gagal diproses FMS</i> (mis. Business Partner/Product tidak ditemukan), laporkan ke Tim Keuangan/IT agar master data dilengkapi.","tip":"Untuk produk Syariah, imbal jasa disebut <b>Imbal Jasa Kafalah (IJK)</b> dan rekening penerimaannya rekening Syariah."},{"t":"Detail Invoice","p":["<b>Header</b>: No Invoice, Doc Type Target (Invoice AR IJP Surety Bond), Mitra, Divisi, Nilai Kotor/PPH/Nilai Bersih.","<b>Invoice Lines</b>: produk Surety Bond, tax, amount."]}],"rk":"keu"},{"no":14,"title":"Cek invoice di FMS (status Draft)","app":"FMS","actor":"FMS","ref":"Flow 10–12","screens":[{"t":"Invoice (Customer) di FMS","p":["Cari window <b>Invoice (Customer)</b> di kotak pencarian menu.","Cek header: <b>Organization</b>, Nomor Invoice Core, Nomor Permohonan.","Cek <b>Target Document Type</b> (Invoice AR IJP / Invoice AR Collateral) dan <b>Business Partner</b>.","Cek <b>Department</b> dan <b>Cabang</b>.","<b>Document Status = Drafted</b> dan total sesuai tagihan."],"ok":"Invoice IJP dan Invoice Collateral ada di FMS, data lengkap, status Draft. Invoice collateral terhubung ke permohonan yang sama.","tip":"FMS memakai organisasi <b>SYARIAH</b> untuk transaksi produk Syariah."}],"rk":"akt"},{"no":15,"title":"Tanda tangan SP3 & pembayaran","app":"MP","actor":"Mitra","ref":"Flow 13","screens":[{"t":"Halaman SP3 & Tagihan","p":["Klik <b>Unduh</b> untuk mengunduh SP3. Cetak, tanda tangani, dan bubuhi meterai, lalu pindai (scan) menjadi PDF.","<b>Riwayat</b> mencatat SP3 bertanda tangan diunggah, SP3 diterbitkan, tagihan terbit.","Lakukan transfer ke rekening Jamkrida, lalu klik <b>Unggah bukti bayar</b> pada tiap tagihan."]},{"t":"Unggah SP3 Bertanda Tangan","p":["Status: <b>Menunggu SP3 dan pembayaran</b> & <b>Menunggu SP3 bertanda tangan</b>.","Klik tombol hitam <b>Unggah SP3 bertanda tangan</b>.","Jika isi SP3 keliru, klik <b>Minta revisi</b> (jangan ditandatangani)."],"tip":"Layar langkah ini diambil dari permohonan lain (PNJ-2026-12-0212). Tampilan dan urutannya sama."},{"t":"Pilih File SP3","p":["Klik <b>Choose File</b>, pilih file SP3 hasil scan (PDF).","Klik <b>Unggah</b>."],"warn":"Pastikan file yang dipilih adalah SP3 untuk nomor permohonan yang sama dan sudah lengkap tanda tangan + meterai."},{"t":"Konfirmasi Unggah SP3","p":["Klik <b>Kirim</b>."]},{"t":"SP3 Bertanda Tangan Terkirim","p":["Status: <b>Menunggu verifikasi Core</b>.","Riwayat: <b>SP3 bertanda tangan diunggah</b> beserta nama filenya.","Notifikasi hijau: SP3 bertanda tangan berhasil diunggah."],"ok":"SP3 bertanda tangan tersimpan di riwayat dan dikirim ke Core untuk diverifikasi. Lanjutkan pembayaran tagihan."},{"t":"Unggah Bukti Bayar","p":["Pilih <b>Jenis pembayaran</b>.","Klik <b>Choose File</b> dan pilih bukti transfer.","Klik <b>Unggah</b>, lalu konfirmasi."]},{"t":"Menunggu Verifikasi","p":["Riwayat bukti bayar IJP & collateral.","Status tagihan <b>Menunggu verifikasi</b>."]}],"rk":"mitra"},{"no":16,"title":"Verifikasi pembayaran","app":"Core","actor":"Keuangan","ref":"Flow 14","screens":[{"t":"Daftar Pembayaran","p":["Klik menu <b>Pembayaran</b>.","Cari <b>No Pembayaran</b> (PMB…) dengan Nomor Transaksi PNJ-… (Pembayaran Invoice IJP / Collateral)."]},{"t":"Verifikasi Bukti Bayar","p":["Cek <b>Bank Account</b>, <b>Mitra</b>, <b>Nominal</b>.","<b>List Pembayaran</b>: invoice yang dibayar (INV-…).","<b>Dokumen Pembayaran</b>: klik file untuk melihat bukti transfer.","Klik <b>Verified</b> bila sesuai."],"ok":"Pembayaran dikirim ke FMS sebagai penerimaan.","warn":"Bila muncul pesan <i>Invoice belum memiliki C_Invoice_ID dari FMS</i>, tunggu invoice selesai tersinkron ke FMS lalu ulangi Verified."}],"rk":"keu"},{"no":17,"title":"Penerimaan & jurnal di FMS","app":"FMS","actor":"FMS","ref":"Flow 15–17","screens":[{"t":"Payment In (Penerimaan) di FMS","p":["<b>Document Type</b>: Penerimaan IJP / Penerimaan Collateral.","<b>Nomor Pembayaran Core</b> (PMB…) sebagai referensi.","<b>Business Partner</b> dan <b>Invoice</b> yang dilunasi.","<b>Payment amount</b> sama dengan nominal tagihan."],"tip":"FMS memakai organisasi <b>SYARIAH</b> untuk transaksi produk Syariah."},{"t":"Cek Jurnal Invoice","p":["Jurnal invoice: Piutang vs Titipan/Pendapatan, debit = kredit, dengan dimensi Organization, Product, Jenis Penjaminan, Business Partner, Department."]},{"t":"Cek Jurnal Penerimaan","p":["Baris jurnal Bank & Receipt; total debit = total kredit."],"ok":"Invoice berstatus Completed (lunas) dan jurnal invoice & penerimaan Posted."}],"rk":"akt"},{"no":18,"title":"Status Lunas kembali ke Core","app":"Core","actor":"Keuangan","ref":"Flow 18","screens":[{"t":"Status Lunas di Core","p":["Pembayaran (PMB…) untuk PNJ-… berstatus <b>Lunas</b>.","Cek juga menu <b>Invoice</b>: status <b>Lunas</b>."],"ok":"IJP dan collateral lunas → sertifikat boleh diterbitkan."}],"rk":"keu"},{"no":19,"title":"Penerbitan Sertifikat Kafalah","app":"Core","actor":"Penerbitan","ref":"Flow 19","screens":[{"t":"Menu Penerbitan","p":["Klik menu <b>Penerbitan</b>.","Klik <b>No. Sertifikat</b> untuk permohonan terkait."],"tip":"Sertifikat produk Syariah diterbitkan sebagai <b>Sertifikat Kafalah</b>."},{"t":"Detail Sertifikat","p":["Tahap <b>Sertifikat Aktif → Selesai</b>.","Cek Nomor Permohonan, <b>Nomor Sertifikat</b>, Principal, Obligee, Produk, Nilai Penjaminan, Nilai IJP, Tenor.","Klik tab <b>DOKUMEN</b>."]},{"t":"Dokumen Penerbitan","p":["Sub-tab <b>SERTIFIKAT / SP3 / BERITA ACARA</b>.","Klik dokumen untuk pratinjau / unduh."],"ok":"Sertifikat terbit dan dikirim ke Mitra Portal (juga notifikasi email ke mitra)."}],"rk":"terbit"},{"no":20,"title":"Download Sertifikat di Mitra Portal","app":"MP","actor":"Mitra","ref":"Flow 20","screens":[{"t":"Status Selesai di Mitra Portal","p":["Baris permohonan dengan nomor sertifikat SBd…","Klik <b>…</b> (Aksi) → <b>Lihat Sertifikat</b>."]},{"t":"Unduh Sertifikat Penjaminan","p":["Klik <b>Unduh PDF</b>.","<b>Riwayat Sertifikat</b>: versi, jenis penerbitan, tanggal terbit, keterangan <i>Berlaku</i>.","Atau klik <b>Unduh</b> pada versi tertentu."],"ok":"Sertifikat Penjaminan Surety Bond tersimpan. Proses selesai ✔"}],"rk":"mitra"}]};

/* ===== Opsi dropdown (data latih) ===== */
var OPT={
 principal:["PT Karya Bangun Persada","PT Mitra Konstruksi Nusantara","PT Sinar Abadi Jaya","CV Bangun Sejahtera"],
 instansi:["Dinas Pekerjaan Umum dan Penataan Ruang","Dinas Perhubungan","Dinas Pendidikan","Dinas Kesehatan","Kementerian PUPR"],
 provinsi:["DKI Jakarta","Jawa Barat","Jawa Tengah","Jawa Timur","Banten"],
 kota:["Jakarta Selatan","Jakarta Pusat","Bandung","Semarang","Surabaya","Tangerang"],
 jenisBond:["Jaminan Penawaran (Bid Bond)","Jaminan Pelaksanaan (Performance Bond)","Jaminan Uang Muka (Advance Payment Bond)","Jaminan Pemeliharaan (Maintenance Bond)"],
 skema:["Flat","Idemnity"],
 sektor:["Konstruksi","Pengadaan Barang","Jasa Konsultansi","Jasa Lainnya"],
 jenisPerjanjian:["SPK (Surat Perintah Kerja)","Kontrak","SPMK","Surat Pesanan"]
};
var NAMASERT={ // nama di sertifikat kafalah (otomatis dari principal)
 "PT Karya Bangun Persada":"PT KARYA BANGUN PERSADA","PT Mitra Konstruksi Nusantara":"PT MITRA KONSTRUKSI NUSANTARA",
 "PT Sinar Abadi Jaya":"PT SINAR ABADI JAYA","CV Bangun Sejahtera":"CV BANGUN SEJAHTERA"};

var money=function(n){n=Math.round(+n||0);return n.toLocaleString("id-ID")};
function addMonths(d,m){if(!d)return"";var p=d.split("-");if(p.length!==3)return"";var dt=new Date(+p[0],+p[1]-1,+p[2]);dt.setMonth(dt.getMonth()+(+m||0));var y=dt.getFullYear(),mm=("0"+(dt.getMonth()+1)).slice(-2),dd=("0"+dt.getDate()).slice(-2);return y+"-"+mm+"-"+dd}

/* ===== Replika form untuk langkah 1–3 (langkah data-entry utama). Langkah 4–20 pakai layar simulasi + checklist. ===== */
function RSTEPS(){return {
 1:[
  {t:"Login Mitra Portal",intro:"Masuk ke Mitra Portal dengan akun mitra Anda.",form:[
    {id:"user",label:"Username",type:"text",req:1,ex:"mitra.latihan",hint:"Isi username akun mitra Anda (yang didaftarkan Jamkrida)."},
    {id:"pass",label:"Password",type:"password",req:1,ex:"••••••••",hint:"Isi password. Di latihan ini isian apa saja diterima; jangan pakai password asli."}
  ],submit:"Masuk"},
  {t:"Verifikasi OTP",intro:"Masukkan kode OTP 5 digit dari email terdaftar.",form:[
    {id:"otp",label:"Kode OTP (5 digit)",type:"text",req:1,ex:"24680",hint:"Masukkan 5 angka OTP dari email.",validate:function(v){return /^\d{5}$/.test(v)?"":"OTP harus 5 angka."}}
  ],submit:"Verifikasi"},
  {t:"Pilih Prinsip Usaha Syariah",intro:"Pilih Prinsip Usaha = Syariah agar produk syariah muncul.",form:[
    {id:"prinsip",label:"Prinsip Usaha",type:"select",req:1,options:["Konvensional","Syariah"],ex:"Syariah",hint:"Klik inisial profil (kanan atas) → Prinsip Usaha → pilih Syariah.",validate:function(v){return v==="Syariah"?"":"Untuk alur ini pilih Syariah."}}
  ],submit:"Simpan"}
 ],
 2:[
  {t:"Daftar Pengajuan Penjaminan Syariah",mock:"Halaman daftar pengajuan. Nomor permohonan syariah berformat PNJS-…",action:"+ Buat Baru",
   grid:[["No. Permohonan","Produk","Status"],["(belum ada permohonan baru)","","—"]],
   empty:{role:"mitra",why:"Daftar hanya menampilkan permohonan milik akun mitra yang login dan Prinsip Usaha Syariah. Pastikan sudah login sebagai Mitra & memilih Syariah."}},
  {t:"Pilih Produk Syariah",intro:"Pilih produk Surety Bond Syariah lalu Buat Penjaminan.",form:[
    {id:"produk",label:"Produk",type:"select",req:1,options:["Surety Bond Syariah","Customs Bond Syariah"],ex:"Surety Bond Syariah",hint:"Pilih kartu Surety Bond Syariah.",validate:function(v){return v==="Surety Bond Syariah"?"":"Pilih Surety Bond Syariah."}}
  ],submit:"Buat Penjaminan"},
  {t:"Langkah 1 — Data Principal",intro:"Pilih principal; Nama di Sertifikat Kafalah terisi otomatis.",form:[
    {id:"principal",label:"Principal Penjaminan",type:"select",req:1,options:OPT.principal,ex:OPT.principal[0],hint:"Ketik/pilih nama principal yang mengajukan."},
    {id:"namasert",label:"Nama di Sertifikat Kafalah",type:"readonly",hint:"Terisi otomatis dari principal terpilih.",calc:function(v){return NAMASERT[v.principal]||""}}
  ],submit:"Selanjutnya"},
  {t:"Langkah 2 — Data Obligee",intro:"Isi data obligee (pemilik proyek).",form:[
    {id:"instansi",label:"Instansi",type:"select",req:1,options:OPT.instansi,ex:OPT.instansi[0],hint:"Pilih instansi/dinas obligee."},
    {id:"obligee",label:"Nama Obligee",type:"text",req:1,ex:"Dinas PUPR Kota Jakarta Selatan",hint:"Nama lengkap obligee sesuai dokumen."},
    {id:"alamat",label:"Alamat Lengkap",type:"textarea",req:1,ex:"Jl. Prapanca Raya No. 9, Jakarta Selatan",hint:"Alamat lengkap obligee."},
    {id:"prov",label:"Provinsi",type:"select",req:1,options:OPT.provinsi,ex:"DKI Jakarta",hint:"Pilih provinsi obligee."},
    {id:"kota",label:"Kota/Kabupaten",type:"select",req:1,options:OPT.kota,ex:"Jakarta Selatan",hint:"Pilih kota/kabupaten."},
    {id:"kodepos",label:"Kode Pos",type:"text",req:1,ex:"12160",hint:"5 angka kode pos.",validate:function(v){return /^\d{5}$/.test(v)?"":"Kode pos harus 5 angka."}}
  ],submit:"Selanjutnya"},
  {t:"Langkah 3 — Jenis Bond Syariah",intro:"Pilih jenis bond, skema penalty, dan sektor usaha.",form:[
    {id:"jenisbond",label:"Jenis Bond",type:"select",req:1,options:OPT.jenisBond,ex:OPT.jenisBond[1],hint:"Pilih jenis jaminan yang diminta proyek."},
    {id:"skema",label:"Skema Penalty",type:"select",req:1,options:OPT.skema,ex:"Flat",hint:"Flat = nilai tetap; Idemnity = sesuai kerugian."},
    {id:"sektorusaha",label:"Sektor Usaha",type:"select",req:1,options:OPT.sektor,ex:"Konstruksi",hint:"Pilih sektor usaha proyek."}
  ],submit:"Selanjutnya"},
  {t:"Langkah 4 — Administrasi",intro:"Isi data surat permohonan & perjanjian.",form:[
    {id:"nosp",label:"No. Surat Permohonan",type:"text",req:1,ex:"001/SP/XII/2026",hint:"Nomor surat permohonan dari principal."},
    {id:"tglsp",label:"Tanggal Surat Permohonan",type:"date",req:1,ex:"2026-12-01",hint:"Tanggal surat permohonan."},
    {id:"jenisperj",label:"Jenis Surat Perjanjian",type:"select",req:1,options:OPT.jenisPerjanjian,ex:"SPK (Surat Perintah Kerja)",hint:"Jenis dokumen kontrak/SPK."},
    {id:"noperj",label:"No. Surat Perjanjian",type:"text",req:1,ex:"620/SPK/2026",hint:"Nomor kontrak/SPK."},
    {id:"tglperj",label:"Tanggal Surat Perjanjian",type:"date",req:1,ex:"2026-11-15",hint:"Tanggal kontrak/SPK."}
  ],submit:"Selanjutnya"},
  {t:"Data Proyek & Nilai Jaminan",intro:"Nilai Bond & Periode Akhir terhitung otomatis.",form:[
    {id:"nilaiproyek",label:"Nilai Proyek (Rp)",type:"number",req:1,ex:"1000000000",hint:"Nilai kontrak proyek.",validate:function(v){return (+v>0)?"":"Nilai proyek harus lebih dari 0."}},
    {id:"persen",label:"Nilai Bond (%)",type:"number",req:1,ex:"5",hint:"Persentase nilai bond terhadap nilai proyek.",validate:function(v){return (+v>0&&+v<=100)?"":"Persen 1–100."}},
    {id:"nilaibond",label:"Nilai Bond (Rp)",type:"readonly",hint:"Otomatis = Nilai Proyek × %.",calc:function(v){return (v.nilaiproyek&&v.persen)?money(+v.nilaiproyek*(+v.persen)/100):""}},
    {id:"jangka",label:"Jangka Waktu (bulan)",type:"number",req:1,ex:"6",hint:"Masa berlaku jaminan dalam bulan.",validate:function(v){return (+v>0)?"":"Jangka waktu harus > 0 bulan."}},
    {id:"perawal",label:"Periode Awal",type:"date",req:1,ex:"2026-12-15",hint:"Tanggal mulai berlaku jaminan."},
    {id:"perakhir",label:"Periode Akhir",type:"readonly",hint:"Otomatis = Periode Awal + Jangka Waktu.",calc:function(v){return (v.perawal&&v.jangka)?addMonths(v.perawal,v.jangka):""}}
  ],submit:"Selanjutnya"},
  {t:"Langkah 5 — Kuesioner Administrasi",intro:"Jawab kuesioner administrasi.",form:[
    {id:"q1",label:"Proyek sedang berjalan sesuai jadwal?",type:"radio",req:1,options:["Ya","Tidak"],ex:"Ya",hint:"Pilih sesuai kondisi proyek."},
    {id:"q2",label:"Principal pernah wanprestasi?",type:"radio",req:1,options:["Ya","Tidak"],ex:"Tidak",hint:"Riwayat wanprestasi principal."},
    {id:"q3",label:"Dokumen kontrak lengkap?",type:"radio",req:1,options:["Ya","Tidak"],ex:"Ya",hint:"Kelengkapan dokumen kontrak."}
  ],submit:"Selanjutnya"},
  {t:"Langkah 6 — Dokumen & Kirim",intro:"Unggah SPK/Kontrak lalu Submit permohonan.",form:[
    {id:"dok",label:"Unggah SPK / Kontrak (PDF/JPG)",type:"file",req:1,hint:"Pilih file SPK kontrak kerja (jpg/jpeg/pdf)."}
  ],submit:"Submit Permohonan",gen:1,ok:"Permohonan Syariah tercatat! Nomor permohonan dibuat & status 'Menunggu Dokumen Bertanda Tangan'."}
 ],
 3:[
  {t:"Unggah Dokumen Bertanda Tangan",intro:"Unduh dokumen, tanda tangani, lalu unggah kembali & submit.",form:[
    {id:"spermohonan",label:"Unggah Surat Permohonan (ttd)",type:"file",req:1,hint:"Unggah Surat Permohonan yang sudah ditandatangani."},
    {id:"spkmgr",label:"Unggah SPKMGR (ttd)",type:"file",req:1,hint:"Unggah SPKMGR yang sudah ditandatangani."}
  ],submit:"Submit Dokumen",ok:"Dokumen bertanda tangan terkirim. Status 'Need Approval' — menunggu Admin Jamkrida."}
 ]
};}

var LS="trn_state_v1";
function load(){try{return JSON.parse(localStorage.getItem(LS))||{}}catch(e){return {}}}
function save(s){try{localStorage.setItem(LS,JSON.stringify(s))}catch(e){}}
var ST=load();if(!ST.tx)ST.tx=[];if(!ST.done)ST.done={};if(typeof ST.xp!=="number")ST.xp=0;
function persist(){save(ST)}
var LVLS=[[0,"Asisten Pemula","🎓"],[30,"Tutor","📘"],[70,"Dosen","🏛️"],[140,"Profesor","⭐"],[240,"Profesor Senior","🌟"]];
function lvl(){var L=LVLS[0];for(var i=0;i<LVLS.length;i++)if(ST.xp>=LVLS[i][0])L=LVLS[i];var nx=LVLS.find(function(x){return x[0]>ST.xp});return {name:L[1],icon:L[2],cur:L[0],next:nx?nx[0]:null}}
var ESC=function(t){return (t==null?"":String(t)).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")};
function rich(t){return ESC(t).replace(/&lt;b&gt;/g,"<b>").replace(/&lt;\/b&gt;/g,"</b>").replace(/&lt;i&gt;/g,"<i>").replace(/&lt;\/i&gt;/g,"</i>")}

/* ===== Style ===== */
var css=document.createElement("style");css.textContent=`
.trn-ov{position:fixed;inset:0;z-index:2147483000;background:#eef2f7;display:none;flex-direction:column;font:14px/1.5 system-ui,Segoe UI,Roboto,Arial,sans-serif;color:#0f2a4a}
.trn-ov.on{display:flex}
.trn-top{display:flex;align-items:center;gap:12px;padding:10px 16px;background:linear-gradient(90deg,#0b3b6f,#1763b6);color:#fff;box-shadow:0 2px 10px rgba(0,0,0,.18);flex:0 0 auto}
.trn-top h1{font-size:16px;margin:0;font-weight:800}
.trn-top .sp{flex:1}
.trn-x{border:0;background:rgba(255,255,255,.16);color:#fff;border-radius:16px;padding:7px 14px;font:700 13px inherit;cursor:pointer}
.trn-x:hover{background:rgba(255,255,255,.3)}
.trn-chip{background:rgba(255,255,255,.16);border-radius:14px;padding:4px 11px;font-size:12px;font-weight:700}
.trn-body{flex:1;min-height:0;overflow:auto}
.trn-home{max-width:1060px;margin:0 auto;padding:22px 20px 60px}
.trn-hero{background:#fff;border:1px solid #d9e2ec;border-radius:18px;padding:20px 22px;box-shadow:0 4px 18px rgba(16,42,74,.06);margin-bottom:18px}
.trn-hero h2{margin:.1em 0 .2em;font-size:20px}
.trn-hero p{margin:.2em 0;color:#415a77}
.trn-name{display:flex;gap:8px;align-items:center;margin-top:12px;flex-wrap:wrap}
.trn-name input{border:1px solid #b9c6d6;border-radius:10px;padding:8px 12px;font:inherit;min-width:220px}
.trn-name button{border:0;background:#1763b6;color:#fff;border-radius:10px;padding:9px 16px;font:700 13px inherit;cursor:pointer}
.trn-sec-h{font-size:13px;font-weight:800;letter-spacing:.4px;text-transform:uppercase;color:#64748b;margin:18px 2px 10px}
.trn-mods{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:12px}
.trn-mod{background:#fff;border:1px solid #d9e2ec;border-radius:14px;padding:15px 16px;cursor:pointer;transition:.15s;position:relative}
.trn-mod.act:hover{border-color:#1763b6;box-shadow:0 6px 18px rgba(23,99,182,.14);transform:translateY(-2px)}
.trn-mod.soon{opacity:.6;cursor:not-allowed}
.trn-mod h3{margin:.1em 0;font-size:15px}.trn-mod small{color:#64748b}
.trn-mod .tag{position:absolute;top:10px;right:10px;font-size:10px;font-weight:800;border-radius:10px;padding:2px 8px}
.trn-mod .tag.a{background:#dcfce7;color:#15803d}.trn-mod .tag.s{background:#e2e8f0;color:#64748b}
.trn-steps{background:#fff;border:1px solid #d9e2ec;border-radius:14px;overflow:hidden;margin-top:6px}
.trn-step{display:flex;gap:12px;align-items:center;padding:11px 15px;border-top:1px solid #eef2f7;cursor:pointer}
.trn-step:first-child{border-top:0}.trn-step:hover{background:#f1f6fc}
.trn-step .no{flex:0 0 30px;height:30px;border-radius:50%;background:#1763b6;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:13px}
.trn-step.ok .no{background:#15803d}
.trn-step .tt{flex:1}.trn-step .tt b{display:block;font-size:14px}.trn-step .tt small{color:#64748b}
.trn-step .ap{font-size:10px;font-weight:800;border-radius:8px;padding:3px 8px}
.ap-MP{background:#e0ecff;color:#1d4ed8}.ap-Core{background:#f3e8ff;color:#7e22ce}.ap-FMS{background:#fff1e0;color:#c2660c}
.trn-resume{position:sticky;bottom:12px;margin:16px auto 0;max-width:1060px}
.trn-resume .in{background:#15803d;color:#fff;border-radius:14px;padding:13px 18px;font-weight:800;box-shadow:0 8px 24px rgba(21,128,61,.3);display:flex;gap:12px;align-items:center;cursor:pointer}
.trn-resume .in:hover{background:#166534}
/* sandbox */
.trn-sb{display:flex;height:100%;min-height:0}
.trn-left{flex:1 1 78%;min-width:0;display:flex;flex-direction:column;background:#eef2f7;position:relative}
.trn-ltop{display:flex;gap:8px;align-items:center;padding:8px 12px;background:#fff;border-bottom:1px solid #e2e8f0;font-size:12px;flex:0 0 auto}
.trn-ltop .u{flex:1;color:#64748b;font-weight:700}
.trn-ltop .sim{font-size:10px;font-weight:800;background:#fef3c7;color:#92600c;border-radius:8px;padding:3px 8px}
.trn-ltop button{border:1px solid #cbd5e1;background:#fff;border-radius:9px;padding:5px 10px;font:700 12px inherit;cursor:pointer}
.trn-screen{flex:1;min-height:0;overflow:auto;padding:0}
.trn-page{min-height:100%;background:#fff;display:flex;flex-direction:column}
.trn-phd{background:linear-gradient(90deg,#0b3b6f,#1763b6);color:#fff;padding:14px 28px;font-weight:800;font-size:16px}
.trn-pbd{flex:1;padding:22px 28px}
.trn-formgrid{display:grid;grid-template-columns:1fr 1fr;gap:14px 26px;max-width:1000px}
.trn-pfoot{padding:14px 28px;border-top:1px solid #e2e8f0;background:#fafbfc;display:flex;justify-content:flex-end;position:sticky;bottom:0}
.trn-fld{margin-bottom:0}
.trn-fld.full{grid-column:1 / -1}
.trn-fld label{display:block;font-size:12.5px;font-weight:700;margin-bottom:5px;color:#334155}
.trn-fld label .req{color:#dc2626}
.trn-fld input,.trn-fld select,.trn-fld textarea{width:100%;box-sizing:border-box;border:1.5px solid #cbd5e1;border-radius:9px;padding:9px 11px;font:inherit;background:#fff;transition:.12s}
.trn-fld textarea{min-height:60px;resize:vertical}
.trn-fld input:focus,.trn-fld select:focus,.trn-fld textarea:focus{outline:0;border-color:#1763b6;box-shadow:0 0 0 3px rgba(23,99,182,.15)}
.trn-fld.ok input,.trn-fld.ok select,.trn-fld.ok textarea{border-color:#22c55e;background:#f0fdf4}
.trn-fld.err input,.trn-fld.err select,.trn-fld.err textarea{border-color:#ef4444;background:#fef2f2}
.trn-fld.hl{background:#fffbeb;border-radius:10px;padding:8px;margin:-8px -8px 8px}
.trn-fld .ro{background:#f1f5f9;border:1.5px dashed #cbd5e1;color:#0f2a4a;font-weight:700;border-radius:9px;padding:9px 11px}
.trn-fld .msg{font-size:11.5px;margin-top:4px;color:#dc2626;display:none}
.trn-fld.err .msg{display:block}
.trn-fld .okmark{display:none;font-size:11.5px;margin-top:4px;color:#15803d;font-weight:700}
.trn-fld.ok .okmark{display:inline}
.trn-radio{display:flex;gap:8px;flex-wrap:wrap}
.trn-radio label{display:flex;align-items:center;gap:6px;border:1.5px solid #cbd5e1;border-radius:9px;padding:7px 14px;cursor:pointer;font-weight:600;margin:0}
.trn-radio label.sel{border-color:#1763b6;background:#eff5ff;color:#1763b6}
.trn-file{border:1.5px dashed #cbd5e1;border-radius:9px;padding:14px;text-align:center;color:#64748b;cursor:pointer;font-size:12.5px}
.trn-file.ok{border-color:#22c55e;background:#f0fdf4;color:#15803d}
.trn-submit{min-width:220px;border:0;background:#1763b6;color:#fff;border-radius:10px;padding:12px 24px;font:800 14px inherit;cursor:pointer}
.trn-submit:hover:not(:disabled){background:#0f4f94}
.trn-submit:disabled{background:#cbd5e1;color:#64748b;cursor:default}
.trn-grid{width:100%;border-collapse:collapse;font-size:12.5px;margin:4px 0 14px}
.trn-grid th,.trn-grid td{border:1px solid #e2e8f0;padding:8px 10px;text-align:left}
.trn-grid th{background:#f1f5f9;font-weight:800}
.trn-emptybox{background:#fff7ed;border:1px dashed #fdba74;border-radius:10px;padding:10px 12px;font-size:12px;color:#9a3412;margin:4px 0 14px}
.trn-mockact{width:100%;border:0;background:#1763b6;color:#fff;border-radius:10px;padding:11px;font:800 13px inherit;cursor:pointer}
.trn-mocklist{margin:0 0 14px;padding-left:18px;font-size:13px;color:#334155}
.trn-mocklist li{margin:5px 0}
.trn-gstage{width:100%;display:flex;justify-content:center;background:#0e1b2e;border-radius:8px;padding:10px;margin:0 0 12px}
.trn-gframe{position:relative;max-width:100%;line-height:0;border-radius:6px;overflow:hidden;box-shadow:0 6px 20px rgba(0,0,0,.35)}
.trn-gframe img{display:block;max-width:100%;height:auto}
.trn-ghot{position:absolute;border:3px solid #1f5bd6;border-radius:4px;box-shadow:0 0 0 2px rgba(255,255,255,.55)}
.trn-gnum{position:absolute;left:-11px;top:-11px;width:22px;height:22px;border-radius:50%;background:#e53935;color:#fff;font:700 12px/22px 'Segoe UI',Arial,sans-serif;text-align:center;box-shadow:0 1px 4px rgba(0,0,0,.4)}
.trn-gcap{font-size:11px;color:#64748b;text-align:center;margin:-4px 0 10px}
/* panel Chi */
.trn-right{flex:0 0 22%;max-width:400px;min-width:300px;display:flex;flex-direction:column;background:#f7fafc;min-height:0;border-left:1px solid #cbd5e1}
.chi-head{padding:12px 14px 8px;background:linear-gradient(160deg,#0b3b6f,#1763b6);color:#fff}
.chi-stage{display:flex;gap:10px;align-items:flex-end}
.chi-bubble{flex:1;background:#fff;color:#0f2a4a;border-radius:12px;padding:9px 11px;font-size:12.5px;position:relative;box-shadow:0 3px 10px rgba(0,0,0,.18);min-height:34px}
.chi-bubble:after{content:"";position:absolute;right:-7px;bottom:12px;border:7px solid transparent;border-left-color:#fff}
.chi-ava{flex:0 0 76px;text-align:center}
.chi-lvl{margin-top:6px;font-size:11px;font-weight:700}
.chi-xp{height:5px;background:rgba(255,255,255,.25);border-radius:3px;margin-top:6px;overflow:hidden}
.chi-xp i{display:block;height:100%;background:#7ee081;border-radius:3px;transition:.5s}
.chi-nav{display:flex;gap:6px;align-items:center;padding:8px 12px;background:#eef3f8;border-bottom:1px solid #e2e8f0;font-size:12px}
.chi-nav b{flex:1}
.chi-nav button{border:1px solid #cbd5e1;background:#fff;border-radius:8px;width:30px;height:28px;font-size:14px;cursor:pointer}
.chi-nav button:disabled{opacity:.4;cursor:default}
.chi-scroll{flex:1;min-height:0;overflow:auto;padding:12px}
.chi-guide{display:flex;align-items:center;gap:8px;background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:8px 11px;margin-bottom:10px;font-size:12px;cursor:pointer}
.chi-guide input{width:16px;height:16px}
.chi-role{background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:9px 11px;margin-bottom:10px;font-size:12px}
.chi-role select{width:100%;margin-top:5px;padding:6px;border:1px solid #cbd5e1;border-radius:8px;font:inherit}
.chi-flds{margin-bottom:10px}
.chi-fl{display:flex;gap:8px;align-items:center;padding:7px 9px;border:1px solid #e6edf4;border-radius:9px;margin-bottom:6px;background:#fff;cursor:pointer;font-size:12px}
.chi-fl:hover{border-color:#8fb4e0;background:#f6faff}
.chi-fl.cur{border-color:#1763b6;box-shadow:0 0 0 2px rgba(23,99,182,.15)}
.chi-fl.ok{background:#f0fdf4;border-color:#86efac}
.chi-fl .dot{flex:0 0 18px;height:18px;border-radius:50%;border:2px solid #cbd5e1;display:flex;align-items:center;justify-content:center;font-size:11px;color:#15803d}
.chi-fl.ok .dot{background:#15803d;border-color:#15803d;color:#fff}
.chi-fl .nm{flex:1}
.chi-cal{border-radius:10px;padding:8px 10px;margin:8px 0;font-size:12px}
.chi-ok{background:#f0fdf4;border:1px solid #bbf7d0;color:#166534}
.chi-warn{background:#fff7ed;border:1px solid #fed7aa;color:#9a3412}
.chi-info{background:#eff6ff;border:1px solid #bfdbfe;color:#1e40af}
.chi-ex{margin:8px 0}
.chi-ex button{width:100%;border:1px solid #1763b6;background:#eef5ff;color:#1763b6;border-radius:9px;padding:8px;font:700 12px inherit;cursor:pointer}
.chi-pt{display:flex;gap:9px;align-items:flex-start;padding:8px 9px;border:1px solid #e6edf4;border-radius:10px;margin-bottom:7px;background:#fff;cursor:pointer}
.chi-pt.done{background:#f0fdf4;border-color:#86efac}
.chi-pt .ck{flex:0 0 20px;height:20px;border-radius:6px;border:2px solid #cbd5e1;display:flex;align-items:center;justify-content:center;font-size:13px;color:#15803d;background:#fff}
.chi-pt.done .ck{background:#15803d;border-color:#15803d;color:#fff}
.chi-pt .tx{flex:1;font-size:12.5px}
.chi-tx{background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px;margin:8px 0}
.chi-tx h5{margin:0 0 6px;font-size:11px;text-transform:uppercase;letter-spacing:.3px;color:#64748b}
.chi-tx .list span{display:inline-block;background:#eef5ff;color:#1763b6;border-radius:7px;padding:3px 8px;margin:3px 3px 0 0;font-weight:700;font-size:12px}
.chi-empty{background:#fff;border:1px dashed #cbd5e1;border-radius:10px;padding:9px 11px;margin-bottom:10px;font-size:12px}
.chi-empty summary{cursor:pointer;font-weight:700;color:#1763b6}
.chi-empty p{margin:7px 0 0;color:#475569}
.chi-foot{padding:10px 12px;border-top:1px solid #e2e8f0;background:#fff;display:flex;gap:8px}
.chi-foot .bk{flex:0 0 42px;border:0;border-radius:10px;padding:10px;background:#e2e8f0;color:#334155;font:800 13px inherit;cursor:pointer}
.trn-fx{position:fixed;inset:0;z-index:2147483600;pointer-events:none;display:none}.trn-fx.on{display:block}
.trn-fx canvas{width:100%;height:100%}
.trn-thumb{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%) scale(0);z-index:2147483601;font-size:120px;pointer-events:none}
.trn-thumb.go{animation:trnpop 1.5s ease forwards}
@keyframes trnpop{0%{transform:translate(-50%,-50%) scale(0) rotate(-25deg)}35%{transform:translate(-50%,-50%) scale(1.15) rotate(8deg)}60%{transform:translate(-50%,-50%) scale(1) rotate(0)}100%{transform:translate(-50%,-55%) scale(1) rotate(0);opacity:0}}
.trn-toast{position:fixed;left:50%;top:20%;transform:translateX(-50%);z-index:2147483602;background:#15803d;color:#fff;padding:12px 20px;border-radius:14px;font-weight:800;box-shadow:0 10px 30px rgba(21,128,61,.4);display:none;text-align:center}
.trn-toast.on{display:block;animation:trnpop2 .4s ease}
@keyframes trnpop2{from{transform:translateX(-50%) scale(.7);opacity:0}to{transform:translateX(-50%) scale(1);opacity:1}}
.trn-modal{position:absolute;inset:0;z-index:50;display:flex;align-items:center;justify-content:center;background:rgba(8,20,36,.5);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);animation:trnfade .25s ease;padding:16px}
@keyframes trnfade{from{opacity:0}to{opacity:1}}
.trn-mcard{width:min(560px,96%);background:#fff;border-radius:18px;box-shadow:0 30px 80px rgba(0,0,0,.55);overflow:hidden;animation:trnmin .3s cubic-bezier(.2,.8,.2,1) both}
@keyframes trnmin{from{opacity:0;transform:translateY(14px) scale(.96)}to{opacity:1;transform:none}}
.trn-mcard .mh{background:linear-gradient(90deg,#0b3b6f,#1763b6);color:#fff;padding:15px 22px;font-weight:800;font-size:16px}
.trn-mcard .mb{padding:18px 24px;font-size:13.5px;color:#334155;line-height:1.6}
.trn-mcard .murl{display:flex;align-items:center;gap:8px;margin-top:12px;background:#f1f5f9;border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;font-size:12.5px;word-break:break-all}
.trn-mcard .murl a{color:#1763b6;font-weight:700;text-decoration:none;font-family:ui-monospace,monospace}
.trn-mcard .mf{padding:2px 24px 20px;text-align:right}
.trn-mclose{background:#1763b6;color:#fff;border:0;border-radius:10px;padding:11px 26px;font:800 14px inherit;cursor:pointer}
.trn-mclose:hover{background:#0f4f94}
.trn-slash{position:absolute;height:3px;background:linear-gradient(90deg,transparent,#fff,#cdefff,#fff,transparent);box-shadow:0 0 16px 5px rgba(205,239,255,.95);z-index:61;pointer-events:none}
@media(max-width:860px){.trn-sb{flex-direction:column}.trn-right{flex:1;max-width:none}.trn-left{flex:1}}
`;document.head.appendChild(css);

/* ===== Chi robot (guru topi toga BERCA) ===== */
function chiSVG(size){var s=size||64;return `<svg width="${s}" height="${s}" viewBox="0 0 80 80" style="filter:drop-shadow(0 3px 4px rgba(0,0,0,.25))">
  <ellipse cx="40" cy="74" rx="18" ry="4" fill="rgba(0,0,0,.12)"/>
  <rect x="38.5" y="8" width="3" height="7" fill="#9fb6d6"/><circle cx="40" cy="7" r="3" fill="#ff5d5d"><animate attributeName="r" values="3;3.6;3" dur="1.4s" repeatCount="indefinite"/></circle>
  <rect x="24" y="14" width="32" height="6" rx="2" fill="#15314f"/><polygon points="40,8 62,16 40,24 18,16" fill="#1b3c61"/><polygon points="40,10 57,16 40,22 23,16" fill="#24507f"/>
  <text x="40" y="18.3" text-anchor="middle" font-size="5.2" font-weight="800" fill="#ffd66b" font-family="Arial">BERCA</text>
  <circle cx="58" cy="16" r="1.6" fill="#ffd66b"/><path d="M58 16 L60 27" stroke="#ffd66b" stroke-width="1.3"/><circle cx="60" cy="28" r="1.8" fill="#ffd66b"/>
  <rect x="22" y="22" width="36" height="30" rx="11" fill="#dbe8fb" stroke="#9fb6d6"/>
  <rect x="27" y="29" width="26" height="15" rx="7" fill="#0f2a4a"/>
  <circle cx="34" cy="36.5" r="3.4" fill="#5fe0ff"><animate attributeName="r" values="3.4;3.4;0.6;3.4" keyTimes="0;.9;.95;1" dur="4s" repeatCount="indefinite"/></circle>
  <circle cx="46" cy="36.5" r="3.4" fill="#5fe0ff"><animate attributeName="r" values="3.4;3.4;0.6;3.4" keyTimes="0;.9;.95;1" dur="4s" repeatCount="indefinite"/></circle>
  <rect x="35.5" y="46" width="9" height="2.4" rx="1.2" fill="#2a4a6a"/>
  <rect x="27" y="53" width="26" height="18" rx="7" fill="#dbe8fb" stroke="#9fb6d6"/><circle cx="40" cy="61" r="3.2" fill="#8fd1ff"/>
 </svg>`;}

/* ===== Overlay ===== */
var ov=document.createElement("div");ov.className="trn-ov";ov.innerHTML=
 `<div class="trn-top"><h1>🎓 Training NCSGF</h1><span class="trn-chip" id="trnWho"></span><span class="sp"></span>
   <span class="trn-chip" id="trnLvl"></span><button class="trn-x" id="trnClose">✕ Tutup</button></div>
  <div class="trn-body" id="trnBody"></div>`;
document.body.appendChild(ov);
var fx=document.createElement("div");fx.className="trn-fx";fx.innerHTML='<canvas></canvas>';document.body.appendChild(fx);
var thumb=document.createElement("div");thumb.className="trn-thumb";thumb.textContent="👍";document.body.appendChild(thumb);
var toast=document.createElement("div");toast.className="trn-toast";document.body.appendChild(toast);
var body=ov.querySelector("#trnBody");
ov.querySelector("#trnClose").onclick=closeOv;
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&ov.classList.contains("on")&&!SB)closeOv()});
function topbar(){ov.querySelector("#trnWho").textContent=ST.user?("👤 "+ST.user):"";var L=lvl();ov.querySelector("#trnLvl").innerHTML="Chi "+L.icon+" "+L.name+" · "+ST.xp+" XP";}
function openOv(){ov.classList.add("on");topbar();home();}
function closeOv(){ov.classList.remove("on");SB=null;}

/* ===== Halaman 1 ===== */
var SB=null;
function home(){SB=null;var L=lvl();
 body.innerHTML=`<div class="trn-home">
  <div class="trn-hero"><div style="display:flex;gap:16px;align-items:center">
    <div>${chiSVG(72)}</div>
    <div style="flex:1"><h2>Halo${ST.user?(", "+ESC(ST.user)):""}! Saya <b>Chi</b>, guru latihan Anda.</h2>
     <p>Pilih alur, lalu berlatih di form simulasi. Saya pandu tiap kolom, periksa isian, dan rayakan tiap langkah selesai. ${L.icon} <b>${L.name}</b> · ${ST.xp} XP.</p>
     <div class="trn-name"><input id="trnName" placeholder="Nama / username Anda" value="${ST.user?ESC(ST.user):""}"><button id="trnNameB">Simpan</button></div>
    </div></div></div>
  <div class="trn-sec-h">Modul</div>
  <div class="trn-mods">
   <div class="trn-mod act" id="modSbsy"><span class="tag a">AKTIF</span><h3>🛡️ Surety Bond Syariah</h3><small>Pengajuan end-to-end: MP → Core → FMS</small></div>
   <div class="trn-mod act" id="modSb"><span class="tag a">AKTIF</span><h3>🛡️ Surety Bond</h3><small>Pengajuan end-to-end: MP → Core → FMS</small></div>
   <div class="trn-mod act" id="modCb"><span class="tag a">AKTIF</span><h3>📦 Customs Bond</h3><small>Via deposit agen: MP → Core → FMS</small></div>
   <div class="trn-mod act" id="modClaim"><span class="tag a">AKTIF</span><h3>📩 Klaim</h3><small>Pengajuan klaim: MP → Core → FMS</small></div>
  </div>
  <div id="trnFlowArea"></div></div>`;
 body.querySelector("#trnNameB").onclick=function(){ST.user=body.querySelector("#trnName").value.trim();persist();topbar();home();};
 body.querySelector("#trnName").addEventListener("keydown",function(e){if(e.key==="Enter")body.querySelector("#trnNameB").click()});
 body.querySelector("#modSbsy").onclick=function(){setModule('sbsy')};
 var _mc={modSb:'sb',modCb:'cb',modClaim:'claim'};Object.keys(_mc).forEach(function(mid){var el=body.querySelector('#'+mid);if(el)el.onclick=function(){setModule(_mc[mid])}});
 showFlow();
}
var TRNF_SBSY=TRNF;
function stripH(t){return String(t||"").replace(/<[^>]+>/g,"").replace(/&amp;/g,"&").replace(/&rarr;/g,"->").trim();}
function genTRNF(flowId,title,sub){try{var D=(typeof DATA!=='undefined'?DATA:(window.DATA||null));if(!D||!D.flows)return null;var f=D.flows.filter(function(x){return x.id==flowId})[0];if(!f)return null;var byStep={};f.slides.forEach(function(sl){(byStep[sl.step]=byStep[sl.step]||[]).push(sl)});var steps=(f.steps||[]).map(function(st){return {no:st.no,title:st.title,app:st.app,actor:st.actor,ref:st.ref,screens:(byStep[st.no]||[]).map(function(sl){return {t:sl.title,img:sl.img,acts:sl.acts||[],p:(sl.acts||[]).map(function(a){return a.t}),ok:sl.ok,warn:sl.warn};})};});return {id:flowId,title:title,sub:sub||f.sub||"",apps:f.apps||TRNF.apps,roles:{},steps:steps};}catch(e){return null;}}
var MODS={};
function getMod(id){if(id=='sbsy')return TRNF_SBSY;if(!(id in MODS)){var meta={sb:['Surety Bond','Pengajuan Surety Bond end-to-end'],cb:['Customs Bond','Custom Bond via deposit agen'],claim:['Klaim','Pengajuan klaim end-to-end']}[id];MODS[id]=meta?genTRNF(id,meta[0],meta[1]):null;}return MODS[id];}
function setModule(id){var m=getMod(id);if(!m){alert('Modul belum tersedia.');return;}TRNF=m;SB=null;try{[].forEach.call(body.querySelectorAll('.trn-mod'),function(e){e.classList.remove('sel')});}catch(e){}showFlow();}
function showFlow(){var area=body.querySelector("#trnFlowArea");if(!area)return;var steps=TRNF.steps;
 var rows=steps.map(function(s){var rk=TRNF.roles[s.rk];return `<div class="trn-step${ST.done[TRNF.id+"_"+s.no]?" ok":""}" data-step="${s.no}">
   <div class="no">${ST.done[TRNF.id+"_"+s.no]?"✓":s.no}</div><div class="tt"><b>${ESC(s.title)}</b><small>${ESC(rk?rk.name:s.actor)}</small></div>
   <span class="ap ap-${s.app}">${s.app}</span></div>`}).join("");
 area.innerHTML=`<div class="trn-sec-h">Alur ${ESC(TRNF.title)} — ${steps.length} langkah</div><div class="trn-steps">${rows}</div>`;
 area.querySelectorAll(".trn-step").forEach(function(e){e.onclick=function(){openSB(+e.dataset.step,0)}});
 if(ST.last&&ST.last.mod===TRNF.id){var s=steps.find(function(x){return x.no===ST.last.step});if(s){var r=document.createElement("div");r.className="trn-resume";
   r.innerHTML=`<div class="in" id="trnResume">↩️ <div>Step terakhir yang dilakukan: <b>Langkah ${s.no} — ${ESC(s.title)}</b><br><small style="font-weight:600;opacity:.9">Klik untuk lanjut</small></div></div>`;
   body.querySelector(".trn-home").appendChild(r);r.querySelector("#trnResume").onclick=function(){openSB(ST.last.step,ST.last.screen||0)};}}
}

/* ===== Halaman 2 — Sandbox replika ===== */
var GSHOT=null;
function ensureGSHOT(){if(GSHOT)return;GSHOT={};try{var D=(typeof DATA!=='undefined'?DATA:(window.DATA||null));if(!D||!D.flows)return;var f=D.flows.filter(function(x){return x.id=='sb_syariah'})[0];if(!f)return;f.slides.forEach(function(sl){if(sl&&sl.title!=null&&GSHOT[sl.title]==null)GSHOT[sl.title]={img:sl.img,acts:sl.acts||[]};});}catch(e){}}
function gshotHTML(sc){try{ensureGSHOT();var g=sc.img?{img:sc.img,acts:sc.acts||[]}:(GSHOT&&GSHOT[sc.t]);if(!g)return"";var D=(typeof DATA!=='undefined'?DATA:(window.DATA||null));var src=D&&D.img&&D.img[g.img];if(!src)return"";var boxes=(g.acts||[]).map(function(a,i){var b=(a&&a.b)||[45,45,10,10];return '<div class="trn-ghot" style="left:'+b[0]+'%;top:'+b[1]+'%;width:'+b[2]+'%;height:'+b[3]+'%"><span class="trn-gnum">'+(i+1)+'</span></div>';}).join("");return '<div class="trn-gstage"><div class="trn-gframe"><img src="'+src+'" alt="">'+boxes+'</div></div><div class="trn-gcap">Tampilan layar sebenarnya (dari panduan) · kotak = titik aksi</div>';}catch(e){return"";}}
function screensFor(step){if(TRNF.id=='sbsy'){var rs=RSTEPS()[step.no];if(rs)return rs;}
 // fallback langkah 4–20: layar simulasi dari skrip guide
 ensureGSHOT();return step.screens.map(function(sc){var g=(GSHOT&&GSHOT[sc.t])||{};return {t:sc.t,mock:1,img:g.img,acts:g.acts,points:sc.p||[],ok:sc.ok,warn:sc.warn,action:"Tandai langkah ini selesai di aplikasi ✓"}});}

function openSB(stepNo,scrIdx,silent){var step=TRNF.steps.find(function(s){return s.no===stepNo});if(!step)return;
 var scrs=screensFor(step);
 SB={step:step,scrs:scrs,scr:Math.min(scrIdx||0,scrs.length-1),vals:{},focus:null,ticks:{}};
 ST.last={mod:TRNF.id,step:stepNo,screen:SB.scr};persist();
 body.innerHTML=`<div class="trn-sb"><div class="trn-left">
   <div class="trn-ltop"><button id="sbBack">← Daftar</button><span class="u" id="sbApp"></span><span class="sim">LATIHAN · SIMULASI</span></div>
   <div class="trn-screen" id="sbScreen"></div></div>
   <div class="trn-right" id="chiPanel"></div></div>`;
 body.querySelector("#sbBack").onclick=home;
 render();
 if(!silent)trainingIntro(step);
}
function curScreen(){return SB.scrs[SB.scr]}
function render(){renderLeft();renderChi();}

function renderLeft(){var step=SB.step,sc=curScreen(),app=TRNF.apps[step.app];
 body.querySelector("#sbApp").textContent=app.name+" — "+(sc.t||step.title);
 var host=body.querySelector("#sbScreen");
 if(sc.form){ host.innerHTML=`<div class="trn-page"><div class="trn-phd">${ESC(sc.t)}</div><div class="trn-pbd"><div class="trn-formgrid" id="sbForm"></div></div><div class="trn-pfoot"><button class="trn-submit" id="sbSubmit" disabled>${ESC(sc.submit||"Lanjut")}</button></div></div>`;
   renderForm(body.querySelector("#sbForm"),sc); }
 else { // mock / grid / action
   var inner="";
   inner+=gshotHTML(sc);
   if(sc.grid){inner+='<table class="trn-grid">'+sc.grid.map(function(r,i){var tag=i===0?"th":"td";return "<tr>"+r.map(function(c){return "<"+tag+">"+ESC(c)+"</"+tag+">"}).join("")+"</tr>"}).join("")+'</table>';}
   if(sc.empty){inner+='<div class="trn-emptybox">❓ <b>Kosong/berbeda?</b> '+ESC(sc.empty.why)+'</div>';}
   if(sc.points&&sc.points.length){inner+='<ul class="trn-mocklist">'+sc.points.map(function(p){return "<li>"+rich(p)+"</li>"}).join("")+'</ul>';}
   host.innerHTML=`<div class="trn-page"><div class="trn-phd">${ESC(sc.t||step.title)}</div><div class="trn-pbd">${inner}</div><div class="trn-pfoot"><button class="trn-submit" id="sbAct">${ESC(sc.action||"Lanjut")}</button></div></div>`;
   body.querySelector("#sbAct").onclick=function(){nextScreen();};
 }
}

function renderForm(el,sc){var vals=SB.vals;
 el.innerHTML=sc.form.map(function(f){return fieldHTML(f,vals)}).join("");
 sc.form.forEach(function(f){wireField(el,f)});
 recalc(el,sc);refreshSubmit(el,sc);
 var sb=body.querySelector("#sbSubmit");if(sb)sb.onclick=function(){submitForm(sc);};
}
function fieldHTML(f,vals){var v=vals[f.id]!=null?vals[f.id]:"";var req=f.req?' <span class="req">*</span>':"";
 var inner="";
 if(f.type==="readonly"){inner='<div class="ro" id="ro_'+f.id+'">'+(ESC(v)||"—")+'</div>';}
 else if(f.type==="select"){inner='<select data-f="'+f.id+'"><option value="">— pilih —</option>'+(f.options||[]).map(function(o){return '<option'+(v===o?" selected":"")+'>'+ESC(o)+'</option>'}).join("")+'</select>';}
 else if(f.type==="textarea"){inner='<textarea data-f="'+f.id+'" placeholder="'+ESC(f.ex||"")+'">'+ESC(v)+'</textarea>';}
 else if(f.type==="radio"){inner='<div class="trn-radio" data-f="'+f.id+'">'+(f.options||[]).map(function(o){return '<label class="'+(v===o?"sel":"")+'"><input type="radio" name="r_'+f.id+'" value="'+ESC(o)+'"'+(v===o?" checked":"")+'>'+ESC(o)+'</label>'}).join("")+'</div>';}
 else if(f.type==="file"){inner='<div class="trn-file'+(v?" ok":"")+'" data-f="'+f.id+'">'+(v?("📎 "+ESC(v)):"📎 Klik untuk pilih file (simulasi)")+'</div>';}
 else {var t=f.type==="password"?"password":(f.type==="number"?"number":(f.type==="date"?"date":"text"));inner='<input type="'+t+'" data-f="'+f.id+'" value="'+ESC(v)+'" placeholder="'+ESC(f.ex&&f.type!=="password"?f.ex:"")+'">';}
 var full=(f.type==="textarea"||f.type==="file"||f.type==="radio")?" full":"";
 return '<div class="trn-fld'+full+'" data-fld="'+f.id+'"><label>'+ESC(f.label)+req+'</label>'+inner+'<div class="msg" id="msg_'+f.id+'"></div><span class="okmark">✓ sesuai</span></div>';
}
function wireField(el,f){var fld=el.querySelector('[data-fld="'+f.id+'"]');if(!fld)return;
 function onFocus(){SB.focus=f.id;chiFocus(f);highlight(f.id);}
 if(f.type==="readonly")return;
 if(f.type==="radio"){fld.querySelectorAll('input[type=radio]').forEach(function(r){r.addEventListener("focus",onFocus);r.addEventListener("change",function(){SB.vals[f.id]=r.value;fld.querySelectorAll(".trn-radio label").forEach(function(l){l.classList.remove("sel")});r.closest("label").classList.add("sel");validateField(el,f,1);afterChange(el,f);});});return;}
 if(f.type==="file"){var box=fld.querySelector(".trn-file");box.addEventListener("click",function(){SB.vals[f.id]="dokumen_latihan_"+f.id+".pdf";box.classList.add("ok");box.textContent="📎 "+SB.vals[f.id];validateField(el,f,1);afterChange(el,f);chiSay("File simulasi terlampir 👍");});box.addEventListener("mouseenter",function(){SB.focus=f.id;chiFocus(f);});return;}
 var inp=fld.querySelector("[data-f]");if(!inp)return;
 inp.addEventListener("focus",onFocus);
 inp.addEventListener("input",function(){SB.vals[f.id]=inp.value;recalc(el,curScreen());validateField(el,f,0);refreshSubmit(el,curScreen());syncChiList();});
 inp.addEventListener("change",function(){SB.vals[f.id]=inp.value;validateField(el,f,1);afterChange(el,f);});
 inp.addEventListener("blur",function(){validateField(el,f,1);});
}
function afterChange(el,f){recalc(el,curScreen());var okNow=validateField(el,f,1);refreshSubmit(el,curScreen());syncChiList();
 if(okNow&&SB.guided){ // auto-maju ke kolom wajib berikut yang kosong
   var sc=curScreen(),idx=sc.form.findIndex(function(x){return x.id===f.id});
   for(var i=idx+1;i<sc.form.length;i++){var nf=sc.form[i];if(nf.type==="readonly")continue;var nv=SB.vals[nf.id];if(nf.req&&(!nv||nv==="")){var ne=el.querySelector('[data-fld="'+nf.id+'"] [data-f]')||el.querySelector('[data-fld="'+nf.id+'"] input');if(ne){ne.focus();}break;}}
 }
}
function validateField(el,f,strict){if(f.type==="readonly")return true;var fld=el.querySelector('[data-fld="'+f.id+'"]');if(!fld)return true;
 var v=SB.vals[f.id]||"";var msg="";
 if((v===""||v==null)){ if(strict&&f.req)msg="Kolom ini wajib diisi."; else {fld.classList.remove("ok","err");return !f.req;} }
 if(!msg&&f.validate){msg=f.validate(v,SB.vals)||"";}
 var mEl=fld.querySelector(".msg");if(mEl)mEl.textContent=msg;
 if(msg){fld.classList.add("err");fld.classList.remove("ok");if(strict)chiErr(f,msg);return false;}
 fld.classList.remove("err");fld.classList.add("ok");return true;
}
function recalc(el,sc){sc.form&&sc.form.forEach(function(f){if(f.type==="readonly"&&f.calc){var val=f.calc(SB.vals)||"";SB.vals[f.id]=val;var ro=el.querySelector("#ro_"+f.id);if(ro)ro.textContent=val||"—";}});}
function allValid(sc){return sc.form.every(function(f){if(f.type==="readonly")return true;var v=SB.vals[f.id]||"";if(f.req&&(v===""||v==null))return false;if(f.validate&&f.validate(v,SB.vals))return false;return true;});}
function refreshSubmit(el,sc){var b=body.querySelector("#sbSubmit");if(b)b.disabled=!allValid(sc);}
function highlight(id){var el=body.querySelector("#sbForm");if(!el)return;el.querySelectorAll(".trn-fld").forEach(function(x){x.classList.toggle("hl",SB.guided&&x.dataset.fld===id)});}

function submitForm(sc){
 if(sc.gen){var num="PNJS-2026-"+("00000"+Math.floor(Math.random()*899999+100000)).slice(-6);SB.vals.__tx=num;if(ST.tx.indexOf(num)<0){ST.tx.unshift(num);if(ST.tx.length>30)ST.tx.pop();}persist();}
 if(SB.scr>=SB.scrs.length-1){completeStep(SB.step,sc);}
 else{nextScreen();chiSay(sc.ok?rich(sc.ok):"Bagus! Lanjut ke bagian berikutnya 👍");}
}
function nextScreen(){if(SB.scr<SB.scrs.length-1){SB.scr++;SB.focus=null;ST.last={mod:TRNF.id,step:SB.step.no,screen:SB.scr};persist();render();}else{completeStep(SB.step,curScreen());}}
function prevScreen(){if(SB.scr>0){SB.scr--;SB.focus=null;ST.last={mod:TRNF.id,step:SB.step.no,screen:SB.scr};persist();render();}}

/* ===== Panel Chi ===== */
function renderChi(){var step=SB.step,sc=curScreen(),app=TRNF.apps[step.app],rk=TRNF.roles[step.rk],L=lvl();
 var pane=body.querySelector("#chiPanel");
 var roleOpts=Object.keys(TRNF.roles).map(function(k){var r=TRNF.roles[k];return '<option value="'+k+'"'+((ST.role||step.rk)===k?" selected":"")+'>'+ESC(r.name)+'</option>'}).join("");
 var txlist=ST.tx.length?('<div class="list">'+ST.tx.map(function(t){return "<span>"+ESC(t)+"</span>"}).join("")+'</div>'):'<div class="list" style="color:#94a3b8;font-size:12px">Belum ada nomor.</div>';
 var mid="";
 if(sc.form){mid='<div class="chi-flds" id="chiFlds">'+sc.form.filter(function(f){return f.type!=="readonly"}).map(function(f){var done=validState(f);return '<div class="chi-fl'+(done?" ok":"")+'" data-fl="'+f.id+'"><div class="dot">'+(done?"✓":"")+'</div><div class="nm">'+ESC(f.label)+'</div></div>'}).join("")+'</div>'
   +(hasEx(sc)?'<div class="chi-ex"><button id="chiFill">⚡ Isi contoh otomatis</button></div>':"");}
 else{mid=(sc.points&&sc.points.length?('<div class="chi-flds">'+sc.points.map(function(p,i){return '<div class="chi-pt'+(SB.ticks[SB.scr+"_"+i]?" done":"")+'" data-pi="'+i+'"><div class="ck">'+(SB.ticks[SB.scr+"_"+i]?"✓":"")+'</div><div class="tx">'+rich(p)+'</div></div>'}).join("")+'</div>'):"")
   +(sc.empty?'':'')
   +'<div class="chi-info chi-cal">Ikuti layar aplikasi aslinya untuk langkah ini, lalu klik tombol di kiri untuk menandai selesai.</div>';}
 pane.innerHTML=`
  <div class="chi-head"><div class="chi-stage"><div class="chi-bubble" id="chiMsg">${rich(sc.intro||("Langkah "+step.no+": "+step.title))}</div>
    <div class="chi-ava">${chiSVG(60)}<div class="chi-lvl">${L.icon} ${L.name}</div></div></div>
    <div class="chi-xp"><i style="width:${L.next?Math.min(100,Math.round((ST.xp-L.cur)/(L.next-L.cur)*100)):100}%"></i></div></div>
  <div class="chi-nav"><button id="chiPrev" ${SB.scr<=0?"disabled":""}>‹</button><b>Layar ${SB.scr+1}/${SB.scrs.length} — ${ESC(sc.t||step.title)}</b><button id="chiNext" ${SB.scr>=SB.scrs.length-1?"disabled":""}>›</button></div>
  <div class="chi-scroll">
    <label class="chi-guide"><input type="checkbox" id="chiGuide" ${SB.guided?"checked":""}> 🧭 Mode panduan Chi (tandai prasyarat & auto-maju kolom)</label>
    <div class="chi-role">🧑‍💼 Peran: <b>${ESC(rk?rk.name:step.actor)}</b> · ${ESC(app.name)}<select id="chiRole">${roleOpts}</select><div id="chiLogin" style="margin-top:6px;font-size:11.5px;color:#475569"></div></div>
    <details class="chi-empty"><summary>❓ Halaman/grid kosong?</summary><p>${ESC(EMPTY(step.app))}</p></details>
    ${mid}
    ${sc.warn?'<div class="chi-cal chi-warn">⚠️ '+rich(sc.warn)+'</div>':""}
    <div class="chi-tx"><h5>Nomor transaksi tersimpan</h5>${txlist}</div>
  </div>
  <div class="chi-foot"><button class="bk" id="chiBack">⌂</button></div>`;
 // guided toggle
 pane.querySelector("#chiGuide").onchange=function(){SB.guided=this.checked;render();};
 // role + login
 var selR=pane.querySelector("#chiRole");selR.value=(ST.role||step.rk);
 function showLogin(){var r=TRNF.roles[selR.value];pane.querySelector("#chiLogin").innerHTML=r&&r.login&&r.login.length?("<b>Cara login:</b> "+r.login.map(rich).join(" → ")):(r?("<i>"+ESC(r.task)+"</i>"):"")}
 selR.onchange=function(){ST.role=this.value;persist();showLogin();};showLogin();
 pane.querySelector("#chiPrev").onclick=prevScreen;pane.querySelector("#chiNext").onclick=function(){nextScreen();};
 pane.querySelector("#chiBack").onclick=home;
 // field list click → focus field
 pane.querySelectorAll(".chi-fl").forEach(function(e){e.onclick=function(){var id=e.dataset.fl;var inp=body.querySelector('#sbForm [data-fld="'+id+'"] [data-f]')||body.querySelector('#sbForm [data-fld="'+id+'"] input');if(inp)inp.focus();else{var f=sc.form.find(function(x){return x.id===id});if(f)chiFocus(f);}}});
 // mock point ticks
 pane.querySelectorAll(".chi-pt").forEach(function(e){e.onclick=function(){var k=SB.scr+"_"+e.dataset.pi;SB.ticks[k]=!SB.ticks[k];e.classList.toggle("done",!!SB.ticks[k]);e.querySelector(".ck").textContent=SB.ticks[k]?"✓":"";}});
 // fill example
 var fb=pane.querySelector("#chiFill");if(fb)fb.onclick=function(){fillExample(sc);};
}
function validState(f){if(f.type==="readonly")return false;var v=SB.vals[f.id]||"";if(v===""||v==null)return false;if(f.validate&&f.validate(v,SB.vals))return false;return true;}
function hasEx(sc){return sc.form&&sc.form.some(function(f){return f.ex&&f.type!=="password"&&f.type!=="file"})}
function syncChiList(){var box=body.querySelector("#chiFlds");if(!box)return;var sc=curScreen();if(!sc.form)return;
 box.querySelectorAll(".chi-fl").forEach(function(e){var f=sc.form.find(function(x){return x.id===e.dataset.fl});if(!f)return;var ok=validState(f);e.classList.toggle("ok",ok);e.querySelector(".dot").textContent=ok?"✓":"";});}
function fillExample(sc){var el=body.querySelector("#sbForm");sc.form.forEach(function(f){if(f.type==="readonly")return;if(f.ex==null||f.type==="file"||f.type==="password")return;SB.vals[f.id]=f.ex;});
 renderForm(el,sc);recalc(el,sc);sc.form.forEach(function(f){validateField(el,f,1)});refreshSubmit(el,sc);syncChiList();chiSay("Saya isikan contohnya. Pelajari polanya, lalu coba ubah/isi sendiri ya 😊");}

function chiFocus(f){var ex=(f.ex&&f.type!=="password"&&f.type!=="file")?(' Contoh: <b>'+ESC(f.ex)+'</b>.'):"";chiSay('<b>'+ESC(f.label)+'</b> — '+rich(f.hint||"")+ex);
 body.querySelectorAll&&body.querySelectorAll(".chi-fl").forEach(function(e){e.classList.toggle("cur",e.dataset.fl===f.id)});}
function chiErr(f,msg){chiSay('⚠️ <b>'+ESC(f.label)+'</b>: '+ESC(msg)+' '+((f.ex&&f.type!=="password")?('Contoh benar: <b>'+ESC(f.ex)+'</b>.'):""));}
function chiSay(html){var m=body.querySelector("#chiMsg");if(m)m.innerHTML=html;}
function EMPTY(app){return ({MP:"Daftar kosong biasanya karena peran yang login bukan pemilik data, Prinsip Usaha belum Syariah, atau permohonan belum sampai tahap ini.",
 Core:"Kosong di Core umumnya karena akun belum punya role/menu tahap ini, atau permohonan belum diteruskan dari tahap sebelumnya.",
 FMS:"Data FMS kosong biasanya karena invoice/pembayaran dari Core belum tersinkron, atau Organization bukan SYARIAH."}[app]||"")}

/* ===== Selesai langkah + efek ===== */
function completeStep(step,sc){var first=!ST.done[TRNF.id+"_"+step.no];ST.done[TRNF.id+"_"+step.no]=true;if(first)ST.xp+=10;persist();topbar();
 fireworks();thumbUp();
 var extra=sc&&sc.vals&&sc.vals.__tx?"":"";var num=SB.vals.__tx;
 showToast((first?"🎉 Langkah "+step.no+" selesai! (+10 XP)":"✓ Langkah "+step.no+" selesai")+(num?("\nNo. "+num):""));
 chiSay("🎉 Hebat! Anda menyelesaikan <b>Langkah "+step.no+"</b>."+(num?(" Nomor permohonan: <b>"+ESC(num)+"</b>."):"")+(step.no<TRNF.steps.length?" Lanjut ke langkah berikutnya?":" Seluruh alur selesai! 🏆"));
 setTimeout(function(){var nx=TRNF.steps.find(function(s){return s.no===step.no+1});if(nx)openSB(nx.no,0,true);else home();},1800);
}
function showToast(t){toast.innerHTML=ESC(t).replace(/\n/g,"<br>");toast.classList.add("on");setTimeout(function(){toast.classList.remove("on")},2000);}
function thumbUp(){thumb.classList.remove("go");void thumb.offsetWidth;thumb.classList.add("go");}
function fireworks(){fx.classList.add("on");var cv=fx.querySelector("canvas"),W=cv.width=innerWidth,H=cv.height=innerHeight,ctx=cv.getContext("2d");
 var ps=[],cols=["#ff5d5d","#ffd166","#06d6a0","#4cc9f0","#b388ff","#f72585"];
 function burst(x,y){for(var i=0;i<46;i++){var a=Math.random()*6.283,sp=2+Math.random()*5;ps.push({x:x,y:y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,life:1,c:cols[(Math.random()*cols.length)|0]})}}
 for(var i=0;i<5;i++)burst(W*(.2+Math.random()*.6),H*(.2+Math.random()*.4));var t0=Date.now();
 (function anim(){ctx.clearRect(0,0,W,H);var alive=false;ps.forEach(function(p){if(p.life<=0)return;alive=true;p.x+=p.vx;p.y+=p.vy;p.vy+=.08;p.vx*=.99;p.life-=.016;ctx.globalAlpha=Math.max(p.life,0);ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(p.x,p.y,3,0,6.283);ctx.fill();});ctx.globalAlpha=1;if(Date.now()-t0<1500&&alive)requestAnimationFrame(anim);else fx.classList.remove("on");})();}

/* ===== Popup mode latihan + efek belah samurai ===== */
function trainingIntro(step){
 var app=TRNF.apps[step.app];var left=body.querySelector(".trn-left");if(!left)return;
 var m=document.createElement("div");m.className="trn-modal";
 m.innerHTML='<div class="trn-mcard" id="trnMcard">'
  +'<div class="mh">ℹ️ Mode Latihan — '+ESC(app.name)+'</div>'
  +'<div class="mb">Halaman ini adalah <b>replika/simulasi</b> dari halaman aplikasi yang sebenarnya, dibuat khusus untuk latihan. Beberapa tampilan atau detail <b>mungkin sedikit berbeda</b> atau telah berubah dibanding aplikasi aslinya — anggap sebagai panduan, bukan salinan persis.<br><br>Jika Anda sudah familiar dengan alur dan penggunaannya, Anda dapat langsung mengakses aplikasi aslinya di:'
  +'<div class="murl">🔗 <a href="'+ESC(app.url)+'" target="_blank" rel="noopener">'+ESC(app.url)+'</a></div></div>'
  +'<div class="mf"><button class="trn-mclose" id="trnMclose">Tutup &amp; Mulai Latihan</button></div></div>';
 left.appendChild(m);
 m.querySelector("#trnMclose").onclick=function(){var card=m.querySelector("#trnMcard");samuraiSplit(card,m,function(){try{m.remove()}catch(e){}});};
}
function samuraiSplit(card,container,onDone){
 var r=card.getBoundingClientRect(),cr=container.getBoundingClientRect();
 var ox=r.left-cr.left,oy=r.top-cr.top;
 var top=document.createElement("div"),bot=document.createElement("div");
 [top,bot].forEach(function(h){h.style.cssText="position:absolute;left:"+ox+"px;top:"+oy+"px;width:"+r.width+"px;height:"+r.height+"px;overflow:hidden;z-index:60;will-change:transform,opacity";
   var c=card.cloneNode(true);c.style.margin="0";c.style.animation="none";c.style.width=r.width+"px";c.style.boxShadow="0 30px 80px rgba(0,0,0,.55)";h.appendChild(c);container.appendChild(h);});
 top.style.clipPath=top.style.webkitClipPath="polygon(0 0,100% 0,100% 42%,0 58%)";
 bot.style.clipPath=bot.style.webkitClipPath="polygon(0 58%,100% 42%,100% 100%,0 100%)";
 card.style.visibility="hidden";
 var slash=document.createElement("div");slash.className="trn-slash";
 slash.style.top=(oy+r.height*0.5)+"px";slash.style.left=(ox-r.width*0.12)+"px";slash.style.width=(r.width*1.24)+"px";
 slash.style.transform="rotate(-9deg) scaleX(0)";slash.style.transformOrigin="center";container.appendChild(slash);
 samuraiSound();
 try{slash.animate([{transform:"rotate(-9deg) scaleX(0)",opacity:0},{transform:"rotate(-9deg) scaleX(1)",opacity:1,offset:.45},{transform:"rotate(-9deg) scaleX(1)",opacity:0}],{duration:430,easing:"ease-out"});}catch(e){}
 setTimeout(function(){try{
   top.animate([{transform:"translate(0,0) rotate(0)",opacity:1},{transform:"translate(-44px,-130%) rotate(-7deg)",opacity:0}],{duration:620,easing:"cubic-bezier(.4,0,.2,1)",fill:"forwards"});
   bot.animate([{transform:"translate(0,0) rotate(0)",opacity:1},{transform:"translate(44px,130%) rotate(7deg)",opacity:0}],{duration:620,easing:"cubic-bezier(.4,0,.2,1)",fill:"forwards"});
 }catch(e){}},170);
 setTimeout(function(){try{top.remove();bot.remove();slash.remove()}catch(e){}if(onDone)onDone();},800);
}
function samuraiSound(){try{var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;var ac=new AC(),t=ac.currentTime,dur=0.5;
 var buf=ac.createBuffer(1,Math.floor(ac.sampleRate*dur),ac.sampleRate),d=buf.getChannelData(0);
 for(var i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,2.2);
 var src=ac.createBufferSource();src.buffer=buf;
 var bp=ac.createBiquadFilter();bp.type="bandpass";bp.Q.value=7;bp.frequency.setValueAtTime(5200,t);bp.frequency.exponentialRampToValueAtTime(1100,t+0.42);
 var g=ac.createGain();g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.5,t+0.008);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
 src.connect(bp);bp.connect(g);g.connect(ac.destination);src.start(t);src.stop(t+dur);
 [3200,4300,5600].forEach(function(f){var o=ac.createOscillator();o.type="triangle";o.frequency.setValueAtTime(f,t);var og=ac.createGain();og.gain.setValueAtTime(0.0001,t);og.gain.exponentialRampToValueAtTime(0.12,t+0.015);og.gain.exponentialRampToValueAtTime(0.0001,t+0.5);o.connect(og);og.connect(ac.destination);o.start(t);o.stop(t+0.55);});
 setTimeout(function(){try{ac.close()}catch(e){}},950);
}catch(e){}}

/* ===== Tombol nav "Training" (antara SIT & UAT) ===== */
function navBar(){var p=document.getElementById("picker");if(!p)return;var hin=p.querySelector(".hin");if(!hin)return;
 var b=hin.querySelector(".sitlbar");if(!b){b=document.createElement("div");b.className="sitlbar";b.style.cssText="display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end;margin:-4px 0 12px";hin.insertBefore(b,hin.firstChild);}
 if(!b.querySelector(".trnb")){var t=document.createElement("button");t.className="trnb";t.textContent="🎓 Training";t.style.cssText="border:1px solid #b45309;background:#f59e0b;color:#3a2206;border-radius:18px;padding:7px 15px;font:800 13px inherit;cursor:pointer";t.onclick=openOv;b.appendChild(t);}
 var sit=b.querySelector("button.pri")||b.querySelector('[data-v="list"]'),trn=b.querySelector(".trnb"),uat=b.querySelector(".uatb");
 [sit,trn,uat].forEach(function(el){if(el)b.appendChild(el)});}
if(typeof showPicker==="function"){var _sp=showPicker;showPicker=function(){var r=_sp.apply(this,arguments);try{navBar()}catch(e){}return r;};}
function tryBar(n){try{navBar()}catch(e){}if(n>0&&!document.querySelector(".trnb"))setTimeout(function(){tryBar(n-1)},400);}
if(document.readyState!=="loading")tryBar(8);else document.addEventListener("DOMContentLoaded",function(){tryBar(8)});

}catch(e){try{console.error("Training module:",e)}catch(_){}}
})();
