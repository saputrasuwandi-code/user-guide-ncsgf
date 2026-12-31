/* User_Guide_Training.js — Modul "Training" (percobaan: Surety Bond Syariah).
   Konsep: Situs dev ASLI di layar kiri (iframe, fallback buka jendela baru) + asisten "Chi" pemandu di kanan.
   Chi menuntun langkah-demi-langkah dari skrip guide SB Syariah (20 step E2E), dengan nilai contoh yang bisa disalin,
   checklist manual (hijau + auto-maju), deteksi peran/grid kosong, catat progres & nomor transaksi (localStorage),
   pujian + kembang api, dan Chi "bertumbuh" sebagai guru (level).
   Mandiri & opsional: tidak mengubah modul lama. Overlay layar-penuh, tidak menyentuh view picker/SIT/UAT. */
(function(){
"use strict";
try{
/* ===== Data flow (disisipkan saat build) ===== */
var TRNF={"id":"sbsy","title":"Surety Bond Syariah","sub":"Pengajuan Surety Bond Syariah end-to-end (MP → Core → FMS)","apps":{"MP":{"name":"Mitra Portal (MP)","url":"https://jamkrida-mp-dev.opusb.co.id/web"},"Core":{"name":"Core Penjaminan","url":"https://jamkrida-core-dev.opusb.co.id"},"FMS":{"name":"FMS (Financial Management System)","url":"https://jamkrida-project-dev.opusb.co.id"}},"roles":{"mitra":{"name":"Mitra (Principal / Agen)","short":"Mitra","app":"MP","task":"Mengajukan Surety Bond Syariah, menandatangani dokumen, membayar tagihan, mengunduh Sertifikat Kafalah.","login":["Buka halaman <b>Login Mitra</b> Mitra Portal.","Isi Username akun mitra, klik <b>Masuk</b>, lalu isi password bila diminta.","Masukkan kode OTP 5 digit yang dikirim ke email terdaftar."]},"adminmp":{"name":"Admin Jamkrida (Portal Admin MP)","short":"Admin MP","app":"MP (Portal Admin)","task":"Meninjau dan menyetujui permohonan dari mitra sebelum dikirim ke Core.","login":["Di halaman login Mitra Portal, klik <b>Login Ke Halaman Admin</b>.","Isi Email dan Password admin, klik <b>Masuk</b>.","Masukkan kode OTP yang dikirim ke email admin."]},"verif":{"name":"Verifikator — Div. Penjaminan Non Bank","short":"Verifikator","app":"Core","task":"Memverifikasi data & dokumen, meminta dokumen tambahan, melakukan analisa kualitatif/Pefindo/LK, mengajukan ke Otorisasi Approval.","login":[]},"analis":{"name":"Analis Underwriting — Div. Manajemen Risiko","short":"Analis UW","app":"Core","task":"Mengisi Analisa Underwriting: scoring, analisa laporan keuangan, kunjungan, rekomendasi cash collateral.","login":[]},"pemutus":{"name":"Pejabat Pemutus (sesuai matriks kewenangan)","short":"Pemutus","app":"Core","task":"Menyetujui/menolak permohonan, mereview SP3 dan Berita Acara Komite.","login":[]},"keu":{"name":"Staf Keuangan","short":"Keuangan","app":"Core","task":"Memantau invoice IJP & collateral, memverifikasi bukti bayar dari mitra.","login":[]},"akt":{"name":"Staf Keuangan / Akuntansi (FMS)","short":"FMS","app":"FMS","task":"Mengecek invoice, penerimaan (Payment In) dan jurnal (posting) di FMS.","login":[]},"terbit":{"name":"Staf Penjaminan — Penerbitan","short":"Penerbitan","app":"Core","task":"Menerbitkan Sertifikat Penjaminan (SP) setelah IJP & collateral lunas.","login":[]}},"steps":[{"no":1,"title":"Login & pilih Prinsip Usaha Syariah","app":"MP","actor":"Mitra","ref":"Flow 1","screens":[{"t":"Halaman Login Mitra","p":["Isi <b>Username</b> akun mitra.","Klik <b>Masuk</b>, lalu isi kode OTP dari email."]},{"t":"Pilih Prinsip Usaha Syariah","p":["Klik inisial profil di pojok kanan atas.","Pada <b>Prinsip Usaha</b>, pilih <b>Syariah</b>."],"tip":"Mode Konvensional dan Syariah memakai daftar permohonan dan saldo deposit yang terpisah."}],"rk":"mitra"},{"no":2,"title":"Buat Pengajuan Surety Bond Syariah","app":"MP","actor":"Mitra","ref":"Flow 2","screens":[{"t":"Daftar Pengajuan Penjaminan Syariah","p":["Menu <b>Pengajuan Penjaminan</b>.","Nomor permohonan Syariah: <b>PNJS-…</b>","Klik <b>Buat Baru</b>."]},{"t":"Pilih Produk Syariah","p":["Kartu <b>Surety Bond Syariah</b>.","Klik <b>Buat Penjaminan</b>."]},{"t":"Langkah 1 — Data Principal","p":["Klik kolom <b>Principal Penjaminan</b>.","<b>Nama di Sertifikat Kafalah</b> terisi otomatis dari principal.","Urutan 6 langkah pengisian."]},{"t":"Cari Principal","p":["Ketik nama principal.","Klik nama principal yang sesuai."]},{"t":"Principal Terpilih","p":["Principal terpilih.","Detail perusahaan dari master."]},{"t":"Langkah 2 — Data Obligee","p":["Pilih <b>Instansi</b> dari daftar dinas.","Isi <b>Nama Obligee</b> dan <b>Alamat Lengkap</b>.","Pilih Provinsi, Kota, Kecamatan, Kelurahan.","Isi <b>Kode Pos</b>, lalu <b>Selanjutnya</b>."]},{"t":"Langkah 3 — Jenis Bond Syariah","p":["Daftar <b>Jenis Bond</b> Syariah."]},{"t":"Lengkapi Data Bond","p":["Jenis Bond.","Skema Penalty: <b>Flat</b> atau <b>Idemnity</b>.","Sektor usaha.","<b>Simpan sebagai Draft</b> bila belum selesai, atau <b>Selanjutnya</b>."]},{"t":"Langkah 4 — Administrasi","p":["No. dan Tanggal Surat Permohonan.","Jenis dan No. Surat Perjanjian.","Tanggal Surat Perjanjian dan Tanggal Terbit Sertifikat.","Centang bila ada <b>BAST</b> atau <b>adendum</b>."],"warn":"Tanggal Surat Permohonan dan Tanggal Surat Perjanjian wajib diisi walau sistem belum menolak bila kosong."},{"t":"Data Proyek & Nilai Jaminan","p":["Isi <b>Nilai Proyek</b> dan <b>Nilai Bond (%)</b>.","<b>Nilai Bond</b> terhitung otomatis.","Isi <b>Jangka Waktu</b> dan <b>Periode Awal</b>; Periode Akhir otomatis.","Pilih <b>Provinsi Proyek</b>, lalu <b>Selanjutnya</b>."]},{"t":"Langkah 5 — Kuesioner Administrasi","p":["Isi setiap jawaban kuesioner.","Klik <b>Selanjutnya</b>."]},{"t":"Langkah 6 — Dokumen Syarat Umum","p":["Dokumen syarat umum yang sudah tersimpan.","Klik <b>Ganti</b> bila dokumen perlu diperbarui."]},{"t":"Unggah SPK & Submit","p":["Unggah <b>SPK Kontrak Kerja</b> (jpg/jpeg/pdf).","<b>Status Unggahan</b>: 1 file.","Klik <b>Submit</b>."]},{"t":"Konfirmasi Kirim","p":["Klik <b>Kirim</b>."]},{"t":"Permohonan Tercatat","p":["Status <b>Menunggu Dokumen Bertanda Tangan</b>."]}],"rk":"mitra"},{"no":3,"title":"Tanda tangan & unggah dokumen permohonan","app":"MP","actor":"Mitra","ref":"Flow 2","screens":[{"t":"Menu Aksi Permohonan","p":["Menu aksi permohonan.","Pilih <b>Unggah Dokumen Bertanda Tangan</b>."]},{"t":"Unduh & Tanda Tangan Dokumen","p":["Klik <b>Unduh</b> untuk tiap dokumen.","Unggah Surat Permohonan bertanda tangan.","Unggah SPKMGR bertanda tangan."]},{"t":"Submit Dokumen Bertanda Tangan","p":["File bertanda tangan terunggah.","Klik <b>Submit Dokumen</b>."]},{"t":"Menunggu Approval Admin","p":["Status <b>Need Approval</b>."],"tip":"Pengajuan yang belum diproses dapat dibatalkan lewat menu ⋯ › Batalkan pengajuan."}],"rk":"mitra"},{"no":4,"title":"Approval Admin Jamkrida","app":"MP","actor":"Admin MP","ref":"Flow 2","screens":[{"t":"Login Portal Admin","p":["Isi <b>Email</b> admin.","Klik <b>Masuk</b>, lalu isi password."]},{"t":"Verifikasi OTP Admin","p":["Ketik kode OTP.","<b>Kirim ulang OTP</b> bila kode belum masuk."],"tip":"Kode OTP bersifat rahasia, jangan dibagikan ke siapa pun."},{"t":"Penjaminan Perlu Ditinjau","p":["Daftar penjaminan perlu ditinjau beserta alasannya.","<b>Ingatkan Saya Nanti</b> untuk menutup sementara."]},{"t":"Approval Penjaminan (Syariah)","p":["Menu <b>Approval Penjaminan</b>.","Permohonan Syariah yang menunggu approval.","Klik <b>⋯</b> › <b>Lihat Detail</b>."],"tip":"Ganti Prinsip Usaha lewat inisial profil di kanan atas › Syariah."},{"t":"Periksa Data & Dokumen","p":["Dokumen syarat umum principal.","Langkah 6 <b>Unggah Dokumen</b>."]},{"t":"Approve Permohonan","p":["Status dokumen: semua <b>Tersedia</b>.","Klik <b>Approve</b>.","<b>Reject</b> bila dokumen tidak sesuai."]},{"t":"Verifikasi Admin Penjaminan","p":["Tulis komentar keputusan.","Klik <b>Ya</b>."],"warn":"Bila status belum berubah setelah Ya, buka ulang detail dan ulangi Approve; saat diuji, approve pertama sempat tidak tersimpan."},{"t":"Status Diajukan ke Core","p":["Status <b>Diajukan</b>."]}],"rk":"adminmp"},{"no":5,"title":"Analisa Underwriting","app":"Core","actor":"Analis UW","ref":"Flow 4","screens":[{"t":"Daftar Analisa Underwriting","p":["Klik menu <b>Analisa Underwriting</b>.","Klik <b>Nomor LAMR</b> (…/LAMR/SBd/PIK/…) sesuai nomor permohonan.","Kolom <b>Status</b>: Permohonan Masuk → Proses Underwriting → Underwriting Selesai."]},{"t":"Scoring Risiko","p":["Daftar modul analisa underwriting — isi berurutan dari atas.","<b>Scoring</b>: tabel Risk Scoring dihitung otomatis dari data input.","Hasil <b>Total Skoring Risiko</b> dan kategori risiko (mis. Moderate Risk — Perlu Mitigasi).","<b>Cash Collateral (%)</b> sebagai rekomendasi jaminan tunai."]},{"t":"Analisa Neraca & Laba Rugi","p":["Pilih modul <b>Analisa Neraca</b> (lalu Analisa L/R, Rasio Keuangan).","Pilih <b>Tahun yang dianalisis</b> dan <b>Tahun pembanding</b>.","Perbandingan dihitung otomatis; isi <b>Catatan tambahan</b> bila perlu."]},{"t":"Lembar Kerja Visit (Kontraktor)","p":["Pilih <b>Lembar Kerja Visit (Kontraktor)</b>.","Isi Kantor, Proyek, Hari/Tanggal Visit, Posisi Principal, Pelaksana Visit, penjelasan proyek, pihak yang ditemui, dll."]},{"t":"Lampiran Visit","p":["Pilih <b>Lampiran Visit</b>.","Klik <b>Choose Files</b> (PDF/JPG/PNG, maks 5 MB per file) dan isi keterangan.","Klik <b>Unggah Lampiran</b>."]},{"t":"Underwriting Selesai","p":["Klik <b>OK</b>."],"ok":"Tahap berubah menjadi <b>Underwriting Selesai</b>; hasil kembali ke verifikator."}],"rk":"analis"},{"no":6,"title":"Verifikasi data & dokumen","app":"Core","actor":"Verifikator","ref":"Flow 3","screens":[{"t":"Daftar Verifikasi dan Analisa","p":["Workplace <b>Analisa Bisnis</b> › <b>Verifikasi dan Analisa</b>.","Permohonan Syariah <b>PNJS-…</b> berstatus Permohonan Masuk.","Klik nomor permohonan untuk membuka."]},{"t":"Tab Dokumen","p":["Tab <b>DOKUMEN</b>.","Sub-tab Syarat Umum, Syarat Khusus, Dokumen Tambahan, COGAR.","Status awal <b>Belum di Verifikasi</b>.","Dokumen bertanda tangan dari MP."]},{"t":"Data Permohonan Syariah","p":["Nomor permohonan PNJS.","<b>Nilai Penjaminan</b>.","<b>Nilai Imbal Jasa</b> (IJK).","Jangka waktu (bulan)."]},{"t":"Preview & Verifikasi Dokumen","p":["Periksa isi dokumen; gunakan zoom bila perlu.","Ubah <b>Status</b> menjadi <b>Sudah di Verifikasi</b>.","Klik <b>Save</b>.","<b>Download</b> / <b>Buka di tab baru</b> bila perlu."]}],"rk":"verif"},{"no":7,"title":"Request dokumen tambahan","app":"Core","actor":"Verifikator","ref":"Flow 5","screens":[{"t":"Tambah Item Perbaikan","p":["Pilih <b>Jenis Perbaikan</b> (mis. Dokumen Tambahan).","Isi <b>Catatan Perbaikan</b> (mis. Tolong tambahkan KTP).","Pilih <b>Jenis Dokumen</b> dan <b>Tipe Dokumen</b> yang diminta.","Klik <b>Simpan Item</b>."]},{"t":"Kirim Permintaan Perbaikan ke Mitra","p":["Klik tombol <b>Kirim Permintaan</b> pada Daftar Revisi dan Kelengkapan.","Isi <b>Alasan Pengembalian</b> dan cek <b>Ringkasan Item Draft</b>.","Klik <b>Kirim Permintaan</b>."],"ok":"Status di MP berubah menjadi <b>Revisi Data Permohonan</b>; mitra mendapat notifikasi."}],"rk":"verif"},{"no":8,"title":"Melengkapi dokumen tambahan","app":"MP","actor":"Mitra","ref":"Flow 6","screens":[{"t":"Permohonan Perlu Revisi","p":["Status <b>Revisi Data Permohonan</b>.","Klik <b>…</b> (Aksi) → <b>Revisi</b>."]},{"t":"Baca Catatan Revisi","p":["Baca catatan revisi (siapa yang meminta dan apa yang harus diperbaiki).","Klik <b>Selanjutnya</b> sampai langkah Unggah Dokumen."],"tip":"Data principal tidak dapat diubah saat revisi; perbaiki hanya yang diminta."},{"t":"Unggah Dokumen yang Diminta","p":["Lihat dokumen yang diminta (mis. Copy KTP) dan catatannya.","Seret file ke kotak <b>Drag & Drop</b> atau klik <i>Browse</i>."]},{"t":"Kirim Revisi","p":["Klik <b>Kirim Revisi</b>.","Pada konfirmasi, klik <b>Kirim</b>."],"ok":"Dokumen tambahan masuk ke Core; status kembali diproses Jamkrida."}],"rk":"mitra"},{"no":9,"title":"Review dokumen tambahan","app":"Core","actor":"Verifikator","ref":"Flow 7","screens":[{"t":"Review Dokumen Tambahan","p":["Dokumen baru (mis. Copy KTP) berstatus <b>Sudah di Verifikasi</b> setelah diperiksa (caranya sama seperti Step 6).","Item di <b>Daftar Revisi dan Kelengkapan</b> menunjukkan apa yang sudah diminta."],"ok":"Semua dokumen Syarat Umum & Dokumen Tambahan berstatus Sudah di Verifikasi."}],"rk":"verif"},{"no":10,"title":"Analisa Kualitatif, Pefindo & LK","app":"Core","actor":"Verifikator","ref":"Flow 3","screens":[{"t":"Modul Analisis — Analisa Kualitatif","p":["Daftar modul analisis.","Tabel Analisa Kualitatif per aspek.","Status revisi analisis."]},{"t":"Pengecekan Pefindo","p":["Keterangan Pefindo Gateway.","<b>Isi pengurus secara manual</b> / <b>+ Tambah pengurus</b>.","<b>Periksa semua yang belum selesai</b>."]},{"t":"Pengecekan LK Terjamin/Principal","p":["Pilih <b>Proses Verifikasi</b> dan <b>Tanggal & Jam</b>.","Nomor telepon & pihak yang dihubungi (angka saja)."]},{"t":"Analisa Selesai","p":["Klik <b>OK</b>.","Bar tahap berubah hijau sampai <b>Analisa Selesai</b>."],"ok":"Analisa tim Bisnis selesai. Hasil Analisa Underwriting sudah tersedia."}],"rk":"verif"},{"no":11,"title":"Ajukan ke Otorisasi Approval","app":"Core","actor":"Verifikator","ref":"Flow 8","screens":[{"t":"Siap Diajukan ke Otorisasi","p":["Semua dokumen berstatus <b>Sudah di Verifikasi</b>.","Klik tombol <b>Otorisasi Approval</b> di kanan atas."]},{"t":"Konfirmasi Pengajuan","p":["Klik <b>Ajukan</b>."]},{"t":"Alur Approval Terbentuk","p":["Klik <b>OK</b>."],"ok":"Tugas persetujuan muncul pada pejabat pemutus sesuai limit/matriks kewenangan."}],"rk":"verif"},{"no":12,"title":"Otorisasi Approval, SP3 & BA Komite","app":"Core","actor":"Pemutus","ref":"Flow 8–9","screens":[{"t":"Daftar Otorisasi Approval","p":["Klik menu <b>Otorisasi Approval</b>.","Klik nomor permohonan berstatus <b>Proses Approval</b>."]},{"t":"Periksa & Putuskan","p":["Tab <b>DATA PERMOHONAN / MODUL ANALISIS / DOKUMEN / APPROVAL LOGS</b>.","Panel <b>Approvals</b>: klik ✓ hijau untuk <b>setuju</b> atau ✗ merah untuk <b>tolak</b>.","Positive / Negative / Pending menunjukkan progres persetujuan berjenjang."]},{"t":"Grant the Approval","p":["Isi <b>Approval comment</b>.","Klik <b>Approve</b>."],"tip":"Untuk nilai di atas batas kewenangan, persetujuan berlanjut ke komite secara berurutan sesuai matriks."},{"t":"Legal Review (> Rp1 M): Tugas Kabag Kepatuhan & Legal","p":["Klik ikon <b>notifikasi</b> (lonceng).","Buka tab <b>Approvals</b>.","Pastikan <b>Show only my approvals</b> tercentang.","Klik nomor permohonan untuk membuka <b>Otorisasi Approval</b>.","Periksa data, lalu klik ✓ hijau (setuju) atau ✗ merah (tolak) dan isi komentar."],"tip":"Contoh: permohonan Rp1,2 M melewati Kabag. Manajemen Risiko, Kabag. Penjaminan Non Bank, lalu Kabag. Kepatuhan dan Legal sebelum naik ke Kadiv."},{"t":"Legal Review: Cek Approval Logs","p":["Buka tab <b>APPROVAL LOGS</b>.","Level <b>Kabag. Kepatuhan dan Legal</b>: komentar tercatat, status <b>Positive</b>.","Level berikutnya <b>Kadiv. Manajemen Risiko dan Kepatuhan</b> berstatus <b>To set</b>.","Progres: Positive bertambah, Pending menunjukkan level yang menunggu."],"ok":"Legal review tercatat; persetujuan berlanjut ke Kadiv sesuai matriks kewenangan.","warn":"Hanya pejabat pada level yang sedang aktif yang boleh memutus. Jangan menyetujui level milik pejabat lain.","tip":"Layar diambil dari uji SIT 23 Des (PNJ-2026-12-0244, Rp1,2 M)."},{"t":"Review SP3","p":["Pratinjau dokumen <b>Penerbitan SP3</b>.","Klik <b>Verifikasi SP3</b> bila sudah sesuai.","Klik <b>Revisi SP3</b> bila perlu perbaikan."]},{"t":"Berita Acara Komite","p":["Nama dokumen Berita Acara Komite.","Klik <b>Download</b> untuk menyimpan."]},{"t":"Disetujui & Kirim SP3","p":["Bar tahap hijau <b>Disetujui</b>.","Sub-tab <b>SP3 / BERITA ACARA / SERTIFIKAT</b>.","<b>Kirim SP3 ke Mitra Portal</b> agar mitra bisa meninjau dan menandatangani SP3."],"ok":"SP3 dan tagihan (Invoice IJP & Invoice Collateral) terbit dan tampil di Mitra Portal."}],"rk":"pemutus"},{"no":13,"title":"Cek invoice IJP & Collateral di Core","app":"Core","actor":"Keuangan","ref":"Flow 9","screens":[{"t":"Invoice IJP & Collateral di Core","p":["Klik menu <b>Invoice</b>.","Cari baris dengan <b>Nomor Transaksi</b> = PNJ-… Kolom <b>Type Invoice</b>: Penjaminan / Collateral; status <b>Draft</b> = belum dibayar.","Ikon lonceng → <b>System messages</b> menampilkan bila ada invoice/pembayaran yang gagal diproses FMS."],"warn":"Jika muncul pesan <i>gagal diproses FMS</i> (mis. Business Partner/Product tidak ditemukan), laporkan ke Tim Keuangan/IT agar master data dilengkapi.","tip":"Untuk produk Syariah, imbal jasa disebut <b>Imbal Jasa Kafalah (IJK)</b> dan rekening penerimaannya rekening Syariah."},{"t":"Detail Invoice","p":["<b>Header</b>: No Invoice, Doc Type Target (Invoice AR IJP Surety Bond), Mitra, Divisi, Nilai Kotor/PPH/Nilai Bersih.","<b>Invoice Lines</b>: produk Surety Bond, tax, amount."]}],"rk":"keu"},{"no":14,"title":"Cek invoice di FMS (status Draft)","app":"FMS","actor":"FMS","ref":"Flow 10–12","screens":[{"t":"Invoice (Customer) di FMS","p":["Cari window <b>Invoice (Customer)</b> di kotak pencarian menu.","Cek header: <b>Organization</b>, Nomor Invoice Core, Nomor Permohonan.","Cek <b>Target Document Type</b> (Invoice AR IJP / Invoice AR Collateral) dan <b>Business Partner</b>.","Cek <b>Department</b> dan <b>Cabang</b>.","<b>Document Status = Drafted</b> dan total sesuai tagihan."],"ok":"Invoice IJP dan Invoice Collateral ada di FMS, data lengkap, status Draft. Invoice collateral terhubung ke permohonan yang sama.","tip":"FMS memakai organisasi <b>SYARIAH</b> untuk transaksi produk Syariah."}],"rk":"akt"},{"no":15,"title":"Tanda tangan SP3 & pembayaran","app":"MP","actor":"Mitra","ref":"Flow 13","screens":[{"t":"Halaman SP3 & Tagihan","p":["Klik <b>Unduh</b> untuk mengunduh SP3. Cetak, tanda tangani, dan bubuhi meterai, lalu pindai (scan) menjadi PDF.","<b>Riwayat</b> mencatat SP3 bertanda tangan diunggah, SP3 diterbitkan, tagihan terbit.","Lakukan transfer ke rekening Jamkrida, lalu klik <b>Unggah bukti bayar</b> pada tiap tagihan."]},{"t":"Unggah SP3 Bertanda Tangan","p":["Status: <b>Menunggu SP3 dan pembayaran</b> & <b>Menunggu SP3 bertanda tangan</b>.","Klik tombol hitam <b>Unggah SP3 bertanda tangan</b>.","Jika isi SP3 keliru, klik <b>Minta revisi</b> (jangan ditandatangani)."],"tip":"Layar langkah ini diambil dari permohonan lain (PNJ-2026-12-0212). Tampilan dan urutannya sama."},{"t":"Pilih File SP3","p":["Klik <b>Choose File</b>, pilih file SP3 hasil scan (PDF).","Klik <b>Unggah</b>."],"warn":"Pastikan file yang dipilih adalah SP3 untuk nomor permohonan yang sama dan sudah lengkap tanda tangan + meterai."},{"t":"Konfirmasi Unggah SP3","p":["Klik <b>Kirim</b>."]},{"t":"SP3 Bertanda Tangan Terkirim","p":["Status: <b>Menunggu verifikasi Core</b>.","Riwayat: <b>SP3 bertanda tangan diunggah</b> beserta nama filenya.","Notifikasi hijau: SP3 bertanda tangan berhasil diunggah."],"ok":"SP3 bertanda tangan tersimpan di riwayat dan dikirim ke Core untuk diverifikasi. Lanjutkan pembayaran tagihan."},{"t":"Unggah Bukti Bayar","p":["Pilih <b>Jenis pembayaran</b>.","Klik <b>Choose File</b> dan pilih bukti transfer.","Klik <b>Unggah</b>, lalu konfirmasi."]},{"t":"Menunggu Verifikasi","p":["Riwayat bukti bayar IJP & collateral.","Status tagihan <b>Menunggu verifikasi</b>."]}],"rk":"mitra"},{"no":16,"title":"Verifikasi pembayaran","app":"Core","actor":"Keuangan","ref":"Flow 14","screens":[{"t":"Daftar Pembayaran","p":["Klik menu <b>Pembayaran</b>.","Cari <b>No Pembayaran</b> (PMB…) dengan Nomor Transaksi PNJ-… (Pembayaran Invoice IJP / Collateral)."]},{"t":"Verifikasi Bukti Bayar","p":["Cek <b>Bank Account</b>, <b>Mitra</b>, <b>Nominal</b>.","<b>List Pembayaran</b>: invoice yang dibayar (INV-…).","<b>Dokumen Pembayaran</b>: klik file untuk melihat bukti transfer.","Klik <b>Verified</b> bila sesuai."],"ok":"Pembayaran dikirim ke FMS sebagai penerimaan.","warn":"Bila muncul pesan <i>Invoice belum memiliki C_Invoice_ID dari FMS</i>, tunggu invoice selesai tersinkron ke FMS lalu ulangi Verified."}],"rk":"keu"},{"no":17,"title":"Penerimaan & jurnal di FMS","app":"FMS","actor":"FMS","ref":"Flow 15–17","screens":[{"t":"Payment In (Penerimaan) di FMS","p":["<b>Document Type</b>: Penerimaan IJP / Penerimaan Collateral.","<b>Nomor Pembayaran Core</b> (PMB…) sebagai referensi.","<b>Business Partner</b> dan <b>Invoice</b> yang dilunasi.","<b>Payment amount</b> sama dengan nominal tagihan."],"tip":"FMS memakai organisasi <b>SYARIAH</b> untuk transaksi produk Syariah."},{"t":"Cek Jurnal Invoice","p":["Jurnal invoice: Piutang vs Titipan/Pendapatan, debit = kredit, dengan dimensi Organization, Product, Jenis Penjaminan, Business Partner, Department."]},{"t":"Cek Jurnal Penerimaan","p":["Baris jurnal Bank & Receipt; total debit = total kredit."],"ok":"Invoice berstatus Completed (lunas) dan jurnal invoice & penerimaan Posted."}],"rk":"akt"},{"no":18,"title":"Status Lunas kembali ke Core","app":"Core","actor":"Keuangan","ref":"Flow 18","screens":[{"t":"Status Lunas di Core","p":["Pembayaran (PMB…) untuk PNJ-… berstatus <b>Lunas</b>.","Cek juga menu <b>Invoice</b>: status <b>Lunas</b>."],"ok":"IJP dan collateral lunas → sertifikat boleh diterbitkan."}],"rk":"keu"},{"no":19,"title":"Penerbitan Sertifikat Kafalah","app":"Core","actor":"Penerbitan","ref":"Flow 19","screens":[{"t":"Menu Penerbitan","p":["Klik menu <b>Penerbitan</b>.","Klik <b>No. Sertifikat</b> untuk permohonan terkait."],"tip":"Sertifikat produk Syariah diterbitkan sebagai <b>Sertifikat Kafalah</b>."},{"t":"Detail Sertifikat","p":["Tahap <b>Sertifikat Aktif → Selesai</b>.","Cek Nomor Permohonan, <b>Nomor Sertifikat</b>, Principal, Obligee, Produk, Nilai Penjaminan, Nilai IJP, Tenor.","Klik tab <b>DOKUMEN</b>."]},{"t":"Dokumen Penerbitan","p":["Sub-tab <b>SERTIFIKAT / SP3 / BERITA ACARA</b>.","Klik dokumen untuk pratinjau / unduh."],"ok":"Sertifikat terbit dan dikirim ke Mitra Portal (juga notifikasi email ke mitra)."}],"rk":"terbit"},{"no":20,"title":"Download Sertifikat di Mitra Portal","app":"MP","actor":"Mitra","ref":"Flow 20","screens":[{"t":"Status Selesai di Mitra Portal","p":["Baris permohonan dengan nomor sertifikat SBd…","Klik <b>…</b> (Aksi) → <b>Lihat Sertifikat</b>."]},{"t":"Unduh Sertifikat Penjaminan","p":["Klik <b>Unduh PDF</b>.","<b>Riwayat Sertifikat</b>: versi, jenis penerbitan, tanggal terbit, keterangan <i>Berlaku</i>.","Atau klik <b>Unduh</b> pada versi tertentu."],"ok":"Sertifikat Penjaminan Surety Bond tersimpan. Proses selesai ✔"}],"rk":"mitra"}]};

/* ===== Nilai contoh (data latih, bukan data asli) per step → chip yang bisa disalin ===== */
var EX={
 1:[["Username (akun mitra)","mitra.latihan"],["Prinsip Usaha","Syariah"]],
 2:[["Principal Penjaminan","PT Karya Bangun Persada"],["Instansi (Obligee)","Dinas Pekerjaan Umum dan Penataan Ruang"],
    ["Nama Obligee","Dinas PUPR Kota Jakarta Selatan"],["Alamat Obligee","Jl. Prapanca Raya No. 9, Jakarta Selatan"],
    ["Kode Pos","12160"],["Jenis Bond","Jaminan Pelaksanaan (Performance Bond)"],["Skema Penalty","Flat"],
    ["Sektor usaha","Konstruksi"],["No. Surat Permohonan","001/SP/XII/2026"],["Nilai Proyek","1.000.000.000"],
    ["Nilai Bond (%)","5"],["Nilai Bond (otomatis)","50.000.000"],["Jangka Waktu (bulan)","6"]],
 3:[["Dokumen","Surat Permohonan & SPKMGR bertanda tangan (PDF)"]],
 5:[["Cash Collateral (%)","20"],["Kategori risiko","Moderate Risk — Perlu Mitigasi"]],
 15:[["Jenis pembayaran","Transfer Bank"]]
};
/* ===== Peringatan error umum per step (yang diwaspadai) ===== */
var ERRW={
 2:["Dokumen/kolom wajib belum terisi → tombol Submit nonaktif. Pastikan tiap langkah 1–6 lengkap.",
    "Nilai Bond tidak terhitung → isi Nilai Proyek & persen dulu."],
 4:["Setelah klik Ya status belum berubah → buka ulang detail lalu ulangi Approve (approve pertama kadang tak tersimpan)."],
 12:["Hanya pejabat pada level aktif yang boleh memutus. Jangan setujui level milik pejabat lain."],
 13:["Pesan 'gagal diproses FMS' (Business Partner/Product tidak ditemukan) → lapor Tim Keuangan/IT untuk lengkapi master data."],
 16:["Pesan 'Invoice belum punya C_Invoice_ID dari FMS' → tunggu sinkron FMS selesai, lalu ulangi Verified."]
};
/* ===== Alasan grid kosong (panduan) per app ===== */
var EMPTY={
 MP:"Daftar kosong biasanya karena: (1) peran/akun yang login bukan pemilik data ini, (2) Prinsip Usaha belum dipilih Syariah, atau (3) belum ada permohonan yang sampai di tahap ini. Saran: pastikan login sebagai peran yang tepat dan prasyarat step sebelumnya sudah selesai.",
 Core:"Daftar kosong di Core umumnya karena: (1) akun belum punya role/menu untuk tahap ini, (2) permohonan belum diteruskan dari tahap sebelumnya, atau (3) filter status tidak cocok. Saran: login sebagai peran sesuai step dan cek apakah step sebelumnya sudah dikirim.",
 FMS:"Data FMS kosong biasanya karena: (1) invoice/pembayaran dari Core belum tersinkron ke FMS, (2) Organization yang dipilih bukan SYARIAH, atau (3) akun FMS tidak punya akses window ini. Saran: pilih Organization SYARIAH dan tunggu sinkron Core→FMS."
};

var LS="trn_state_v1";
function load(){try{return JSON.parse(localStorage.getItem(LS))||{}}catch(e){return {}}}
function save(s){try{localStorage.setItem(LS,JSON.stringify(s))}catch(e){}}
var ST=load();
if(!ST.tx)ST.tx=[]; if(!ST.done)ST.done={}; if(typeof ST.xp!=="number")ST.xp=0;
function persist(){save(ST)}

/* Level Chi (bertumbuh sebagai guru) */
var LVLS=[[0,"Asisten Pemula","🎓"],[30,"Tutor","📘"],[70,"Dosen","🏛️"],[140,"Profesor","⭐"],[240,"Profesor Senior","🌟"]];
function lvl(){var L=LVLS[0];for(var i=0;i<LVLS.length;i++)if(ST.xp>=LVLS[i][0])L=LVLS[i];var nx=LVLS.find(function(x){return x[0]>ST.xp});return {name:L[1],icon:L[2],cur:L[0],next:nx?nx[0]:null}}

var ESC=function(t){return (t==null?"":String(t)).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")};
/* skrip guide sudah mengandung <b>..</b> aman; izinkan hanya <b>/<i> */
function rich(t){return ESC(t).replace(/&lt;b&gt;/g,"<b>").replace(/&lt;\/b&gt;/g,"</b>").replace(/&lt;i&gt;/g,"<i>").replace(/&lt;\/i&gt;/g,"</i>")}

/* ===== Style ===== */
var css=document.createElement("style");css.textContent=`
.trn-ov{position:fixed;inset:0;z-index:2147483000;background:#eef2f7;display:none;flex-direction:column;font:14px/1.5 system-ui,Segoe UI,Roboto,Arial,sans-serif;color:#0f2a4a}
.trn-ov.on{display:flex}
.trn-top{display:flex;align-items:center;gap:12px;padding:10px 16px;background:linear-gradient(90deg,#0b3b6f,#1763b6);color:#fff;box-shadow:0 2px 10px rgba(0,0,0,.18);flex:0 0 auto}
.trn-top h1{font-size:16px;margin:0;font-weight:800;letter-spacing:.2px}
.trn-top .sp{flex:1}
.trn-x{border:0;background:rgba(255,255,255,.16);color:#fff;border-radius:16px;padding:7px 14px;font:700 13px inherit;cursor:pointer}
.trn-x:hover{background:rgba(255,255,255,.3)}
.trn-chip{background:rgba(255,255,255,.16);border-radius:14px;padding:4px 11px;font-size:12px;font-weight:700}
.trn-body{flex:1;min-height:0;overflow:auto}
/* Halaman 1 */
.trn-home{max-width:1060px;margin:0 auto;padding:22px 20px 60px}
.trn-hero{background:#fff;border:1px solid #d9e2ec;border-radius:18px;padding:20px 22px;box-shadow:0 4px 18px rgba(16,42,74,.06);margin-bottom:18px;position:relative;overflow:hidden}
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
.trn-mod h3{margin:.1em 0;font-size:15px}
.trn-mod small{color:#64748b}
.trn-mod .tag{position:absolute;top:10px;right:10px;font-size:10px;font-weight:800;border-radius:10px;padding:2px 8px}
.trn-mod .tag.a{background:#dcfce7;color:#15803d}.trn-mod .tag.s{background:#e2e8f0;color:#64748b}
.trn-steps{background:#fff;border:1px solid #d9e2ec;border-radius:14px;overflow:hidden;margin-top:6px}
.trn-step{display:flex;gap:12px;align-items:center;padding:11px 15px;border-top:1px solid #eef2f7;cursor:pointer}
.trn-step:first-child{border-top:0}
.trn-step:hover{background:#f1f6fc}
.trn-step .no{flex:0 0 30px;height:30px;border-radius:50%;background:#1763b6;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:13px}
.trn-step.ok .no{background:#15803d}
.trn-step .tt{flex:1}
.trn-step .tt b{display:block;font-size:14px}
.trn-step .tt small{color:#64748b}
.trn-step .ap{font-size:10px;font-weight:800;border-radius:8px;padding:3px 8px}
.ap-MP{background:#e0ecff;color:#1d4ed8}.ap-Core{background:#f3e8ff;color:#7e22ce}.ap-FMS{background:#fff1e0;color:#c2660c}
.trn-resume{position:sticky;bottom:12px;margin:16px auto 0;max-width:1060px}
.trn-resume .in{background:#15803d;color:#fff;border-radius:14px;padding:13px 18px;font-weight:800;box-shadow:0 8px 24px rgba(21,128,61,.3);display:flex;gap:12px;align-items:center;cursor:pointer}
.trn-resume .in:hover{background:#166534}
/* Halaman 2 sandbox */
.trn-sb{display:flex;height:100%;min-height:0}
.trn-left{flex:1 1 80%;min-width:0;display:flex;flex-direction:column;background:#fff;border-right:1px solid #cbd5e1}
.trn-ltop{display:flex;gap:8px;align-items:center;padding:7px 10px;background:#f1f5f9;border-bottom:1px solid #e2e8f0;font-size:12px;flex:0 0 auto}
.trn-ltop .u{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#475569;font-family:ui-monospace,monospace}
.trn-ltop button{border:1px solid #1763b6;background:#1763b6;color:#fff;border-radius:9px;padding:5px 10px;font:700 12px inherit;cursor:pointer;white-space:nowrap}
.trn-ltop button.sec{background:#fff;color:#1763b6}
.trn-frame-wrap{flex:1;min-height:0;position:relative;background:#f8fafc}
.trn-frame-wrap iframe{width:100%;height:100%;border:0;display:block}
.trn-fallback{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:30px;color:#475569}
.trn-fallback.on{display:flex}
.trn-fallback .big{font-size:40px}
.trn-fallback button{border:0;background:#1763b6;color:#fff;border-radius:12px;padding:12px 22px;font:800 15px inherit;cursor:pointer}
.trn-launch{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:9px;text-align:center;padding:30px;color:#334155;background:radial-gradient(circle at 50% 30%,#ffffff,#eef3f8)}
.trn-launch .ic{font-size:54px}
.trn-launch h3{margin:0;font-size:21px;color:#0f2a4a}
.trn-launch p{max-width:450px;margin:0;color:#64748b;font-size:13px;line-height:1.55}
.trn-launch button{border:0;background:#1763b6;color:#fff;border-radius:12px;padding:13px 26px;font:800 15px inherit;cursor:pointer;margin-top:6px;box-shadow:0 6px 18px rgba(23,99,182,.28)}
.trn-launch button:hover{background:#0f4f94}
.trn-launch small{color:#94a3b8;font-family:ui-monospace,monospace;font-size:11px}
.trn-loading{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;color:#64748b;font-size:13px;background:#f8fafc;z-index:1}
.trn-loading .sp{width:34px;height:34px;border:4px solid #d9e2ec;border-top-color:#1763b6;border-radius:50%;animation:trnspin .8s linear infinite}
@keyframes trnspin{to{transform:rotate(360deg)}}
/* Panel Chi */
.trn-right{flex:0 0 22%;max-width:400px;min-width:300px;display:flex;flex-direction:column;background:#f7fafc;min-height:0}
.chi-head{padding:12px 14px 8px;background:linear-gradient(160deg,#0b3b6f,#1763b6);color:#fff;position:relative}
.chi-stage{display:flex;gap:10px;align-items:flex-end}
.chi-bubble{flex:1;background:#fff;color:#0f2a4a;border-radius:12px;padding:9px 11px;font-size:12.5px;position:relative;box-shadow:0 3px 10px rgba(0,0,0,.18);min-height:34px}
.chi-bubble:after{content:"";position:absolute;right:-7px;bottom:12px;border:7px solid transparent;border-left-color:#fff}
.chi-ava{flex:0 0 76px;text-align:center}
.chi-lvl{margin-top:6px;font-size:11px;font-weight:700;opacity:.95}
.chi-xp{height:5px;background:rgba(255,255,255,.25);border-radius:3px;margin-top:4px;overflow:hidden}
.chi-xp i{display:block;height:100%;background:#7ee081;border-radius:3px;transition:.5s}
.chi-nav{display:flex;gap:6px;align-items:center;padding:8px 12px;background:#eef3f8;border-bottom:1px solid #e2e8f0;font-size:12px}
.chi-nav b{flex:1}
.chi-nav button{border:1px solid #cbd5e1;background:#fff;border-radius:8px;width:30px;height:28px;font-size:14px;cursor:pointer}
.chi-nav button:disabled{opacity:.4;cursor:default}
.chi-scroll{flex:1;min-height:0;overflow:auto;padding:12px}
.chi-role{background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:9px 11px;margin-bottom:10px;font-size:12px}
.chi-role select{width:100%;margin-top:5px;padding:6px;border:1px solid #cbd5e1;border-radius:8px;font:inherit}
.chi-scr-t{font-weight:800;font-size:13px;margin:2px 0 8px;display:flex;gap:8px;align-items:center}
.chi-scr-t .pill{font-size:10px;background:#e2e8f0;border-radius:8px;padding:2px 7px;color:#475569}
.chi-pt{display:flex;gap:9px;align-items:flex-start;padding:8px 9px;border:1px solid #e6edf4;border-radius:10px;margin-bottom:7px;background:#fff;cursor:pointer;transition:.12s}
.chi-pt:hover{border-color:#8fb4e0;background:#f6faff}
.chi-pt.cur{border-color:#1763b6;box-shadow:0 0 0 2px rgba(23,99,182,.15)}
.chi-pt.done{background:#f0fdf4;border-color:#86efac}
.chi-pt .ck{flex:0 0 20px;height:20px;border-radius:6px;border:2px solid #cbd5e1;display:flex;align-items:center;justify-content:center;font-size:13px;color:#15803d;background:#fff}
.chi-pt.done .ck{background:#15803d;border-color:#15803d;color:#fff}
.chi-pt .tx{flex:1;font-size:12.5px}
.chi-cal{border-radius:10px;padding:8px 10px;margin:8px 0;font-size:12px}
.chi-ok{background:#f0fdf4;border:1px solid #bbf7d0;color:#166534}
.chi-warn{background:#fff7ed;border:1px solid #fed7aa;color:#9a3412}
.chi-ex{background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px;margin:8px 0}
.chi-ex h5{margin:0 0 6px;font-size:11px;text-transform:uppercase;letter-spacing:.3px;color:#64748b}
.chi-ex .row{display:flex;gap:6px;align-items:center;margin:4px 0;font-size:12px}
.chi-ex .row .lb{flex:0 0 40%;color:#475569}
.chi-ex .row .vl{flex:1;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.chi-ex .row button{border:1px solid #1763b6;background:#eef5ff;color:#1763b6;border-radius:7px;padding:3px 8px;font:700 11px inherit;cursor:pointer}
.chi-tx{background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px;margin:8px 0}
.chi-tx h5{margin:0 0 6px;font-size:11px;text-transform:uppercase;letter-spacing:.3px;color:#64748b}
.chi-tx .add{display:flex;gap:6px}
.chi-tx input{flex:1;border:1px solid #cbd5e1;border-radius:8px;padding:6px 8px;font:inherit}
.chi-tx .add button{border:0;background:#1763b6;color:#fff;border-radius:8px;padding:0 12px;font:700 12px inherit;cursor:pointer}
.chi-tx .list{margin-top:6px;font-size:12px}
.chi-tx .list span{display:inline-block;background:#eef5ff;color:#1763b6;border-radius:7px;padding:3px 8px;margin:3px 3px 0 0;font-weight:700}
.chi-foot{padding:10px 12px;border-top:1px solid #e2e8f0;background:#fff;display:flex;gap:8px}
.chi-foot button{flex:1;border:0;border-radius:10px;padding:10px;font:800 13px inherit;cursor:pointer}
.chi-back{background:#e2e8f0;color:#334155;flex:0 0 42px!important}
.chi-done{background:#15803d;color:#fff}
.chi-done:disabled{background:#cbd5e1;color:#64748b;cursor:default}
.chi-empty{background:#fff;border:1px dashed #cbd5e1;border-radius:10px;padding:9px 11px;margin-bottom:10px;font-size:12px}
.chi-empty summary{cursor:pointer;font-weight:700;color:#1763b6}
.chi-empty p{margin:7px 0 0;color:#475569}
/* kembang api + jempol */
.trn-fx{position:fixed;inset:0;z-index:2147483600;pointer-events:none;display:none}
.trn-fx.on{display:block}
.trn-fx canvas{width:100%;height:100%}
.trn-thumb{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%) scale(0);z-index:2147483601;font-size:120px;pointer-events:none}
.trn-thumb.go{animation:trnpop 1.5s ease forwards}
@keyframes trnpop{0%{transform:translate(-50%,-50%) scale(0) rotate(-25deg)}35%{transform:translate(-50%,-50%) scale(1.15) rotate(8deg)}60%{transform:translate(-50%,-50%) scale(1) rotate(0)}100%{transform:translate(-50%,-55%) scale(1) rotate(0);opacity:0}}
.trn-toast{position:fixed;left:50%;top:22%;transform:translateX(-50%);z-index:2147483602;background:#15803d;color:#fff;padding:12px 20px;border-radius:14px;font-weight:800;box-shadow:0 10px 30px rgba(21,128,61,.4);display:none}
.trn-toast.on{display:block;animation:trnpop2 .4s ease}
@keyframes trnpop2{from{transform:translateX(-50%) scale(.7);opacity:0}to{transform:translateX(-50%) scale(1);opacity:1}}
@media(max-width:860px){.trn-sb{flex-direction:column}.trn-right{flex:1;max-width:none}.trn-left{flex:1}}
`;document.head.appendChild(css);

/* ===== Chi robot SVG (guru + topi toga BERCA) ===== */
function chiSVG(size){
 var s=size||64;
 return `<svg width="${s}" height="${s}" viewBox="0 0 80 80" style="filter:drop-shadow(0 3px 4px rgba(0,0,0,.25))">
  <defs><linearGradient id="chib" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eaf2ff"/><stop offset="1" stop-color="#b9d2f2"/></linearGradient></defs>
  <ellipse cx="40" cy="74" rx="18" ry="4" fill="rgba(0,0,0,.12)"/>
  <rect x="38.5" y="8" width="3" height="7" fill="#9fb6d6"/><circle cx="40" cy="7" r="3" fill="#ff5d5d"><animate attributeName="r" values="3;3.6;3" dur="1.4s" repeatCount="indefinite"/></circle>
  <!-- topi toga -->
  <rect x="24" y="14" width="32" height="6" rx="2" fill="#15314f"/>
  <polygon points="40,8 62,16 40,24 18,16" fill="#1b3c61"/>
  <polygon points="40,10 57,16 40,22 23,16" fill="#24507f"/>
  <text x="40" y="18.3" text-anchor="middle" font-size="5.2" font-weight="800" fill="#ffd66b" font-family="Arial">BERCA</text>
  <circle cx="58" cy="16" r="1.6" fill="#ffd66b"/><path d="M58 16 L60 27" stroke="#ffd66b" stroke-width="1.3"/><circle cx="60" cy="28" r="1.8" fill="#ffd66b"/>
  <!-- kepala -->
  <rect x="22" y="22" width="36" height="30" rx="11" fill="url(#chib)" stroke="#9fb6d6"/>
  <rect x="27" y="29" width="26" height="15" rx="7" fill="#0f2a4a"/>
  <circle cx="34" cy="36.5" r="3.4" fill="#5fe0ff"><animate attributeName="r" values="3.4;3.4;0.6;3.4" keyTimes="0;.9;.95;1" dur="4s" repeatCount="indefinite"/></circle>
  <circle cx="46" cy="36.5" r="3.4" fill="#5fe0ff"><animate attributeName="r" values="3.4;3.4;0.6;3.4" keyTimes="0;.9;.95;1" dur="4s" repeatCount="indefinite"/></circle>
  <rect x="35.5" y="46" width="9" height="2.4" rx="1.2" fill="#2a4a6a"/>
  <!-- badan -->
  <rect x="27" y="53" width="26" height="18" rx="7" fill="#dbe8fb" stroke="#9fb6d6"/>
  <circle cx="40" cy="61" r="3.2" fill="#8fd1ff"/>
 </svg>`;
}

/* ===== Elemen overlay ===== */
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
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&ov.classList.contains("on")&&!sandbox)closeOv()});

function topbar(){
 ov.querySelector("#trnWho").textContent=ST.user?("👤 "+ST.user):"";
 var L=lvl();ov.querySelector("#trnLvl").innerHTML="Chi "+L.icon+" "+L.name+" · "+ST.xp+" XP";
}
function openOv(){ov.classList.add("on");topbar();home();}
function closeOv(){ov.classList.remove("on");sandbox=null;}

/* ===== Halaman 1 ===== */
function home(){
 sandbox=null;
 var L=lvl();var steps=TRNF.steps;
 var last=ST.last;
 var h=`<div class="trn-home">
  <div class="trn-hero">
   <div style="display:flex;gap:16px;align-items:center">
    <div>${chiSVG(72)}</div>
    <div style="flex:1">
     <h2>Halo${ST.user?(", "+ESC(ST.user)):""}! Saya <b>Chi</b>, pemandu latihan Anda.</h2>
     <p>Pilih alur bisnis, lalu saya temani langkah demi langkah di situs aslinya. ${L.icon} <b>${L.name}</b> · ${ST.xp} XP.</p>
     <div class="trn-name">
      <input id="trnName" placeholder="Nama / username Anda" value="${ST.user?ESC(ST.user):""}">
      <button id="trnNameB">Simpan</button>
     </div>
    </div>
   </div>
  </div>
  <div class="trn-sec-h" style="color:#64748b">Modul</div>
  <div class="trn-mods">
   <div class="trn-mod act" id="modSbsy"><span class="tag a">AKTIF</span><h3>🛡️ Surety Bond Syariah</h3><small>Pengajuan end-to-end: MP → Core → FMS</small></div>
   <div class="trn-mod soon"><span class="tag s">SEGERA</span><h3>Surety Bond Konvensional</h3><small>Menyusul setelah stabil</small></div>
   <div class="trn-mod soon"><span class="tag s">SEGERA</span><h3>Customs Bond</h3><small>Menyusul</small></div>
   <div class="trn-mod soon"><span class="tag s">SEGERA</span><h3>Klaim & Subrogasi</h3><small>Menyusul</small></div>
  </div>
  <div id="trnFlowArea"></div>
 </div>`;
 body.innerHTML=h;
 body.querySelector("#trnNameB").onclick=function(){var v=body.querySelector("#trnName").value.trim();ST.user=v;persist();topbar();home();};
 body.querySelector("#trnName").addEventListener("keydown",function(e){if(e.key==="Enter")body.querySelector("#trnNameB").click()});
 body.querySelector("#modSbsy").onclick=showFlow;
 showFlow();
}
function showFlow(){
 var area=body.querySelector("#trnFlowArea");if(!area)return;
 var steps=TRNF.steps;
 var rows=steps.map(function(s){
  var done=ST.done[s.no]?" ok":"";
  var rk=TRNF.roles[s.rk];
  return `<div class="trn-step${done}" data-step="${s.no}">
    <div class="no">${ST.done[s.no]?"✓":s.no}</div>
    <div class="tt"><b>${ESC(s.title)}</b><small>${ESC(rk?rk.name:s.actor)}</small></div>
    <span class="ap ap-${s.app}">${s.app}</span></div>`;
 }).join("");
 area.innerHTML=`<div class="trn-sec-h" style="color:#64748b">Alur Surety Bond Syariah — ${steps.length} langkah</div>
  <div class="trn-steps">${rows}</div>`;
 area.querySelectorAll(".trn-step").forEach(function(e){e.onclick=function(){openSandbox(+e.dataset.step,0)}});
 // popup resume
 if(ST.last){
  var s=steps.find(function(x){return x.no===ST.last.step});
  if(s){
   var r=document.createElement("div");r.className="trn-resume";
   r.innerHTML=`<div class="in" id="trnResume">↩️ <div>Step terakhir yang dilakukan: <b>Langkah ${s.no} — ${ESC(s.title)}</b><br><small style="font-weight:600;opacity:.9">Klik untuk lanjut</small></div></div>`;
   body.querySelector(".trn-home").appendChild(r);
   r.querySelector("#trnResume").onclick=function(){openSandbox(ST.last.step,ST.last.screen||0)};
  }
 }
}

/* ===== Halaman 2 — Sandbox ===== */
var sandbox=null;
function openSandbox(stepNo,scrIdx){
 var step=TRNF.steps.find(function(s){return s.no===stepNo});if(!step)return;
 sandbox={step:step,scr:scrIdx||0};
 ST.last={step:stepNo,screen:sandbox.scr};persist();
 var app=TRNF.apps[step.app];
 var ICON={MP:"🏢",Core:"🗄️",FMS:"💰"};
 // MP mengizinkan embed (iframe). Core & FMS mengunci embed (X-Frame-Options) → langsung launch-pad, instan, tanpa iframe.
 var embed=(step.app==="MP");
 body.innerHTML=`<div class="trn-sb">
   <div class="trn-left">
     <div class="trn-ltop">
       <button class="sec" id="sbBack">← Daftar</button>
       <span class="u" id="sbUrl"></span>
       ${embed?'<button id="sbReload">⟳ Muat ulang</button>':''}
       <button id="sbOpen">⧉ Buka di jendela baru</button>
     </div>
     <div class="trn-frame-wrap">
       ${embed
        ? '<div class="trn-loading" id="sbLoad"><div class="sp"></div>Memuat '+ESC(app.name)+'…</div><iframe id="sbFrame" referrerpolicy="no-referrer"></iframe>'
        : `<div class="trn-launch">
             <div class="ic">${ICON[step.app]||"🌐"}</div>
             <h3>${ESC(app.name)}</h3>
             <p>Demi keamanan, aplikasi ini tidak bisa ditampilkan di dalam panel, jadi dibuka di <b>jendela terpisah</b>. Letakkan jendela itu berdampingan dengan panduan Chi di kanan.</p>
             <button id="sbLaunch">⧉ Buka ${ESC(app.name)}</button>
             <small>${ESC(app.url)}</small>
             <small style="margin-top:8px">👉 Chi di kanan tetap menuntun Anda langkah demi langkah.</small>
           </div>`}
     </div>
   </div>
   <div class="trn-right" id="chiPanel"></div>
 </div>`;
 body.querySelector("#sbUrl").textContent=app.url;
 function openNew(){window.open(app.url,"_blank","noopener")}
 body.querySelector("#sbOpen").onclick=openNew;
 body.querySelector("#sbBack").onclick=home;
 if(embed){
   var fr=body.querySelector("#sbFrame"), ld=body.querySelector("#sbLoad");
   fr.addEventListener("load",function(){if(ld)ld.style.display="none";});
   var rl=body.querySelector("#sbReload"); if(rl)rl.onclick=function(){if(ld)ld.style.display="";try{fr.src=app.url}catch(e){}};
   try{fr.src=app.url;}catch(e){if(ld)ld.style.display="none";}
 }else{
   var lb=body.querySelector("#sbLaunch"); if(lb)lb.onclick=openNew;
 }
 renderChi();
}

function renderChi(){
 var step=sandbox.step, scr=step.screens[sandbox.scr]||{p:[]};
 var app=TRNF.apps[step.app], rk=TRNF.roles[step.rk];
 var L=lvl();
 var pane=body.querySelector("#chiPanel");
 if(!sandbox.ticks)sandbox.ticks={};
 var tkey=step.no+"_"+sandbox.scr;
 if(!sandbox.ticks[tkey])sandbox.ticks[tkey]={};
 var ticks=sandbox.ticks[tkey];
 // chi bubble message (dari titik aktif atau intro)
 var curPt=(typeof sandbox.cur==="number")?sandbox.cur:-1;
 var msg = curPt>=0 && scr.p[curPt] ? rich(scr.p[curPt]) : `Langkah <b>${step.no}</b>: ${ESC(step.title)}. Ikuti daftar di bawah, klik tiap butir saat selesai. Centang ✓ untuk maju.`;
 var exrows=(EX[step.no]||[]).map(function(x,i){
   return `<div class="row"><span class="lb">${ESC(x[0])}</span><span class="vl" title="${ESC(x[1])}">${ESC(x[1])}</span><button data-cp="${i}">Salin</button></div>`;
 }).join("");
 var errrows=(ERRW[step.no]||[]).map(function(t){return `<div>⚠️ ${ESC(t)}</div>`}).join("");
 var pts=scr.p.map(function(p,i){
   var dn=ticks[i]?" done":""; var cu=(i===curPt)?" cur":"";
   return `<div class="chi-pt${dn}${cu}" data-i="${i}"><div class="ck">${ticks[i]?"✓":""}</div><div class="tx">${rich(p)}</div></div>`;
 }).join("");
 var allDone=scr.p.length>0 && scr.p.every(function(_,i){return ticks[i]});
 var lastScr=sandbox.scr>=step.screens.length-1;
 var roleOpts=Object.keys(TRNF.roles).map(function(k){var r=TRNF.roles[k];return `<option value="${k}"${(ST.role||step.rk)===k?" selected":""}>${ESC(r.name)}</option>`}).join("");
 var txlist=ST.tx.length?('<div class="list">'+ST.tx.map(function(t){return "<span>"+ESC(t)+"</span>"}).join("")+'</div>'):'<div class="list" style="color:#94a3b8">Belum ada nomor tersimpan.</div>';
 pane.innerHTML=`
  <div class="chi-head">
    <div class="chi-stage">
      <div class="chi-bubble" id="chiMsg">${msg}</div>
      <div class="chi-ava">${chiSVG(60)}<div class="chi-lvl">${L.icon} ${L.name}</div></div>
    </div>
    <div class="chi-xp"><i style="width:${L.next?Math.min(100,Math.round((ST.xp-L.cur)/(L.next-L.cur)*100)):100}%"></i></div>
  </div>
  <div class="chi-nav"><button id="chiPrev" ${sandbox.scr<=0?"disabled":""}>‹</button>
    <b>Layar ${sandbox.scr+1}/${step.screens.length} — ${ESC(scr.t||step.title)}</b>
    <button id="chiNext" ${lastScr?"disabled":""}>›</button></div>
  <div class="chi-scroll" id="chiScroll">
    <div class="chi-role">🧑‍💼 Peran untuk langkah ini: <b>${ESC(rk?rk.name:step.actor)}</b> · aplikasi <b>${ESC(app.name)}</b>
      <select id="chiRole">${roleOpts}</select>
      <div id="chiLogin" style="margin-top:6px;font-size:11.5px;color:#475569"></div>
    </div>
    <details class="chi-empty"><summary>❓ Halaman/grid kosong?</summary><p>${ESC(EMPTY[step.app]||"")}</p></details>
    <div class="chi-scr-t">${ESC(scr.t||step.title)} <span class="pill">${step.app}</span></div>
    ${pts||'<div style="color:#94a3b8;font-size:12px">Ikuti layar aplikasi; tidak ada isian khusus.</div>'}
    ${scr.ok?`<div class="chi-cal chi-ok">✅ ${rich(scr.ok)}</div>`:""}
    ${scr.warn?`<div class="chi-cal chi-warn">⚠️ ${rich(scr.warn)}</div>`:""}
    ${scr.tip?`<div class="chi-cal chi-ok" style="background:#eff6ff;border-color:#bfdbfe;color:#1e40af">💡 ${rich(scr.tip)}</div>`:""}
    ${exrows?`<div class="chi-ex"><h5>Nilai contoh (klik Salin)</h5>${exrows}</div>`:""}
    ${errrows?`<div class="chi-cal chi-warn"><b>Error yang diwaspadai</b><br>${errrows}</div>`:""}
    <div class="chi-tx"><h5>Nomor transaksi (PNJS/PNJ/SBd…)</h5>
      <div class="add"><input id="chiTxIn" placeholder="mis. PNJS-2026-000123"><button id="chiTxAdd">Simpan</button></div>
      ${txlist}</div>
  </div>
  <div class="chi-foot">
    <button class="chi-back" id="chiBack" title="Kembali ke daftar">⌂</button>
    <button class="chi-done" id="chiDone" ${allDone||scr.p.length===0?"":"disabled"}>${lastScr?"Selesaikan langkah ✓":"Lanjut layar ›"}</button>
  </div>`;
 // login hint per role
 function showLogin(){var k=pane.querySelector("#chiRole").value;var r=TRNF.roles[k];pane.querySelector("#chiLogin").innerHTML=r&&r.login&&r.login.length?("<b>Cara login:</b> "+r.login.map(rich).join(" → ")):(r?("<i>"+ESC(r.task)+"</i>"):"")}
 pane.querySelector("#chiRole").value=(ST.role||step.rk);
 pane.querySelector("#chiRole").onchange=function(){ST.role=this.value;persist();showLogin();};
 showLogin();
 // titik: klik = set cursor + isi bubble; klik ck = toggle done
 pane.querySelectorAll(".chi-pt").forEach(function(e){
   var i=+e.dataset.i;
   e.onclick=function(ev){
     if(ev.target.classList.contains("ck")){toggle(i);return;}
     sandbox.cur=i; pane.querySelector("#chiMsg").innerHTML=rich(scr.p[i]);
     pane.querySelectorAll(".chi-pt").forEach(function(x){x.classList.remove("cur")}); e.classList.add("cur");
   };
   e.querySelector(".ck").onclick=function(ev){ev.stopPropagation();toggle(i);};
 });
 function refreshDone(){
   var all=scr.p.length>0 && scr.p.every(function(_,k){return ticks[k]});
   var db=pane.querySelector("#chiDone"); if(db) db.disabled=!(all||scr.p.length===0);
 }
 function toggle(i){
   ticks[i]=!ticks[i];
   var el=pane.querySelector('.chi-pt[data-i="'+i+'"]');
   if(el){ el.classList.toggle("done",!!ticks[i]); el.querySelector(".ck").textContent=ticks[i]?"✓":""; }
   // auto-maju: sorot titik berikut yang belum selesai + ubah pesan Chi (tanpa rebuild panel)
   if(ticks[i]){for(var n=i+1;n<scr.p.length;n++){if(!ticks[n]){sandbox.cur=n;
       pane.querySelectorAll(".chi-pt").forEach(function(x){x.classList.remove("cur")});
       var ne=pane.querySelector('.chi-pt[data-i="'+n+'"]'); if(ne)ne.classList.add("cur");
       var mm=pane.querySelector("#chiMsg"); if(mm)mm.innerHTML=rich(scr.p[n]);
       break;}}}
   refreshDone();
 }
 pane.querySelector("#chiPrev").onclick=function(){if(sandbox.scr>0){sandbox.scr--;sandbox.cur=-1;ST.last={step:step.no,screen:sandbox.scr};persist();renderChi();}};
 pane.querySelector("#chiNext").onclick=function(){if(sandbox.scr<step.screens.length-1){sandbox.scr++;sandbox.cur=-1;ST.last={step:step.no,screen:sandbox.scr};persist();renderChi();}};
 pane.querySelector("#chiBack").onclick=home;
 pane.querySelector("#chiTxAdd").onclick=function(){var v=pane.querySelector("#chiTxIn").value.trim();if(v&&ST.tx.indexOf(v)<0){ST.tx.unshift(v);if(ST.tx.length>30)ST.tx.pop();persist();renderChi();}};
 pane.querySelector("#chiTxIn").addEventListener("keydown",function(e){if(e.key==="Enter")pane.querySelector("#chiTxAdd").click()});
 pane.querySelectorAll(".chi-ex [data-cp]").forEach(function(b){b.onclick=function(){var v=(EX[step.no]||[])[+b.dataset.cp][1];copy(v,b);}});
 pane.querySelector("#chiDone").onclick=function(){
   if(lastScr){ completeStep(step); }
   else { sandbox.scr++; sandbox.cur=-1; ST.last={step:step.no,screen:sandbox.scr}; persist(); renderChi(); chiSay("Bagus! Lanjut ke layar berikutnya 👍"); }
 };
}
function chiSay(t){var m=body.querySelector("#chiMsg");if(m)m.innerHTML=t;}
function copy(v,btn){
 function ok(){var o=btn.textContent;btn.textContent="✓";setTimeout(function(){btn.textContent=o},900);chiSay("Tersalin: <b>"+ESC(v)+"</b>. Tempel (Ctrl+V) di kolom yang sesuai.");}
 try{navigator.clipboard.writeText(v).then(ok,function(){fallbackCopy(v);ok();})}catch(e){fallbackCopy(v);ok();}
}
function fallbackCopy(v){try{var t=document.createElement("textarea");t.value=v;t.style.position="fixed";t.style.opacity=0;document.body.appendChild(t);t.select();document.execCommand("copy");t.remove();}catch(e){}}

function completeStep(step){
 var firstTime=!ST.done[step.no];
 ST.done[step.no]=true;
 if(firstTime)ST.xp+=10;
 persist();topbar();
 fireworks(); thumbUp();
 var L=lvl();
 showToast((firstTime?"🎉 Hebat! Langkah "+step.no+" selesai (+10 XP)":"✓ Langkah "+step.no+" selesai")+(L.next&&ST.xp>=L.cur&&firstTime?"":""));
 chiSay("🎉 Luar biasa! Anda menyelesaikan <b>Langkah "+step.no+"</b>. "+(step.no<TRNF.steps.length?"Siap lanjut ke langkah berikutnya?":"Seluruh alur selesai! 🏆"));
 // auto ke langkah berikutnya setelah jeda
 setTimeout(function(){
   var nx=TRNF.steps.find(function(s){return s.no===step.no+1});
   if(nx){openSandbox(nx.no,0);} else {home();}
 },1700);
}

/* efek */
function showToast(t){toast.textContent=t;toast.classList.add("on");setTimeout(function(){toast.classList.remove("on")},1900);}
function thumbUp(){thumb.classList.remove("go");void thumb.offsetWidth;thumb.classList.add("go");}
function fireworks(){
 fx.classList.add("on");var cv=fx.querySelector("canvas");var W=cv.width=innerWidth,H=cv.height=innerHeight;var ctx=cv.getContext("2d");
 var ps=[],cols=["#ff5d5d","#ffd166","#06d6a0","#4cc9f0","#b388ff","#f72585"];
 function burst(x,y){for(var i=0;i<46;i++){var a=Math.random()*6.283,sp=2+Math.random()*5;ps.push({x:x,y:y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,life:1,c:cols[(Math.random()*cols.length)|0]})}}
 for(var i=0;i<5;i++)burst(W*(.2+Math.random()*.6),H*(.2+Math.random()*.4));
 var t0=Date.now();
 (function anim(){
   ctx.clearRect(0,0,W,H);var alive=false;
   ps.forEach(function(p){if(p.life<=0)return;alive=true;p.x+=p.vx;p.y+=p.vy;p.vy+=.08;p.vx*=.99;p.life-=.016;ctx.globalAlpha=Math.max(p.life,0);ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(p.x,p.y,3,0,6.283);ctx.fill();});
   ctx.globalAlpha=1;
   if(Date.now()-t0<1500&&alive)requestAnimationFrame(anim);else fx.classList.remove("on");
 })();
}

/* ===== Tombol nav "Training" (antara SIT & UAT) ===== */
function navBar(){
 var p=document.getElementById("picker");if(!p)return;
 var hin=p.querySelector(".hin");if(!hin)return;
 var b=hin.querySelector(".sitlbar");
 if(!b){b=document.createElement("div");b.className="sitlbar";b.style.cssText="display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end;margin:-4px 0 12px";hin.insertBefore(b,hin.firstChild);}
 if(!b.querySelector(".trnb")){
   var t=document.createElement("button");t.className="trnb";t.textContent="🎓 Training";
   t.style.cssText="border:1px solid #b45309;background:#f59e0b;color:#3a2206;border-radius:18px;padding:7px 15px;font:800 13px inherit;cursor:pointer";
   t.onclick=openOv;b.appendChild(t);
 }
 // urutan kanonik: SIT (pri) · Training (trnb) · UAT (uatb)
 var sit=b.querySelector(".pri")||b.querySelector('[data-v="list"]');
 var trn=b.querySelector(".trnb"), uat=b.querySelector(".uatb");
 [sit,trn,uat].forEach(function(el){if(el)b.appendChild(el);});
}
if(typeof showPicker==="function"){var _sp=showPicker;showPicker=function(){var r=_sp.apply(this,arguments);try{navBar()}catch(e){}return r;};}
function tryBar(n){try{navBar()}catch(e){}if(n>0&&!(document.querySelector(".trnb")))setTimeout(function(){tryBar(n-1)},400);}
if(document.readyState!=="loading")tryBar(8);else document.addEventListener("DOMContentLoaded",function(){tryBar(8)});

}catch(e){try{console.error("Training module:",e)}catch(_){}}
})();
