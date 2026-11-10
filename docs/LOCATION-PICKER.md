# Pemilih lokasi OpenStreetMap

Popup peta dipakai untuk jemput, antar, lokasi belanja Jastip, dan lokasi Penganjem untuk pengurutan jarak. Pengguna dapat mengetuk peta, menggeser pin, memilih tengah peta setelah menggeser tampilan, atau memakai GPS perangkat. Perubahan baru masuk ke formulir setelah tombol **Gunakan lokasi ini** ditekan. Batal dan Escape mempertahankan isian sebelumnya. Perubahan alamat secara manual menghapus koordinat lama agar titik tidak tertukar.

Alamat/patokan tidak wajib diketik. Setelah GPS atau pin dipilih, aplikasi meminta alamat jalan dan nomor rumah (jika tersedia) melalui endpoint server /api/maps/reverse. Kolom alamat terisi otomatis dan tetap dapat diberi detail tambahan. Saat konfirmasi ditekan, pencarian alamat yang sedang berjalan ditunggu sebentar; jika layanan gagal atau tidak memiliki data, koordinat pin tetap bisa disimpan tanpa mengetik. GPS memerlukan HTTPS atau localhost dan izin perangkat; saat izin ditolak pengguna tetap dapat memilih titik secara manual.

## Aset dan penyedia peta

Leaflet 1.9.4 disajikan dari origin aplikasi melalui skrip sinkronisasi aset (termasuk lisensinya). Tidak memerlukan Google Maps API key atau akun billing. Google Places yang sudah ada tetap merupakan integrasi terpisah dan hanya aktif jika server key dikonfigurasi.

Tile standar: https://tile.openstreetmap.org/{z}/{x}/{y}.png

Atribusi OpenStreetMap tetap terlihat pada peta. Tile hanya diminta saat pengguna membuka popup, menggunakan cache browser dan Referer biasa. Tidak ada unduhan offline, prefetch area, atau pengambilan tile oleh backend. Pembukaan peta mengirim IP, Referer origin, dan area peta yang dilihat ke penyedia tile; alamat yang diketik tidak dikirim untuk geocoding.

Tile publik adalah layanan komunitas dengan kapasitas terbatas dan tanpa SLA, bukan jaminan akses tanpa batas. Patuhi [kebijakan tile OSM](https://operations.osmfoundation.org/policies/tiles/). Untuk trafik besar gunakan penyedia yang sesuai atau hosting tile sendiri.

## Alamat otomatis

Server memakai [Photon](https://github.com/komoot/photon/blob/master/docs/api-v1.md) berbasis data OpenStreetMap. Hanya koordinat titik yang dipilih dikirim ke penyedia; teks patokan dan data akun tidak ikut dikirim. Nama jalan, nomor jika tersedia, kawasan, kota, dan kode pos diformat dari hasil terdekat dalam radius 200 meter. Alamat tidak dijamin selalu lengkap atau persis rumah pengguna; pin dan koordinat GPS asli tetap dipertahankan.

Permintaan memerlukan sesi login dan dibatasi 30 per menit per akun. Proxy membatasi antrean, memberi jarak awal permintaan satu detik per proses, timeout empat detik, berbagi lookup yang identik, serta menyimpan cache memori maksimal 256 titik selama sepuluh menit (hasil kosong 30 detik). Browser menunggu pin stabil 350 ms dan membatalkan lookup lama. Hasil lama tidak dapat mengganti pin terbaru, menimpa detail yang sedang diketik, atau mengubah formulir setelah popup dibatalkan. Cache bersifat sementara per proses, bukan riwayat perjalanan pengguna.

Endpoint standar adalah server demo Photon untuk penggunaan interaktif terbatas. Ikuti [ketentuan penyedianya](https://github.com/komoot/photon#demo-server); jika trafik bertambah, gunakan endpoint Photon sendiri/penyedia yang sesuai melalui MAP_REVERSE_URL. Pembatasan dalam memori berlaku per proses, sehingga instalasi dengan banyak instance perlu pembatas bersama atau penyedia berkapasitas sesuai.

## Konfigurasi opsional

Variabel server **MAP_TILE_URL** mengganti endpoint tile raster tanpa perubahan kode. Gunakan template HTTPS dengan placeholder {z}, {x}, dan {y}. Nilainya dikirim ke browser melalui /api/config; jangan masukkan secret server. Tetap gunakan data OpenStreetMap dan penyedia yang menerima atribusi OSM yang ditampilkan aplikasi. Redeploy setelah mengganti environment variable di Vercel.

Variabel server **MAP_REVERSE_URL** mengganti endpoint reverse Photon tanpa mengubah browser. URL disimpan di server, tidak dikirim lewat /api/config. Tidak memerlukan Google Maps key. Tanpa konfigurasi tambahan popup memakai tile standar OSM dan endpoint Photon standar.

## Verifikasi

npm run check
npm run test:e2e
npm run build

Pengujian browser memakai Leaflet asli dan tile SVG lokal yang diintersep, sehingga tidak membebani server tile komunitas. API akun/pesanan dan GPS pada pengujian pemilih lokasi menggunakan fixture; tidak membuat pesanan produksi. Skenario mencakup pembatalan, tap, geser pin, payload koordinat, alamat manual, Jastip, penolakan GPS, akurasi GPS, hasil GPS terlambat, dan tampilan seluler. Skenario alamat otomatis mencakup nomor rumah yang tersedia, lokasi tanpa isian saat penyedia gagal, konfirmasi ketika lookup masih berjalan, detail opsional, serta penolakan hasil alamat dari pin lama. Lookup alamat pada tes browser dan unit dimock agar tidak membebani penyedia.

## Rute Jemput untuk Penganjem

Pada Riwayat pesanan, tombol opsional **Rute Jemput** muncul untuk Penganjem yang menerima pesanan ketika status pesanan CLAIMED, pembayaran HELD (lunas), dan pengantaran belum dilaporkan selesai. Customer, Penganjem lain, order belum dibayar, dibatalkan, serta selesai tidak memperoleh tautan navigasi dari API.

Tombol membuka navigasi Google Maps di aplikasi yang terpasang atau tab browser. Tujuan memakai koordinat **pickup**, bukan koordinat antar. Maps memakai lokasi perangkat sebagai titik awal agar garis rute dan navigasi mengikuti GPS Penganjem; koordinat pengurutan jarak yang mungkin sudah lama tidak digunakan. Mode Motor/Barang/Jastip memakai two-wheeler dan Mobil memakai driving. Tujuan adalah titik jemput yang disimpan ketika Customer membuat pesanan, bukan pelacakan lokasi Customer secara langsung.

Jika pin GPS tidak ada atau tidak valid, Maps memakai alamat jemput dan UI meminta Penganjem memastikan titik lewat chat. Jika izin lokasi tidak diberikan atau perangkat tidak mendukung navigasi langsung, Maps dapat menampilkan pratinjau rute dan meminta titik awal. Fitur tidak menandai pesanan selesai atau mengubah pembayaran.

Tidak memerlukan API key atau backend routing baru. Lokasi tujuan dikirim ke Google hanya setelah Penganjem membuka tautan; lokasi perangkat dikelola oleh izin Google Maps. ANJEMIN tidak menambahkan penyimpanan perjalanan GPS. Referensi: [Google Maps URLs](https://developers.google.com/maps/documentation/urls/get-started).
