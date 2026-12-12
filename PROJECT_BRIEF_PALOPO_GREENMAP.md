# PROJECT BRIEF --- PALopo GREENMAP

## WebGIS Pemetaan Lahan Pekarangan Produktif, Komunitas Urban Farming, dan Ketahanan Pangan Rumah Tangga di Kota Palopo

> **Tagline:** "Petakan Potensi, Tumbuhkan Ketahanan Pangan."
>
> Dokumen ini menjadi acuan proyek, khususnya untuk pengembangan UI/UX
> dan implementasi fitur bagian **Peta WebGIS dan halaman publik
> utama**.

------------------------------------------------------------------------

## 1. Gambaran Umum Proyek

**Palopo GreenMap** adalah platform WebGIS berbasis komunitas yang
menyediakan informasi dan pemetaan lokasi kebun pekarangan produktif,
Kelompok Wanita Tani (KWT)/komunitas, instalasi hidroponik, serta kios
sarana pertanian di Kota Palopo, Sulawesi Selatan.

Platform ini membantu masyarakat untuk: - Menemukan lokasi kebun
produktif dan komunitas pertanian. - Melihat informasi kebun dan
komoditas yang tersedia. - Menemukan informasi bibit dan hasil panen
skala rumah tangga. - Mengakses panduan praktis budidaya tanaman. -
Mengetahui persebaran potensi urban farming. - Berkontribusi menambahkan
data lokasi, bibit, dan hasil panen.

Sistem menggunakan pendekatan **partisipasi masyarakat
(crowdsourcing)**. Data yang dikirimkan kontributor tidak langsung
ditampilkan ke publik, tetapi harus melalui pemeriksaan dan persetujuan
Admin.

### Tujuan utama

1.  Menyediakan direktori pertukaran bibit/hasil panen skala rumahan.
2.  Menyediakan panduan praktis budidaya pekarangan sesuai karakteristik
    iklim pesisir-perbukitan Palopo.
3.  Memetakan persebaran kebun produktif dan komunitas urban farming.
4.  Memudahkan masyarakat menemukan lokasi dan informasi pertanian
    lokal.
5.  Mendorong partisipasi masyarakat dalam pendataan potensi pertanian
    perkotaan.

------------------------------------------------------------------------

## 2. Arah Desain UI/UX

Desain mengacu pada empat gambar referensi yang dilampirkan: -
**Referensi Beranda:** halaman dengan hero foto kebun, ringkasan
statistik, cuplikan peta, kategori pertanian, konten pilihan, dan footer
hijau tua. - **Referensi Peta dan Detail:** layout peta dengan panel
pencarian/filter di samping, marker pada peta, serta panel/kartu
informasi lokasi yang dipilih. - **Referensi Katalog, Panduan, dan
Statistik:** susunan kartu foto yang rapi, halaman panduan berbentuk
artikel, serta dashboard statistik dengan grafik dan ringkasan data. -
**Referensi Design System:** penggunaan warna hijau tua, hijau sedang,
hijau muda, latar terang, dan warna status yang berbeda.

### 2.1 Karakter visual

Gunakan gaya: - Natural, bersih, modern, dan profesional. - Mengutamakan
keterbacaan serta kemudahan penggunaan. - Memiliki identitas pertanian
lokal, bukan tampilan marketplace atau template SaaS generik. -
Menggunakan foto kebun, sayuran, tanaman, aktivitas berkebun, dan
komunitas yang relevan. - Memiliki ruang kosong yang cukup agar halaman
tidak terasa penuh. - Memakai komponen dan pola visual yang konsisten di
semua halaman.

### 2.2 Color palette

Palet berikut merupakan **rekomendasi token warna** yang diselaraskan
dengan nuansa pada referensi. Nilai HEX adalah standar kerja desain dan
dapat disesuaikan saat finalisasi di Figma.

  -----------------------------------------------------------------------
  Token                   HEX                     Penggunaan
  ----------------------- ----------------------- -----------------------
  Primary / Deep Forest   `#153B24`               Footer, teks/area utama
                                                  gelap, elemen identitas

  Primary Green           `#245C36`               Tombol utama,
                                                  navbar/aksi penting

  Secondary Green         `#4F853B`               Ikon, aksen, elemen
                                                  pendukung

  Fresh Green             `#78A942`               Highlight, marker atau
                                                  aksen kategori

  Pale Green              `#EAF2E3`               Latar panel, kartu
                                                  informasi ringan

  Soft Sage               `#F3F6EE`               Latar halaman

  Warm White              `#FAFAF5`               Latar utama/kartu

  Charcoal                `#252B25`               Teks utama

  Muted Text              `#69736A`               Deskripsi dan teks
                                                  sekunder

  Border                  `#DDE5D9`               Garis pembatas dan
                                                  outline

  Map Water               `#DCEBF0`               Area air pada
                                                  ilustrasi/peta
                                                  dekoratif

  Warning                 `#B97819`               Status perlu perhatian

  Danger                  `#B9382E`               Status
                                                  ditolak/kesalahan

  Success                 `#2F7A45`               Status
                                                  disetujui/berhasil
  -----------------------------------------------------------------------

**Aturan penggunaan warna:** - Gunakan Warm White atau Soft Sage sebagai
latar utama. - Gunakan Deep Forest dan Primary Green secara terukur
untuk identitas dan aksi utama. - Fresh Green dipakai sebagai aksen,
bukan untuk semua elemen. - Pastikan teks di atas latar hijau memiliki
kontras yang cukup. - Warna status harus konsisten di seluruh dashboard
dan daftar kontribusi. - Jangan menggunakan terlalu banyak warna aksen
dalam satu halaman.

### 2.3 Tipografi

Gunakan font sans-serif yang mudah dibaca: - **Font utama: Inter** untuk
isi, label, navigasi, tabel, formulir, dan komponen UI. - **Alternatif:
Plus Jakarta Sans** untuk heading jika ingin karakter sedikit lebih
khas. Jika digunakan, batasi pada heading dan tetap gunakan Inter untuk
isi.

Skala tipografi rekomendasi: \| Elemen \| Ukuran desktop \| Ketebalan \|
\|---\|---:\|---\| \| H1 / Hero heading \| 36--44 px \| Bold / 700 \| \|
H2 / Judul section \| 24--30 px \| SemiBold / 600 \| \| H3 / Judul kartu
\| 18--20 px \| SemiBold / 600 \| \| Body \| 14--16 px \| Regular / 400
\| \| Label / Caption \| 12--13 px \| Medium / 500 \| \| Tombol \|
13--15 px \| SemiBold / 600 \|

Jangan memakai terlalu banyak jenis font, ukuran, atau ketebalan dalam
satu halaman.

### 2.4 Komponen dan gaya antarmuka

-   Tombol utama: latar Primary Green, teks putih, radius sedang.
-   Tombol sekunder: latar putih/terang dengan border hijau.
-   Kartu: latar Warm White, border tipis, radius sekitar 8--14 px,
    bayangan sangat ringan bila diperlukan.
-   Input: tinggi konsisten, label jelas, placeholder singkat.
-   Badge kategori: gunakan warna lembut yang berbeda dan tetap mudah
    dibaca.
-   Badge status: hijau untuk disetujui, kuning/oranye untuk menunggu
    atau perlu revisi, merah untuk ditolak.
-   Ikon: gunakan satu keluarga ikon yang konsisten, misalnya Lucide.
-   Foto: gunakan rasio dan kualitas yang konsisten; hindari foto stok
    yang tidak relevan.

### 2.5 Layout dan responsivitas

-   Rancang desktop terlebih dahulu dengan frame acuan **1440 px**.
-   Buat versi tablet dan mobile; jangan hanya mengecilkan tampilan
    desktop.
-   Gunakan grid, spacing, dan lebar konten yang konsisten.
-   Navbar desktop horizontal; pada mobile gunakan menu yang ringkas.
-   Pada halaman peta, panel filter dapat berubah menjadi drawer/bottom
    sheet di mobile agar peta tetap luas.
-   Pastikan tombol, marker, dan kontrol peta mudah disentuh di layar
    ponsel.

### 2.6 Hal yang harus dihindari

-   Gradient hijau berlebihan.
-   Glassmorphism yang tidak memiliki fungsi.
-   Terlalu banyak kartu dengan bentuk dan bayangan identik.
-   Dekorasi daun yang berlebihan.
-   Ilustrasi kartun generik sebagai pengganti foto yang relevan.
-   Teks pemasaran yang terlalu bombastis.
-   Peta yang terlalu kecil atau tertutup panel.
-   Angka statistik, nama lokasi, koordinat, dan foto fiktif yang
    ditampilkan seolah-olah data survei asli.

------------------------------------------------------------------------

## 3. Struktur Navigasi Website

Navigasi publik yang disarankan: 1. Beranda 2. Peta Persebaran 3.
Katalog Pertanian 4. Panduan Budidaya 5. Statistik 6. Tentang Kami 7.
Login / Daftar

Pengunjung dapat melihat informasi publik tanpa login. Login diperlukan
ketika masyarakat ingin mengirim kontribusi.

------------------------------------------------------------------------

## 4. Fitur dan Ruang Lingkup Pekerjaan --- Bagian Peta WebGIS

Bagian ini adalah daftar fitur yang secara khusus menjadi ruang lingkup
pekerjaan anggota yang menangani **Beranda, Peta WebGIS, pencarian,
marker, detail kebun, geolokasi, dan rute**.

### 4.1 Daftar fitur

  ------------------------------------------------------------------------
                           No. Fitur                 Deskripsi
  ---------------------------- --------------------- ---------------------
                             1 Membuat UI halaman    Membuat tampilan
                               Beranda               utama yang
                                                     memperkenalkan Palopo
                                                     GreenMap dan
                                                     menyediakan akses ke
                                                     fitur penting.

                             2 Membuat UI halaman    Membuat layout peta
                               Peta WebGIS           dengan panel
                                                     pencarian/filter,
                                                     kontrol peta, marker,
                                                     dan area informasi
                                                     lokasi.

                             3 Menampilkan peta      Menampilkan peta
                               persebaran kebun      dasar dan titik
                               produktif di Kota     lokasi yang datanya
                               Palopo                sudah tersedia serta
                                                     disetujui Admin.

                             4 Pencarian lokasi      Pengguna dapat
                               berdasarkan nama atau mencari lokasi
                               kecamatan             berdasarkan nama
                                                     kebun/pengelola atau
                                                     kecamatan.

                             5 Filter lokasi         Menyaring marker
                               berdasarkan kategori  berdasarkan Kebun
                                                     Warga, KWT/Komunitas,
                                                     Hidroponik, dan Kios
                                                     Sarana Tani.

                             6 Marker lokasi pada    Menampilkan penanda
                               peta                  lokasi dengan
                                                     ikon/warna yang
                                                     membedakan kategori
                                                     objek.

                             7 Popup informasi       Menampilkan ringkasan
                               ketika marker diklik  lokasi, misalnya
                                                     nama, kategori,
                                                     kecamatan, komoditas,
                                                     foto, dan tautan
                                                     detail.

                             8 Halaman Detail        Menampilkan informasi
                               Informasi Kebun       lengkap kebun, foto,
                                                     metode budidaya,
                                                     komoditas, luas,
                                                     status panen, peta
                                                     mini, dan kontak jika
                                                     diizinkan.

                             9 Integrasi             Menggunakan
                               OpenStreetMap dan     OpenStreetMap sebagai
                               Leaflet.js            sumber tile peta dan
                                                     Leaflet.js untuk
                                                     menampilkan serta
                                                     mengelola peta
                                                     interaktif.

                            10 Integrasi Geolocation Meminta izin
                               API                   perangkat untuk
                                                     mendapatkan koordinat
                                                     lokasi pengguna dan
                                                     menampilkan posisinya
                                                     pada peta.

                            11 Petunjuk rute menuju  Menghitung dan
                               lokasi kebun          menampilkan rute dari
                               menggunakan OSRM      posisi pengguna ke
                                                     lokasi kebun yang
                                                     dipilih.

                            12 Menampilkan jarak dan Menampilkan jarak dan
                               estimasi waktu        durasi berdasarkan
                               perjalanan            hasil rute dari
                                                     layanan routing.
  ------------------------------------------------------------------------

### 4.2 Rincian halaman Beranda

Bagian yang disarankan: 1. **Navbar:** logo Palopo GreenMap, menu
publik, tombol Login/Daftar. 2. **Hero section:** foto kebun/aktivitas
urban farming, headline "Temukan Potensi Pertanian dari Pekarangan Kota
Palopo", deskripsi singkat, tombol "Jelajahi Peta" dan "Mulai
Berkontribusi". 3. **Ringkasan data:** total lokasi, jumlah
komunitas/KWT, lokasi hidroponik, dan jumlah kontributor. Angka harus
berasal dari database atau diberi placeholder. 4. **Preview peta:**
cuplikan persebaran lokasi dan tombol menuju peta lengkap. 5. **Kategori
pertanian:** Kebun Warga, KWT/Komunitas, Hidroponik, dan Kios Sarana
Tani. 6. **Konten pilihan:** cuplikan katalog bibit/hasil panen dan
panduan budidaya. 7. **Call to action:** ajakan berkontribusi. 8.
**Footer:** identitas, tautan navigasi, dan informasi kontak.

### 4.3 Rincian halaman Peta WebGIS

**Layout desktop:** - Navbar di bagian atas. - Panel sisi kiri berisi
pencarian, filter kategori, dan daftar hasil. - Peta menjadi area konten
utama dan mengambil ruang paling besar. - Popup atau panel detail muncul
ketika marker dipilih. - Kontrol zoom dan tombol lokasi pengguna
tersedia pada peta.

**Layout mobile:** - Peta tetap menjadi konten utama. - Pencarian berada
di bagian atas. - Filter dan daftar lokasi dapat dibuka melalui drawer
atau bottom sheet. - Tombol lokasi pengguna dan kontrol peta tidak boleh
tertutup elemen lain.

**Isi panel pencarian/filter:** - Input pencarian nama lokasi. - Pilihan
kecamatan. - Filter kategori objek. - Tombol reset filter. - Daftar
hasil lokasi yang sesuai.

**Isi popup marker:** - Foto thumbnail bila tersedia. - Nama lokasi. -
Kategori objek. - Kecamatan. - Komoditas utama. - Tombol "Lihat Detail".

### 4.4 Rincian halaman Detail Informasi Kebun

Tampilkan: - Foto utama lokasi. - Nama kebun/pengelola. - Kategori objek
dan kecamatan. - Deskripsi singkat. - Metode budidaya. - Komoditas
utama. - Estimasi luas lahan. - Status panen. - Peta mini dan
koordinat. - Kontak WhatsApp jika pemilik menyetujui publikasi nomor
kontak. - Tombol kembali ke peta.

Jangan menampilkan data yang belum tersedia. Jika suatu atribut belum
diisi, tampilkan keterangan yang wajar seperti "Belum tersedia", bukan
mengarang nilai.

------------------------------------------------------------------------

## 5. Kategori Lokasi dan Data Peta

Kategori objek yang digunakan: 1. **Kebun Warga** 2. **KWT/Komunitas**
3. **Instalasi Hidroponik** 4. **Kios Sarana Tani**

Kategori tersebut harus konsisten antara: - Form kontribusi. - Filter
peta. - Ikon/marker. - Popup marker. - Halaman detail. - Statistik.

### 5.1 Rekomendasi pembeda marker

Gunakan ikon atau warna berbeda untuk tiap kategori. Contoh rancangan
awal: - Kebun Warga: ikon tanaman/daun. - KWT/Komunitas: ikon
kelompok/orang. - Instalasi Hidroponik: ikon tetes air atau tanaman. -
Kios Sarana Tani: ikon toko.

Warna marker harus tetap terlihat di atas peta. Jangan hanya
mengandalkan warna; gunakan bentuk atau ikon berbeda agar kategori tetap
dapat dikenali.

### 5.2 Struktur data lokasi

Atribut data yang digunakan sebagai acuan: \| Nama atribut \| Tipe \|
Keterangan \| \|---\|---\|---\| \| `id_kebun` \| String \| ID
unik/primary key \| \| `nama_lokasi_pengelola` \| String \| Nama lokasi,
kelompok, pengelola, atau kios \| \| `kategori_objek` \| Enum \| Kebun
Warga, KWT/Komunitas, Instalasi Hidroponik, Kios Sarana Tani \| \|
`kecamatan` \| String \| Kecamatan lokasi \| \| `latitude` \| Float \|
Koordinat lintang \| \| `longitude` \| Float \| Koordinat bujur \| \|
`metode_budidaya` \| Enum \| Hidroponik, Polybag/Pot, Lahan Pekarangan,
Campuran \| \| `komoditas_utama` \| String \| Komoditas utama \| \|
`estimasi_luas_m2` \| Integer \| Estimasi luas dalam meter persegi \| \|
`status_panen` \| Enum \| Konsumsi Sendiri, Dijual ke Tetangga/Pasar,
Penyedia Bibit \| \| `url_foto_lokasi` \| String \| URL foto lokasi \|

**Catatan:** dokumen tugas awal menyebut 10 atribut, tetapi daftar
atribut yang tercantum berjumlah 11. Gunakan daftar atribut di atas
sebagai acuan sementara dan konfirmasikan kembali jika dosen memberikan
ketentuan skema final.

### 5.3 Validitas data

-   Kota Palopo memiliki 9 kecamatan; gunakan daftar nama kecamatan yang
    sudah diverifikasi dari sumber resmi atau hasil survei.
-   Jangan membuat koordinat lokasi berdasarkan perkiraan.
-   Jangan membuat nama kebun atau komunitas seolah-olah merupakan data
    nyata.
-   Data contoh untuk prototipe harus diberi label **Dummy Data**.
-   Data yang ditampilkan pada peta publik harus berstatus disetujui
    Admin.
-   Pastikan latitude dan longitude berada pada posisi yang benar
    sebelum data dipublikasikan.
-   Foto harus sesuai dengan lokasi atau objek yang didata dan digunakan
    dengan izin yang diperlukan.

------------------------------------------------------------------------

## 6. Teknologi yang Direncanakan

  -----------------------------------------------------------------------
  Teknologi                           Fungsi
  ----------------------------------- -----------------------------------
  HTML5                               Struktur halaman website

  CSS3                                Styling dan layout antarmuka

  JavaScript                          Interaksi, pencarian, filter,
                                      marker, dan logika peta

  Bootstrap 5                         Komponen UI dan grid/layout

  Leaflet.js                          Menampilkan dan mengelola peta
                                      interaktif

  OpenStreetMap                       Data tile peta dasar

  Geolocation API                     Mengambil koordinat perangkat
                                      setelah izin pengguna diberikan

  OSRM                                Menghitung rute perjalanan
                                      berdasarkan koordinat

  Leaflet Routing Machine (opsional)  Membantu menampilkan rute OSRM pada
                                      peta Leaflet

  GeoJSON                             Format pertukaran data spasial

  Chart.js                            Grafik statistik pada halaman
                                      statistik

  Supabase (opsi backend)             Autentikasi, database PostgreSQL,
                                      dan penyimpanan foto

  Git dan GitHub                      Version control dan kolaborasi tim
  -----------------------------------------------------------------------

**Penting:** teknologi backend seperti Supabase masih merupakan
opsi/rencana sampai tim benar-benar memutuskan dan
mengimplementasikannya. Jangan menuliskan bahwa teknologi sudah
digunakan jika belum diterapkan.

### 6.1 Peran OpenStreetMap, Leaflet, Geolocation, dan OSRM

-   **OpenStreetMap (OSM):** menyediakan data peta dasar/tile.
-   **Leaflet.js:** menampilkan peta dan mengelola marker, popup, layer,
    serta kontrol peta.
-   **Geolocation API:** meminta izin browser untuk memperoleh koordinat
    perangkat pengguna. API ini bukan layanan peta.
-   **OSRM:** menerima koordinat asal dan tujuan untuk menghitung rute
    serta mengembalikan jarak dan durasi.
-   **Leaflet Routing Machine:** dapat digunakan sebagai bantuan
    visualisasi rute di atas Leaflet.

OpenStreetMap saja tidak menghitung rute. Untuk fitur petunjuk rute,
aplikasi perlu mengirim koordinat asal dan tujuan ke layanan routing
seperti OSRM.

### 6.2 Alur teknis fitur rute

1.  Pengguna membuka halaman Peta WebGIS.
2.  Pengguna memilih tombol "Lokasi Saya".
3.  Browser meminta izin akses lokasi.
4.  Jika diizinkan, Geolocation API mengembalikan latitude dan longitude
    pengguna.
5.  Pengguna memilih marker kebun tujuan.
6.  Aplikasi mengirim koordinat asal dan tujuan ke layanan OSRM.
7.  OSRM mengembalikan geometri rute, jarak, dan durasi.
8.  Leaflet menampilkan garis rute pada peta.
9.  Antarmuka menampilkan jarak dan estimasi waktu perjalanan.

Jika izin lokasi ditolak atau perangkat tidak mendukung geolocation,
tampilkan pesan yang jelas dan jangan menganggap koordinat pengguna
tersedia.

**Catatan layanan:** endpoint demo publik OSRM cocok untuk uji
coba/prototipe, tetapi bukan jaminan layanan produksi. Perhatikan
kebijakan penggunaan, batas permintaan, ketersediaan, serta kebutuhan
hosting routing sendiri atau penyedia layanan lain jika aplikasi
digunakan secara luas.

------------------------------------------------------------------------

## 7. Aktor dan Hak Akses Sistem

Sistem memiliki tiga aktor.

### 7.1 Pengunjung (Guest)

Pengunjung adalah masyarakat yang mengakses website untuk mencari
informasi. Pengunjung tidak perlu membuat akun atau login.

Aktivitas: 1. Melihat halaman beranda. 2. Melihat peta persebaran kebun
produktif di Kota Palopo. 3. Mencari lokasi kebun berdasarkan nama atau
kecamatan. 4. Memfilter lokasi berdasarkan kategori kebun, KWT,
hidroponik, dan kios pertanian. 5. Melihat detail informasi kebun. 6.
Melihat katalog komoditas pertanian. 7. Melihat informasi ketersediaan
bibit dan hasil panen. 8. Menghubungi pemilik kebun atau penjual melalui
WhatsApp jika tersedia dan diizinkan. 9. Membaca panduan budidaya
tanaman. 10. Melihat statistik urban farming. 11. Membuat akun untuk
menjadi kontributor.

### 7.2 Kontributor (User)

Kontributor adalah masyarakat yang sudah memiliki akun dan login.
Kontributor dapat membantu menambahkan informasi ke dalam sistem.

Aktivitas: 1. Melakukan registrasi dan login. 2. Melihat dan mengelola
profil akun sendiri. 3. Mengakses dashboard kontributor. 4. Menambahkan
data lokasi kebun produktif. 5. Menambahkan informasi bibit yang
tersedia. 6. Menambahkan informasi hasil panen. 7. Mengunggah foto
kebun, bibit, dan hasil panen. 8. Menggunakan GPS untuk mengambil
koordinat lokasi kebun. 9. Mengirimkan data kontribusi kepada Admin. 10.
Melihat status kontribusi yang dikirimkan. 11. Memperbaiki data apabila
Admin meminta revisi.

### 7.3 Admin

Admin bertanggung jawab mengelola website dan memastikan informasi yang
ditampilkan telah diperiksa.

Aktivitas: 1. Login ke dashboard Admin. 2. Melihat statistik dan
ringkasan data sistem. 3. Melihat seluruh data kontribusi yang masuk. 4.
Memeriksa dan memverifikasi data kebun. 5. Memeriksa data bibit dan
hasil panen. 6. Menyetujui kontribusi agar ditampilkan kepada publik. 7.
Menolak kontribusi yang tidak sesuai. 8. Meminta kontributor memperbaiki
data. 9. Menambah, mengubah, dan menghapus data kebun. 10. Mengelola
data bibit dan hasil panen. 11. Mengelola akun kontributor. 12. Menambah
dan memperbarui panduan budidaya. 13. Mengelola informasi katalog
pertanian.

------------------------------------------------------------------------

## 8. Alur Kontribusi dan Verifikasi Data

Keputusan sistem yang telah ditetapkan: - Pengunjung tidak perlu login
untuk melihat informasi publik. - Masyarakat harus membuat akun dan
login untuk mengirim kontribusi. - Kontak pemilik/penjual menggunakan
WhatsApp. - Publikasi kontribusi harus mendapat persetujuan Admin. -
Nomor WhatsApp hanya ditampilkan jika pemilik menyetujui untuk
dihubungi.

### Alur kontribusi

1.  Masyarakat melakukan registrasi.
2.  Pengguna login sebagai Kontributor.
3.  Kontributor membuka dashboard.
4.  Kontributor memilih jenis kontribusi: kebun, bibit, atau hasil
    panen.
5.  Kontributor mengisi formulir dan mengunggah foto bila diperlukan.
6.  Untuk lokasi kebun, kontributor dapat mengambil koordinat
    menggunakan GPS.
7.  Kontributor mengirim data.
8.  Data masuk dengan status **Menunggu**.
9.  Admin memeriksa kelengkapan dan kewajaran data.
10. Admin memilih salah satu tindakan:

-   **Disetujui:** data dapat ditampilkan kepada publik.
-   **Ditolak:** data tidak dipublikasikan.
-   **Perlu Revisi:** kontributor diminta memperbaiki data.

11. Kontributor dapat melihat status dan memperbaiki data jika diminta
    revisi.

### Status kontribusi

  Status         Makna                                       Warna UI yang disarankan
  -------------- ------------------------------------------- --------------------------
  Menunggu       Menanti pemeriksaan Admin                   Kuning/oranye lembut
  Disetujui      Lolos verifikasi dan dapat dipublikasikan   Hijau
  Ditolak        Tidak disetujui untuk dipublikasikan        Merah
  Perlu Revisi   Perlu perbaikan dari kontributor            Oranye

------------------------------------------------------------------------

## 9. Gambaran Halaman Website Secara Keseluruhan

Walaupun ruang lingkup pekerjaan utama dokumen ini adalah Beranda dan
Peta WebGIS, desain keseluruhan produk perlu konsisten dengan halaman
lain berikut.

### 9.1 Katalog Pertanian

-   Kartu komoditas dengan foto, nama, kategori, penyedia, kecamatan,
    dan status ketersediaan.
-   Pencarian dan filter kategori.
-   Informasi bibit dan hasil panen.
-   Tombol WhatsApp jika kontak tersedia dan pemilik mengizinkan.
-   Berfungsi sebagai direktori informasi masyarakat, bukan marketplace
    besar.

### 9.2 Panduan Budidaya

-   Daftar artikel/panduan dengan foto.
-   Judul, kategori, ringkasan, dan tombol baca selengkapnya.
-   Konten disesuaikan dengan konteks budidaya pekarangan dan kondisi
    lokal.

### 9.3 Statistik

-   Ringkasan jumlah lokasi.
-   Grafik kategori objek.
-   Grafik metode budidaya.
-   Grafik komoditas utama.
-   Persebaran data berdasarkan kecamatan.
-   Ekspor CSV/JSON sesuai kebutuhan tugas.
-   Semua grafik harus dihitung dari data yang benar-benar tersedia dan
    telah divalidasi.

### 9.4 Dashboard Kontributor

-   Ringkasan kontribusi.
-   Form kontribusi kebun, bibit, dan hasil panen.
-   Riwayat pengajuan.
-   Status pengajuan dan catatan revisi.

### 9.5 Dashboard Admin

-   Ringkasan sistem.
-   Daftar kontribusi masuk.
-   Pemeriksaan, persetujuan, penolakan, dan permintaan revisi.
-   Pengelolaan data kebun, bibit, hasil panen, akun, panduan, dan
    katalog.

------------------------------------------------------------------------

## 10. Pembagian Tanggung Jawab Tim

Pembagian kerja yang pernah disusun untuk empat anggota:

  -------------------------------------------------------------------------------
  Anggota                 Fokus pekerjaan         Fitur utama
  ----------------------- ----------------------- -------------------------------
  Anggota 1               Pengunjung --- Beranda  Beranda, peta, pencarian,
                          dan WebGIS              filter, marker, popup, detail
                                                  kebun, geolocation, rute, jarak
                                                  dan waktu

  Anggota 2               Pengunjung ---          Katalog, direktori bibit/hasil
                          Informasi pertanian     panen, pencarian/filter
                                                  katalog, WhatsApp, panduan,
                                                  statistik

  Anggota 3               Kontributor             Registrasi, login, profil,
                                                  dashboard, form kontribusi,
                                                  upload foto, GPS, riwayat,
                                                  status, revisi

  Anggota 4               Admin                   Dashboard Admin, verifikasi,
                                                  persetujuan/penolakan/revisi,
                                                  pengelolaan data, akun,
                                                  panduan, katalog
  -------------------------------------------------------------------------------

### Ketergantungan antartim

-   Anggota 3 mengirim data kontribusi.
-   Anggota 4 memeriksa dan menyetujui data.
-   Anggota 1 menampilkan data kebun yang telah disetujui pada peta dan
    halaman detail.
-   Anggota 2 menampilkan informasi bibit/hasil panen yang telah
    disetujui pada katalog.
-   Statistik harus menggunakan sumber data yang sama agar angka tidak
    berbeda antarhalaman.

Untuk menghindari konflik integrasi, sepakati struktur data, nama
atribut, format koordinat, status publikasi, dan cara akses database
sejak awal.

------------------------------------------------------------------------

## 11. Kebutuhan Data Lapangan dan Pengujian

Berdasarkan arahan tugas UAS: - Setiap kelompok perlu mengumpulkan
setidaknya **15 titik lokasi** di Kota Palopo sesuai kategori objek yang
ditentukan. - Data lokasi perlu diverifikasi melalui survei atau sumber
yang dapat dipertanggungjawabkan. - Tahapan pengumpulan data dapat
menggunakan Google Sheets, kemudian diekspor ke CSV/JSON atau dimasukkan
ke database. - Dokumen tugas menyebut pengumpulan awal 8 titik pada
minggu ketiga dan minimal 15 titik per kelompok pada minggu keempat. -
Pengujian penerimaan/usability menggunakan **System Usability Scale
(SUS)** dengan sekitar 8--10 responden sesuai arahan tugas. - Perbaikan
tampilan mobile dilakukan berdasarkan hasil pengujian.

Jangan menganggap jumlah titik pada contoh desain sebagai jumlah data
final. Jumlah dan sebaran titik harus mengikuti hasil pendataan nyata.

------------------------------------------------------------------------

## 12. Catatan Teknis Penting

### 12.1 Peta membutuhkan koordinat yang valid

Marker hanya dapat ditampilkan pada posisi yang benar jika data memiliki
latitude dan longitude yang valid. Pastikan urutan koordinat ketika
mengirim ke layanan peta/routing tidak tertukar.

### 12.2 Izin lokasi pengguna

Geolocation API memerlukan izin pengguna dan umumnya harus dijalankan
pada HTTPS atau localhost. Tampilkan kondisi ketika izin ditolak, lokasi
tidak tersedia, atau proses terlalu lama.

### 12.3 Data publik harus melalui verifikasi

Jangan menampilkan kontribusi yang masih berstatus Menunggu, Ditolak,
atau Perlu Revisi pada peta publik. Filter data publik berdasarkan
status yang disepakati, misalnya hanya `Disetujui`.

### 12.4 Foto dan kontak pribadi

-   Pastikan foto dapat digunakan dan sesuai dengan lokasi.
-   Simpan URL foto yang dapat diakses oleh aplikasi.
-   Nomor WhatsApp tidak boleh otomatis dipublikasikan tanpa persetujuan
    pemilik.
-   Hindari menampilkan informasi pribadi yang tidak diperlukan.

### 12.5 Backend dan penyimpanan data

Jika aplikasi hanya menggunakan file JSON statis, data kontribusi tidak
otomatis tersimpan dan tersinkronisasi untuk semua pengguna. Untuk
sistem multiuser diperlukan backend/database dan penyimpanan foto,
misalnya Supabase atau Firebase. Pilih satu solusi yang disepakati tim
dan implementasikan secara konsisten.

### 12.6 Pemisahan data dan tampilan

Usahakan data lokasi, kategori, koordinat, dan informasi detail berasal
dari satu sumber data. Jangan menulis daftar marker terpisah dari data
detail karena dapat menimbulkan ketidaksesuaian.

### 12.7 Penanganan kegagalan

Siapkan tampilan untuk: - Peta gagal dimuat. - Data lokasi kosong. -
Pencarian tidak menemukan hasil. - Geolocation ditolak. - Rute tidak
ditemukan. - Layanan routing tidak tersedia. - Foto gagal dimuat.

### 12.8 Keamanan

-   Validasi data pada sisi server, bukan hanya pada formulir browser.
-   Batasi tipe dan ukuran file foto.
-   Pastikan hanya Admin yang dapat melakukan verifikasi.
-   Pastikan Kontributor hanya dapat mengelola kontribusinya sendiri.
-   Jangan menaruh kunci rahasia backend di kode frontend.

------------------------------------------------------------------------

## 13. Rekomendasi Urutan Implementasi untuk Bagian WebGIS

Agar pengerjaan lebih terarah, lakukan secara bertahap:

1.  Siapkan design system: warna, font, spacing, tombol, input, kartu,
    dan navbar.
2.  Selesaikan UI Beranda.
3.  Buat halaman Peta WebGIS dan tampilkan peta dasar Leaflet +
    OpenStreetMap.
4.  Siapkan data lokasi contoh yang diberi label dummy.
5.  Tampilkan marker dari data lokasi.
6.  Buat popup saat marker dipilih.
7.  Buat pencarian nama lokasi dan kecamatan.
8.  Buat filter kategori.
9.  Buat halaman detail kebun.
10. Integrasikan Geolocation API.
11. Integrasikan OSRM untuk rute.
12. Tampilkan jarak dan estimasi waktu dari hasil OSRM.
13. Uji tampilan desktop dan mobile.
14. Ganti data dummy dengan data hasil survei/database yang sudah
    diverifikasi.
15. Uji alur bersama anggota tim lain.

**Saran:** jangan mengerjakan fitur rute sebelum peta, koordinat, dan
marker sudah berjalan dengan benar. Rute bergantung pada koordinat asal
dan tujuan yang valid.

------------------------------------------------------------------------

## 14. Kriteria Selesai (Definition of Done) --- Bagian WebGIS

Pekerjaan bagian WebGIS dapat dianggap selesai jika: - \[ \] Halaman
Beranda sesuai design system. - \[ \] Halaman Peta WebGIS dapat dibuka
dan menampilkan peta. - \[ \] Data lokasi yang valid dapat ditampilkan
sebagai marker. - \[ \] Marker dapat dibedakan berdasarkan kategori. -
\[ \] Popup menampilkan ringkasan lokasi yang benar. - \[ \] Pencarian
nama lokasi berfungsi. - \[ \] Filter kecamatan dan kategori
berfungsi. - \[ \] Tombol detail membuka informasi lokasi yang sesuai. -
\[ \] Geolocation meminta izin dan menampilkan posisi pengguna ketika
diizinkan. - \[ \] Rute menuju lokasi pilihan dapat ditampilkan jika
layanan routing tersedia. - \[ \] Jarak dan durasi ditampilkan
berdasarkan respons layanan routing. - \[ \] Kondisi error dan data
kosong memiliki pesan yang jelas. - \[ \] Tampilan dapat digunakan pada
desktop dan mobile. - \[ \] Data dummy dibedakan dari data survei yang
sudah diverifikasi.

------------------------------------------------------------------------

## 15. Prinsip yang Harus Dijaga Selama Pengembangan

1.  **Akurasi lebih penting daripada banyaknya marker.** Jangan
    menampilkan lokasi yang koordinatnya belum jelas.
2.  **Peta adalah fitur inti.** Beri ruang yang cukup dan jangan
    menjadikannya sekadar elemen dekorasi.
3.  **Sederhana untuk masyarakat umum.** Gunakan istilah yang mudah
    dimengerti dan alur yang tidak rumit.
4.  **Konsisten antarhalaman.** Warna, font, navigasi, ikon, dan status
    harus menggunakan design system yang sama.
5.  **Kontribusi harus dapat dipercaya.** Data publik melewati
    verifikasi Admin.
6.  **Hormati privasi kontributor.** Kontak WhatsApp hanya ditampilkan
    dengan persetujuan.
7.  **Pisahkan rencana dan implementasi.** Jangan menyatakan teknologi
    atau fitur sudah berjalan jika masih berupa rancangan.
8.  **Bangun bertahap dan integrasikan sejak awal.** Pastikan empat
    bagian tim menggunakan struktur data dan aturan yang sama.

------------------------------------------------------------------------

## 16. Ringkasan Identitas Proyek

  -----------------------------------------------------------------------
  Elemen                              Keterangan
  ----------------------------------- -----------------------------------
  Nama proyek                         Palopo GreenMap

  Jenis aplikasi                      WebGIS berbasis komunitas

  Wilayah                             Kota Palopo, Sulawesi Selatan

  Fokus                               Pemetaan kebun produktif, urban
                                      farming, KWT/komunitas, hidroponik,
                                      dan kios sarana tani

  Pengguna                            Pengunjung, Kontributor, Admin

  Teknologi peta                      Leaflet.js + OpenStreetMap

  Geolocation                         Browser Geolocation API

  Routing                             OSRM

  Visualisasi statistik               Chart.js

  Bahasa utama                        HTML, CSS, JavaScript

  Palet utama                         Deep Forest Green, Primary Green,
                                      Fresh Green, Warm White

  Font                                Inter; Plus Jakarta Sans sebagai
                                      alternatif heading

  Tagline                             Petakan Potensi, Tumbuhkan
                                      Ketahanan Pangan.
  -----------------------------------------------------------------------

**Dokumen ini merupakan acuan kerja proyek.** Detail teknologi yang
masih berupa opsi, data yang belum disurvei, dan keputusan yang belum
disepakati tim harus dikonfirmasi sebelum dianggap sebagai implementasi
final.
