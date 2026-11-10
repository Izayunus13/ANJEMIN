# Perbaikan performa

Log server pengembangan menunjukkan pembacaan daftar pesanan memerlukan sekitar 16?33 detik di kode aplikasi, dengan permintaan yang mengantre mencapai 50?68 detik. Penyebab yang ditemukan: setiap order mengambil pembayaran dan dua profil lewat query terpisah, sementara adapter PostgreSQL menjalankan query secara sinkron dan polling dapat mengirim permintaan baru sebelum yang lama selesai.

Perubahan:
- orderViews membaca seluruh daftar, pembayaran, dan dua profil publik dengan satu query JOIN; tidak menyertakan kontak atau password.
- GET identik dan loadOrders berbagi permintaan yang masih berjalan. Pemanggilan loadOrders ganda setelah navigasi dihapus.
- Daftar pesanan tidak dibangun ulang jika data tetap sama; countdown tetap diperbarui setiap detik. Ini menghindari mengunduh ulang avatar privat saat polling.
- Saldo Penganjem memakai snapshot singkat; pembayaran dan penarikan tetap memaksa refresh. Polling inbox umum menjadi 15 detik, chat aktif tetap 3 detik, dan tab tersembunyi tidak menjalankan polling inbox. Pemeriksaan sesi menjadi 30 detik.
- Dua gambar dashboard turun dari 4.326.195 menjadi 555.546 byte. Ilustrasi transparan turun dari 794.117 menjadi 96.256 byte. PNG asli tetap tersedia; frontend memakai WebP. Hasil encoding disimpan di client/public dan disalin oleh assets seperti aset lain.

Mode npm run dev tetap memiliki overhead kompilasi dan pengawasan berkas. Untuk mengukur pengalaman produksi gunakan npm run build lalu npm start. Query PostgreSQL masih memakai adapter sinkron lama; optimasi ini mengurangi jumlah perjalanan database, bukan mengganti arsitektur database.

Pengujian mencakup batas satu query untuk banyak pesanan, bentuk data publik, dan satu permintaan in-flight meskipun polling berjalan ketika respons lambat.


## Animasi landing dan pembukaan akun (9 November 2026)

Efek 3D tetap dipertahankan, dengan pengurangan pekerjaan yang tidak terlihat:
- Controller visual dipasang sekali. Animasi dekoratif, gerak pointer, dan animasi SVG pada HP berhenti ketika popup terbuka atau tab tersembunyi. Animasi hero juga berhenti setelah hero keluar layar.
- Perkotaan tetap dimuat pertama; pepohonan dan kampus memakai data-src dan baru dimuat mendekati giliran tampil. Isi latar yang tidak aktif memakai content-visibility: hidden, sementara animasi induknya tetap menjaga jadwal pergantian 36 detik.
- Kilau latar berukuran besar dengan mask gambar diganti kilau kecil berbasis opacity/transform. Pantulan 3D yang sudah ada di gambar dipertahankan. Ornamen Y2K memakai material krom statis dan tetap melayang.
- Badan HP memakai 7 lapisan kedalaman, sebelumnya 13, dengan ketebalan dan Dynamic Island tetap sama. SVG velg dipotong dari bidang 1100 x 1100 menjadi 172 x 172 per velg (area viewport berkurang 97,6%); koordinat sumber dan mask as roda, knalpot, serta garpu tetap sama.
- Pergerakan pointer menggabungkan pembacaan posisi pada satu frame sebelum menulis style. Posisi ornamen saat scroll memakai ukuran yang disimpan dan diukur ulang ketika ukuran halaman berubah.
- Konfigurasi dan sesi akun diminta bersamaan saat startup. Modul controller ikut disalin melalui npm run assets dan diperiksa oleh npm run check.

Pengukuran diagnostik lokal memakai Edge headless, viewport 1277 x 628, DPR 1, perlambatan CPU 4 kali, dan sampel sekitar 4 detik. Jumlah animasi CSS yang berjalan di belakang popup turun dari 47 menjadi 0; pada hero dari 47 menjadi 31. P95 jarak callback requestAnimationFrame pada hero turun dari sekitar 206 ms menjadi 37 ms. Angka ini adalah pembandingan pada lingkungan pengujian yang sama, bukan jaminan FPS perangkat pengguna atau hasil produksi. Server tetap memakai mode pengembangan Next.js yang membawa kompilasi, source map, dan runtime tambahan.

Pemeriksaan browser mencakup pemuatan tertunda ketiga latar, pause dan resume popup, tilt HP, posisi ornamen saat scroll, perpindahan halaman tanpa duplikasi portal, preferensi reduced motion, serta validasi konfirmasi password Customer/Penganjem. Lebar 390, 768, dan 1440 px tidak menghasilkan overflow horizontal; tidak ditemukan error JavaScript. Respons API pada pemeriksaan interaksi dimock agar tidak membuat akun atau mengirim OTP. Artefak pengukuran dan screenshot tersimpan lokal di test-results/ yang diabaikan Git.
