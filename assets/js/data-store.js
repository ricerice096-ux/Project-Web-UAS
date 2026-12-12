/* ==========================================================================
   Palopo GreenMap: Centralized Data Store & Workflow Engine
   Single source of truth for Locations, Catalog, Guides, Users, and Exports.
   NOTE: All seeded records are marked is_dummy: true (Data Contoh / Prototipe)
   and persisted locally in browser localStorage for interactive testing.
   ========================================================================== */
(function (global) {
  "use strict";

  const STORAGE_KEY = "palopo_greenmap_store_v1";
  const SESSION_KEY = "palopo_greenmap_session_v1";

  // 9 Official Kecamatan in Kota Palopo
  const KECAMATAN_LIST = [
    "Bara",
    "Mungkajang",
    "Sendana",
    "Telluwanua",
    "Wara",
    "Wara Barat",
    "Wara Selatan",
    "Wara Timur",
    "Wara Utara"
  ];

  const KATEGORI_OBJEK = [
    "Kebun Warga",
    "KWT/Komunitas",
    "Instalasi Hidroponik",
    "Kios Sarana Tani"
  ];

  const METODE_BUDIDAYA = [
    "Hidroponik",
    "Polybag/Pot",
    "Lahan Pekarangan",
    "Campuran"
  ];

  const STATUS_PANEN = [
    "Konsumsi Sendiri",
    "Dijual ke Tetangga/Pasar",
    "Penyedia Bibit"
  ];

  const STATUS_KONTRIBUSI = [
    "Menunggu",
    "Disetujui",
    "Perlu Revisi",
    "Ditolak"
  ];

  const KATALOG_KATEGORI = [
    "Bibit Tanaman",
    "Hasil Panen",
    "Komoditas Pertanian",
    "Nutrisi Hidroponik"
  ];

  const KETERSEDIAAN_LIST = ["Tersedia", "Terbatas", "Habis"];

  // Palopo center reference coordinates
  const PALOPO_CENTER = { lat: -3.0016, lng: 120.1986 };

  // Seeded Dummy Data (explicitly labeled as sample/prototype data)
  const SEED_LOCATIONS = [
    {
      id_kebun: "PGM-001",
      nama_lokasi_pengelola: "[Contoh] Kebun Pekarangan Rumah Andi",
      kategori_objek: "Kebun Warga",
      kecamatan: "Wara",
      latitude: -3.0005,
      longitude: 120.1965,
      metode_budidaya: "Polybag/Pot",
      komoditas_utama: "Cabai Rawit, Tomat, Terong Ungu",
      estimasi_luas_m2: 45,
      status_panen: "Dijual ke Tetangga/Pasar",
      url_foto_lokasi: "assets/img/hero-kebun.jpg",
      deskripsi: "Data contoh untuk prototipe. Pemanfaatan halaman samping rumah menggunakan 60 polybag dan rak bambu sederhana.",
      izin_publikasi_wa: true,
      nomor_wa: "6281200001001",
      status_verifikasi: "Disetujui",
      catatan_revisi: "",
      submitted_by: "USR-KONT-01",
      created_at: "2026-11-10",
      is_dummy: true
    },
    {
      id_kebun: "PGM-002",
      nama_lokasi_pengelola: "[Contoh] KWT Melati Sejahtera",
      kategori_objek: "KWT/Komunitas",
      kecamatan: "Wara Timur",
      latitude: -3.0038,
      longitude: 120.2092,
      metode_budidaya: "Lahan Pekarangan",
      komoditas_utama: "Kangkung, Bayam Hijau, Kacang Panjang",
      estimasi_luas_m2: 210,
      status_panen: "Dijual ke Tetangga/Pasar",
      url_foto_lokasi: "assets/img/kwt-sample.jpg",
      deskripsi: "Data contoh untuk prototipe. Lahan percontohan Kelompok Wanita Tani yang dikelola bersama warga sekitar.",
      izin_publikasi_wa: true,
      nomor_wa: "6281200001002",
      status_verifikasi: "Disetujui",
      catatan_revisi: "",
      submitted_by: "USR-KONT-01",
      created_at: "2026-11-12",
      is_dummy: true
    },
    {
      id_kebun: "PGM-003",
      nama_lokasi_pengelola: "[Contoh] Hidroponik Daun Segar",
      kategori_objek: "Instalasi Hidroponik",
      kecamatan: "Wara Utara",
      latitude: -2.9825,
      longitude: 120.1948,
      metode_budidaya: "Hidroponik",
      komoditas_utama: "Selada Keriting, Pakcoy, Sawi Caisim",
      estimasi_luas_m2: 72,
      status_panen: "Dijual ke Tetangga/Pasar",
      url_foto_lokasi: "assets/img/hidroponik-sample.jpg",
      deskripsi: "Data contoh untuk prototipe. Instalasi pipa NFT 400 lubang tanam dengan atap paranet untuk mengurangi terik pesisir.",
      izin_publikasi_wa: true,
      nomor_wa: "6281200001003",
      status_verifikasi: "Disetujui",
      catatan_revisi: "",
      submitted_by: "USR-KONT-02",
      created_at: "2026-11-14",
      is_dummy: true
    },
    {
      id_kebun: "PGM-004",
      nama_lokasi_pengelola: "[Contoh] Kios Sarana Tani Harapan",
      kategori_objek: "Kios Sarana Tani",
      kecamatan: "Wara",
      latitude: -3.0052,
      longitude: 120.1924,
      metode_budidaya: "Campuran",
      komoditas_utama: "Nutrisi AB Mix, Benih Sayur, Polybag, Kompos",
      estimasi_luas_m2: 36,
      status_panen: "Penyedia Bibit",
      url_foto_lokasi: "assets/img/kios-sample.jpg",
      deskripsi: "Data contoh untuk prototipe. Menyediakan perlengkapan berkebun rumah tangga dan bibit sayuran siap tanam.",
      izin_publikasi_wa: true,
      nomor_wa: "6281200001004",
      status_verifikasi: "Disetujui",
      catatan_revisi: "",
      submitted_by: "USR-ADMIN-01",
      created_at: "2026-11-15",
      is_dummy: true
    },
    {
      id_kebun: "PGM-005",
      nama_lokasi_pengelola: "[Contoh] Kebun Bibit Mandiri Bara",
      kategori_objek: "Kebun Warga",
      kecamatan: "Bara",
      latitude: -2.9668,
      longitude: 120.1865,
      metode_budidaya: "Polybag/Pot",
      komoditas_utama: "Bibit Cabai, Bibit Terong, Pepaya Kalina",
      estimasi_luas_m2: 95,
      status_panen: "Penyedia Bibit",
      url_foto_lokasi: "assets/img/bibit-sample.jpg",
      deskripsi: "Data contoh untuk prototipe. Pembibitan rumahan untuk kebutuhan warga sekitar perumahan di Kecamatan Bara.",
      izin_publikasi_wa: false,
      nomor_wa: "",
      status_verifikasi: "Disetujui",
      catatan_revisi: "",
      submitted_by: "USR-KONT-01",
      created_at: "2026-11-16",
      is_dummy: true
    },
    {
      id_kebun: "PGM-006",
      nama_lokasi_pengelola: "[Contoh] KWT Lestari Wara Selatan",
      kategori_objek: "KWT/Komunitas",
      kecamatan: "Wara Selatan",
      latitude: -3.0285,
      longitude: 120.2055,
      metode_budidaya: "Campuran",
      komoditas_utama: "Bawang Merah, Seledri, Tomat Sayur",
      estimasi_luas_m2: 180,
      status_panen: "Dijual ke Tetangga/Pasar",
      url_foto_lokasi: "assets/img/kwt-sample.jpg",
      deskripsi: "Data contoh untuk prototipe. Kebun kelompok memanfaatkan bedengan dan kompos organik limbah dapur.",
      izin_publikasi_wa: true,
      nomor_wa: "6281200001006",
      status_verifikasi: "Disetujui",
      catatan_revisi: "",
      submitted_by: "USR-KONT-02",
      created_at: "2026-11-18",
      is_dummy: true
    },
    {
      id_kebun: "PGM-007",
      nama_lokasi_pengelola: "[Contoh] Kebun Lereng Mungkajang",
      kategori_objek: "Kebun Warga",
      kecamatan: "Mungkajang",
      latitude: -3.0145,
      longitude: 120.1682,
      metode_budidaya: "Lahan Pekarangan",
      komoditas_utama: "Jahe Merah, Kunyit, Cabai Keriting",
      estimasi_luas_m2: 140,
      status_panen: "Konsumsi Sendiri",
      url_foto_lokasi: "assets/img/hero-kebun.jpg",
      deskripsi: "Data contoh untuk prototipe. Pekarangan berteras dengan tanaman toga dan sayuran dataran perbukitan.",
      izin_publikasi_wa: false,
      nomor_wa: "",
      status_verifikasi: "Disetujui",
      catatan_revisi: "",
      submitted_by: "USR-KONT-01",
      created_at: "2026-11-20",
      is_dummy: true
    },
    {
      id_kebun: "PGM-008",
      nama_lokasi_pengelola: "[Contoh] Hidroponik Sumbu Wara Barat",
      kategori_objek: "Instalasi Hidroponik",
      kecamatan: "Wara Barat",
      latitude: -2.9922,
      longitude: 120.1725,
      metode_budidaya: "Hidroponik",
      komoditas_utama: "Kangkung Hidroponik, Kailan",
      estimasi_luas_m2: 28,
      status_panen: "Konsumsi Sendiri",
      url_foto_lokasi: "assets/img/hidroponik-sample.jpg",
      deskripsi: "Data contoh untuk prototipe. Sistem hidroponik rakit apung dan sumbu dari boks daur ulang di teras rumah.",
      izin_publikasi_wa: true,
      nomor_wa: "6281200001008",
      status_verifikasi: "Disetujui",
      catatan_revisi: "",
      submitted_by: "USR-KONT-02",
      created_at: "2026-11-22",
      is_dummy: true
    },
    {
      id_kebun: "PGM-009",
      nama_lokasi_pengelola: "[Contoh] Kebun Komunitas Telluwanua",
      kategori_objek: "KWT/Komunitas",
      kecamatan: "Telluwanua",
      latitude: -2.9315,
      longitude: 120.1790,
      metode_budidaya: "Lahan Pekarangan",
      komoditas_utama: "Jagung Manis, Kacang Tanah, Cabai Rawit",
      estimasi_luas_m2: 320,
      status_panen: "Dijual ke Tetangga/Pasar",
      url_foto_lokasi: "assets/img/panen-sample.jpg",
      deskripsi: "Data contoh untuk prototipe. Lahan produktif warga di wilayah utara Kota Palopo.",
      izin_publikasi_wa: true,
      nomor_wa: "6281200001009",
      status_verifikasi: "Disetujui",
      catatan_revisi: "",
      submitted_by: "USR-KONT-01",
      created_at: "2026-11-24",
      is_dummy: true
    },
    {
      id_kebun: "PGM-010",
      nama_lokasi_pengelola: "[Contoh] Kios Tani Pesisir Sendana",
      kategori_objek: "Kios Sarana Tani",
      kecamatan: "Sendana",
      latitude: -3.0580,
      longitude: 120.2140,
      metode_budidaya: "Campuran",
      komoditas_utama: "Sekam Bakar, Bibit Sayuran, Pupuk Hayati",
      estimasi_luas_m2: 40,
      status_panen: "Penyedia Bibit",
      url_foto_lokasi: "assets/img/kios-sample.jpg",
      deskripsi: "Data contoh untuk prototipe. Kios penyedia media tanam dan bibit untuk kawasan selatan Kota Palopo.",
      izin_publikasi_wa: true,
      nomor_wa: "6281200001010",
      status_verifikasi: "Disetujui",
      catatan_revisi: "",
      submitted_by: "USR-ADMIN-01",
      created_at: "2026-11-26",
      is_dummy: true
    },
    // Pending & Revision examples (MUST NOT appear on public map until Approved)
    {
      id_kebun: "PGM-011",
      nama_lokasi_pengelola: "[Contoh Pengajuan] Kebun Mini Rampoang",
      kategori_objek: "Kebun Warga",
      kecamatan: "Bara",
      latitude: -2.9612,
      longitude: 120.1905,
      metode_budidaya: "Polybag/Pot",
      komoditas_utama: "Tomat Ceri, Kemangi",
      estimasi_luas_m2: 25,
      status_panen: "Konsumsi Sendiri",
      url_foto_lokasi: "assets/img/hero-kebun.jpg",
      deskripsi: "Contoh data berstatus Menunggu untuk simulasi verifikasi Admin.",
      izin_publikasi_wa: false,
      nomor_wa: "",
      status_verifikasi: "Menunggu",
      catatan_revisi: "",
      submitted_by: "USR-KONT-01",
      created_at: "2026-12-08",
      is_dummy: true
    },
    {
      id_kebun: "PGM-012",
      nama_lokasi_pengelola: "[Contoh Revisi] Hidroponik Teras Dangerakko",
      kategori_objek: "Instalasi Hidroponik",
      kecamatan: "Wara",
      latitude: -3.0085,
      longitude: 120.1998,
      metode_budidaya: "Hidroponik",
      komoditas_utama: "Pakcoy",
      estimasi_luas_m2: 18,
      status_panen: "Konsumsi Sendiri",
      url_foto_lokasi: "assets/img/hidroponik-sample.jpg",
      deskripsi: "Contoh data berstatus Perlu Revisi.",
      izin_publikasi_wa: true,
      nomor_wa: "6281200001012",
      status_verifikasi: "Perlu Revisi",
      catatan_revisi: "Mohon perjelas jumlah lubang tanam pada deskripsi dan pastikan koordinat sesuai titik lokasi.",
      submitted_by: "USR-KONT-01",
      created_at: "2026-12-05",
      is_dummy: true
    }
  ];

  const SEED_CATALOG = [
    {
      id_katalog: "KAT-001",
      nama_item: "[Contoh] Bibit Cabai Rawit Dewata (Polybag Kecil)",
      kategori_katalog: "Bibit Tanaman",
      id_kebun: "PGM-005",
      nama_penyedia: "[Contoh] Kebun Bibit Mandiri Bara",
      kecamatan: "Bara",
      ketersediaan: "Tersedia",
      satuan_catatan: "Tinggi 12-15 cm, siap pindah tanam",
      url_foto: "assets/img/bibit-sample.jpg",
      izin_publikasi_wa: false,
      nomor_wa: "",
      status_verifikasi: "Disetujui",
      catatan_revisi: "",
      submitted_by: "USR-KONT-01",
      is_dummy: true
    },
    {
      id_katalog: "KAT-002",
      nama_item: "[Contoh] Paket Sayur Segar Kangkung & Bayam",
      kategori_katalog: "Hasil Panen",
      id_kebun: "PGM-002",
      nama_penyedia: "[Contoh] KWT Melati Sejahtera",
      kecamatan: "Wara Timur",
      ketersediaan: "Tersedia",
      satuan_catatan: "Panen pagi hari (skala rumah tangga)",
      url_foto: "assets/img/panen-sample.jpg",
      izin_publikasi_wa: true,
      nomor_wa: "6281200001002",
      status_verifikasi: "Disetujui",
      catatan_revisi: "",
      submitted_by: "USR-KONT-01",
      is_dummy: true
    },
    {
      id_katalog: "KAT-003",
      nama_item: "[Contoh] Selada & Pakcoy Hidroponik Segar",
      kategori_katalog: "Hasil Panen",
      id_kebun: "PGM-003",
      nama_penyedia: "[Contoh] Hidroponik Daun Segar",
      kecamatan: "Wara Utara",
      ketersediaan: "Terbatas",
      satuan_catatan: "Per kemasan 250 gram, tanpa pestisida kimia",
      url_foto: "assets/img/hidroponik-sample.jpg",
      izin_publikasi_wa: true,
      nomor_wa: "6281200001003",
      status_verifikasi: "Disetujui",
      catatan_revisi: "",
      submitted_by: "USR-KONT-02",
      is_dummy: true
    },
    {
      id_katalog: "KAT-004",
      nama_item: "[Contoh] Nutrisi Hidroponik AB Mix Sayur Daun (1 Liter)",
      kategori_katalog: "Nutrisi Hidroponik",
      id_kebun: "PGM-004",
      nama_penyedia: "[Contoh] Kios Sarana Tani Harapan",
      kecamatan: "Wara",
      ketersediaan: "Tersedia",
      satuan_catatan: "Pekat A + B untuk 100 liter larutan siap pakai",
      url_foto: "assets/img/kios-sample.jpg",
      izin_publikasi_wa: true,
      nomor_wa: "6281200001004",
      status_verifikasi: "Disetujui",
      catatan_revisi: "",
      submitted_by: "USR-ADMIN-01",
      is_dummy: true
    },
    {
      id_katalog: "KAT-005",
      nama_item: "[Contoh] Bibit Tomat & Terong Ungu Siap Tanam",
      kategori_katalog: "Bibit Tanaman",
      id_kebun: "PGM-001",
      nama_penyedia: "[Contoh] Kebun Pekarangan Rumah Andi",
      kecamatan: "Wara",
      ketersediaan: "Tersedia",
      satuan_catatan: "Media tanam sekam bakar dan kompos matang",
      url_foto: "assets/img/bibit-sample.jpg",
      izin_publikasi_wa: true,
      nomor_wa: "6281200001001",
      status_verifikasi: "Disetujui",
      catatan_revisi: "",
      submitted_by: "USR-KONT-01",
      is_dummy: true
    },
    {
      id_katalog: "KAT-006",
      nama_item: "[Contoh] Bawang Merah Lokal & Seledri Bedengan",
      kategori_katalog: "Komoditas Pertanian",
      id_kebun: "PGM-006",
      nama_penyedia: "[Contoh] KWT Lestari Wara Selatan",
      kecamatan: "Wara Selatan",
      ketersediaan: "Terbatas",
      satuan_catatan: "Panen mingguan kelompok wanita tani",
      url_foto: "assets/img/panen-sample.jpg",
      izin_publikasi_wa: true,
      nomor_wa: "6281200001006",
      status_verifikasi: "Disetujui",
      catatan_revisi: "",
      submitted_by: "USR-KONT-02",
      is_dummy: true
    }
  ];

  const SEED_GUIDES = [
    {
      id_panduan: "PND-001",
      judul: "Budidaya Cabai Rawit & Tomat di Polybag untuk Iklim Pesisir",
      kategori: "Budidaya Pekarangan",
      waktu_baca: "5 menit baca",
      ringkasan: "Langkah menyiapkan campuran media tanam gembur, penyiraman saat suhu pantai tinggi, serta pencegahan layu pada polybag ukuran 35x35 cm.",
      url_foto: "assets/img/hero-kebun.jpg",
      tanggal_update: "2026-11-20",
      konten_paragraf: [
        "Wilayah pesisir Kota Palopo memiliki intensitas matahari yang tinggi pada siang hari. Penggunaan polybag berwarna gelap membuat akar cepat panas apabila media terlalu padat dan tidak memiliki drainase baik.",
        "Gunakan campuran tanah top-soil, kompos matang, dan sekam bakar dengan perbandingan 1:1:1. Lubangi bagian samping bawah polybag agar air hujan tidak menggenang dan memicu busuk akar.",
        "Lakukan penyiraman dua kali sehari pada pagi (sebelum pukul 08.00) dan sore hari (setelah pukul 16.30). Saat tanaman mulai berbunga, tambahkan pupuk organik cair setiap 7 hari sekali."
      ],
      langkah_praktis: [
        "Pilih bibit berumur 25-30 hari dengan 4-5 helai daun sejati.",
        "Pasang ajir bambu setinggi 80-100 cm sejak awal tanam agar batang tidak patah terkena angin laut.",
        "Pangkas tunas air di bawah cabang utama (cabang Y) untuk memfokuskan nutrisi pada buah."
      ]
    },
    {
      id_panduan: "PND-002",
      judul: "Memulai Hidroponik Sistem Sumbu & NFT Skala Teras Rumah",
      kategori: "Hidroponik",
      waktu_baca: "6 menit baca",
      ringkasan: "Panduan pemula memilih sistem wick hemat listrik atau pipa NFT sederhana, pengaturan kepekatan nutrisi AB Mix, serta peneduh paranet.",
      url_foto: "assets/img/hidroponik-sample.jpg",
      tanggal_update: "2026-11-24",
      konten_paragraf: [
        "Untuk pemula di lahan terbatas, sistem sumbu (wick) memakai bak plastik dan kain flanel jauh lebih terjangkau karena tidak bergantung pada pompa listrik 24 jam.",
        "Sayuran daun cepat panen seperti pakcoy, kangkung, dan selada sangat cocok untuk belajar membaca TDS meter. Pertahankan kepekatan larutan nutrisi di kisaran 600-900 ppm pada fase vegetatif.",
        "Jika posisi teras terpapar matahari penuh di atas pukul 11.00, pasang paranet 50-65% agar suhu air nutrisi tetap sejuk dan akar tetap berwarna putih bersih."
      ],
      langkah_praktis: [
        "Semai benih di rockwool lembap hingga berkecambah (2-3 hari), lalu kenalkan sinar matahari pagi.",
        "Pindahkan ke modul hidroponik saat berdaun sejati agar pertumbuhan batang tidak memanjang (kutilang).",
        "Cek volume air tandon setiap 2 hari dan bersihkan lumut secara berkala."
      ]
    },
    {
      id_panduan: "PND-003",
      judul: "Mengolah Sampah Dapur Menjadi Kompos Pekarangan Tanpa Bau",
      kategori: "Kompos & Media Tanam",
      waktu_baca: "4 menit baca",
      ringkasan: "Teknik komposter ember tumpuk dengan perbandingan bahan hijau dan bahan cokelat agar tidak menimbulkan belatung atau bau menyengat.",
      url_foto: "assets/img/kwt-sample.jpg",
      tanggal_update: "2026-11-28",
      konten_paragraf: [
        "Limbah sayuran, kulit buah, dan daun kering di pekarangan dapat diolah menjadi kompos matang dalam 4-6 minggu untuk mengurangi ketergantungan pada pupuk beli.",
        "Kunci kompos bebas bau adalah keseimbangan antara bahan basah kaya nitrogen (sisa sayur) dan bahan kering kaya karbon (daun kering, serbuk gergaji, atau kardus sobek).",
        "Tutup rapat wadah komposter dari air hujan langsung dan aduk seminggu sekali agar pasokan oksigen bagi mikroba pengurai tetap terjaga."
      ],
      langkah_praktis: [
        "Cacah sisa sayuran menjadi potongan 2-3 cm agar cepat terurai.",
        "Lapisi dasar wadah dengan daun kering setebal 5 cm sebelum memasukkan sampah dapur.",
        "Panen kompos setelah berwarna cokelat gelap, remah, dan berbau seperti tanah hutan."
      ]
    },
    {
      id_panduan: "PND-004",
      judul: "Pengendalian Hama Kutu Daun dengan Pestisida Nabati Bawang Putih",
      kategori: "Pengendalian Hama Alami",
      waktu_baca: "4 menit baca",
      ringkasan: "Resep semprotan organik dari bawang putih dan daun pepaya yang aman untuk sayuran konsumsi harian keluarga.",
      url_foto: "assets/img/bibit-sample.jpg",
      tanggal_update: "2026-12-01",
      konten_paragraf: [
        "Tanaman pekarangan yang dikonsumsi keluarga sebaiknya bebas dari residu pestisida sintetis. Serangan kutu daun (aphids) atau kutu kebul sering muncul di balik daun muda saat pergantian musim.",
        "Haluskan 5 siung bawang putih bersama 2 lembar daun pepaya, rendam dalam 1 liter air selama 12 jam, lalu saring dan tambahkan 2 tetes sabun cuci piring ramah lingkungan sebagai perekat.",
        "Semprotkan merata ke bagian bawah daun pada sore hari agar tidak menyebabkan daun terbakar terik matahari."
      ],
      langkah_praktis: [
        "Periksa bagian bawah pucuk daun minimal 2 kali seminggu.",
        "Pangkas daun yang sudah keriting parah sebelum menyemprot tanaman lain.",
        "Hentikan penyemprotan 3 hari sebelum sayuran dipanen dan cuci bersih sebelum dimasak."
      ]
    }
  ];

  const SEED_USERS = [
    {
      id_user: "USR-KONT-01",
      nama: "Siti Rahmawati (Demo Kontributor)",
      email: "kontributor@palopogreenmap.id",
      password: "demo123",
      role: "kontributor",
      kecamatan: "Wara",
      nomor_wa: "6281200001001",
      status: "Aktif"
    },
    {
      id_user: "USR-KONT-02",
      nama: "Budi Santoso (Demo Kontributor)",
      email: "budi@palopogreenmap.id",
      password: "demo123",
      role: "kontributor",
      kecamatan: "Wara Utara",
      nomor_wa: "6281200001003",
      status: "Aktif"
    },
    {
      id_user: "USR-ADMIN-01",
      nama: "Admin Verifikator (Demo)",
      email: "admin@palopogreenmap.id",
      password: "admin123",
      role: "admin",
      kecamatan: "Wara",
      nomor_wa: "6281200001000",
      status: "Aktif"
    }
  ];

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.locations) && Array.isArray(parsed.catalog)) {
          return parsed;
        }
      }
    } catch (e) {
      // Fall back to clean seed if storage corrupted or unavailable
    }
    const initial = {
      locations: clone(SEED_LOCATIONS),
      catalog: clone(SEED_CATALOG),
      guides: clone(SEED_GUIDES),
      users: clone(SEED_USERS)
    };
    saveStore(initial);
    return initial;
  }

  function saveStore(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.warn("LocalStorage tidak tersedia:", e);
    }
  }

  function resetDemoStore() {
    const fresh = {
      locations: clone(SEED_LOCATIONS),
      catalog: clone(SEED_CATALOG),
      guides: clone(SEED_GUIDES),
      users: clone(SEED_USERS)
    };
    saveStore(fresh);
    return fresh;
  }

  // Auth Session Helpers
  function getCurrentUser() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      const sess = JSON.parse(raw);
      const store = loadStore();
      return store.users.find((u) => u.id_user === sess.id_user) || null;
    } catch (e) {
      return null;
    }
  }

  function login(email, password) {
    const store = loadStore();
    const cleanEmail = String(email || "").trim().toLowerCase();
    const user = store.users.find(
      (u) => u.email.toLowerCase() === cleanEmail && u.password === password
    );
    if (!user) {
      return { ok: false, error: "Email atau kata sandi tidak cocok." };
    }
    if (user.status !== "Aktif") {
      return { ok: false, error: "Akun Anda sedang dinonaktifkan oleh Admin." };
    }
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify({ id_user: user.id_user }));
    } catch (e) {
      return { ok: false, error: "Gagal menyimpan sesi browser." };
    }
    return { ok: true, user: user };
  }

  function register(payload) {
    const store = loadStore();
    const cleanEmail = String(payload.email || "").trim().toLowerCase();
    if (!payload.nama || !cleanEmail || !payload.password) {
      return { ok: false, error: "Nama, email, dan kata sandi wajib diisi." };
    }
    if (payload.password.length < 6) {
      return { ok: false, error: "Kata sandi minimal 6 karakter." };
    }
    if (store.users.some((u) => u.email.toLowerCase() === cleanEmail)) {
      return { ok: false, error: "Email tersebut sudah terdaftar." };
    }
    const newUser = {
      id_user: "USR-KONT-" + String(Date.now()).slice(-5),
      nama: payload.nama.trim(),
      email: cleanEmail,
      password: payload.password,
      role: "kontributor",
      kecamatan: payload.kecamatan || "Wara",
      nomor_wa: (payload.nomor_wa || "").replace(/\D/g, ""),
      status: "Aktif"
    };
    store.users.push(newUser);
    saveStore(store);
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify({ id_user: newUser.id_user }));
    } catch (e) {}
    return { ok: true, user: newUser };
  }

  function logout() {
    try {
      localStorage.removeItem(SESSION_KEY);
    } catch (e) {}
  }

  function updateProfile(userId, updates) {
    const store = loadStore();
    const idx = store.users.findIndex((u) => u.id_user === userId);
    if (idx === -1) return { ok: false, error: "Pengguna tidak ditemukan." };
    store.users[idx] = Object.assign({}, store.users[idx], {
      nama: updates.nama ? updates.nama.trim() : store.users[idx].nama,
      kecamatan: updates.kecamatan || store.users[idx].kecamatan,
      nomor_wa: updates.nomor_wa !== undefined ? updates.nomor_wa.replace(/\D/g, "") : store.users[idx].nomor_wa
    });
    saveStore(store);
    return { ok: true, user: store.users[idx] };
  }

  // Query Helpers (Public MUST filter Disetujui only)
  function getPublicLocations() {
    return loadStore().locations.filter((loc) => loc.status_verifikasi === "Disetujui");
  }

  function getAllLocations() {
    return loadStore().locations;
  }

  function getLocationById(id) {
    return loadStore().locations.find((loc) => loc.id_kebun === id) || null;
  }

  function getPublicCatalog() {
    return loadStore().catalog.filter((item) => item.status_verifikasi === "Disetujui");
  }

  function getAllCatalog() {
    return loadStore().catalog;
  }

  function getGuides() {
    return loadStore().guides;
  }

  function getGuideById(id) {
    return loadStore().guides.find((g) => g.id_panduan === id) || null;
  }

  // Contribution & Admin CRUD Helpers
  function addLocation(payload, user) {
    const store = loadStore();
    const isAdmin = user && user.role === "admin";
    const status = isAdmin && payload.autoApprove ? "Disetujui" : "Menunggu";
    const id = "PGM-" + String(Date.now()).slice(-4);
    const record = {
      id_kebun: id,
      nama_lokasi_pengelola: payload.nama_lokasi_pengelola.trim(),
      kategori_objek: payload.kategori_objek,
      kecamatan: payload.kecamatan,
      latitude: parseFloat(payload.latitude),
      longitude: parseFloat(payload.longitude),
      metode_budidaya: payload.metode_budidaya,
      komoditas_utama: payload.komoditas_utama.trim(),
      estimasi_luas_m2: parseInt(payload.estimasi_luas_m2, 10) || 0,
      status_panen: payload.status_panen,
      url_foto_lokasi: payload.url_foto_lokasi || "assets/img/hero-kebun.jpg",
      deskripsi: (payload.deskripsi || "").trim(),
      izin_publikasi_wa: Boolean(payload.izin_publikasi_wa),
      nomor_wa: payload.izin_publikasi_wa ? String(payload.nomor_wa || "").replace(/\D/g, "") : "",
      status_verifikasi: status,
      catatan_revisi: "",
      submitted_by: user ? user.id_user : "USR-KONT-01",
      created_at: new Date().toISOString().slice(0, 10),
      is_dummy: true
    };
    store.locations.unshift(record);
    saveStore(store);
    return record;
  }

  function updateLocation(id, updates, resetToPending) {
    const store = loadStore();
    const idx = store.locations.findIndex((l) => l.id_kebun === id);
    if (idx === -1) return null;
    const prev = store.locations[idx];
    const next = Object.assign({}, prev, updates);
    if (updates.latitude !== undefined) next.latitude = parseFloat(updates.latitude);
    if (updates.longitude !== undefined) next.longitude = parseFloat(updates.longitude);
    if (updates.estimasi_luas_m2 !== undefined) {
      next.estimasi_luas_m2 = parseInt(updates.estimasi_luas_m2, 10) || 0;
    }
    if (resetToPending) {
      next.status_verifikasi = "Menunggu";
      next.catatan_revisi = "";
    }
    store.locations[idx] = next;
    saveStore(store);
    return next;
  }

  function deleteLocation(id) {
    const store = loadStore();
    store.locations = store.locations.filter((l) => l.id_kebun !== id);
    saveStore(store);
  }

  function verifyLocation(id, status, note) {
    const store = loadStore();
    const idx = store.locations.findIndex((l) => l.id_kebun === id);
    if (idx === -1) return null;
    store.locations[idx].status_verifikasi = status;
    store.locations[idx].catatan_revisi = note || "";
    saveStore(store);
    return store.locations[idx];
  }

  function addCatalogItem(payload, user) {
    const store = loadStore();
    const isAdmin = user && user.role === "admin";
    const status = isAdmin && payload.autoApprove ? "Disetujui" : "Menunggu";
    const linked = payload.id_kebun ? getLocationById(payload.id_kebun) : null;
    const record = {
      id_katalog: "KAT-" + String(Date.now()).slice(-4),
      nama_item: payload.nama_item.trim(),
      kategori_katalog: payload.kategori_katalog,
      id_kebun: payload.id_kebun || "",
      nama_penyedia: linked ? linked.nama_lokasi_pengelola : (payload.nama_penyedia || user.nama),
      kecamatan: linked ? linked.kecamatan : (payload.kecamatan || "Wara"),
      ketersediaan: payload.ketersediaan || "Tersedia",
      satuan_catatan: (payload.satuan_catatan || "").trim(),
      url_foto: payload.url_foto || "assets/img/bibit-sample.jpg",
      izin_publikasi_wa: Boolean(payload.izin_publikasi_wa),
      nomor_wa: payload.izin_publikasi_wa ? String(payload.nomor_wa || "").replace(/\D/g, "") : "",
      status_verifikasi: status,
      catatan_revisi: "",
      submitted_by: user ? user.id_user : "USR-KONT-01",
      is_dummy: true
    };
    store.catalog.unshift(record);
    saveStore(store);
    return record;
  }

  function updateCatalogItem(id, updates, resetToPending) {
    const store = loadStore();
    const idx = store.catalog.findIndex((c) => c.id_katalog === id);
    if (idx === -1) return null;
    const next = Object.assign({}, store.catalog[idx], updates);
    if (resetToPending) {
      next.status_verifikasi = "Menunggu";
      next.catatan_revisi = "";
    }
    store.catalog[idx] = next;
    saveStore(store);
    return next;
  }

  function verifyCatalogItem(id, status, note) {
    const store = loadStore();
    const idx = store.catalog.findIndex((c) => c.id_katalog === id);
    if (idx === -1) return null;
    store.catalog[idx].status_verifikasi = status;
    store.catalog[idx].catatan_revisi = note || "";
    saveStore(store);
    return store.catalog[idx];
  }

  function deleteCatalogItem(id) {
    const store = loadStore();
    store.catalog = store.catalog.filter((c) => c.id_katalog !== id);
    saveStore(store);
  }

  function saveGuide(payload) {
    const store = loadStore();
    if (payload.id_panduan) {
      const idx = store.guides.findIndex((g) => g.id_panduan === payload.id_panduan);
      if (idx !== -1) {
        store.guides[idx] = Object.assign({}, store.guides[idx], payload, {
          tanggal_update: new Date().toISOString().slice(0, 10)
        });
        saveStore(store);
        return store.guides[idx];
      }
    }
    const created = {
      id_panduan: "PND-" + String(Date.now()).slice(-4),
      judul: payload.judul.trim(),
      kategori: payload.kategori,
      waktu_baca: payload.waktu_baca || "4 menit baca",
      ringkasan: payload.ringkasan.trim(),
      url_foto: payload.url_foto || "assets/img/hero-kebun.jpg",
      tanggal_update: new Date().toISOString().slice(0, 10),
      konten_paragraf: payload.konten_paragraf || [payload.ringkasan.trim()],
      langkah_praktis: payload.langkah_praktis || []
    };
    store.guides.unshift(created);
    saveStore(store);
    return created;
  }

  function deleteGuide(id) {
    const store = loadStore();
    store.guides = store.guides.filter((g) => g.id_panduan !== id);
    saveStore(store);
  }

  function toggleUserStatus(userId) {
    const store = loadStore();
    const idx = store.users.findIndex((u) => u.id_user === userId);
    if (idx === -1) return null;
    store.users[idx].status = store.users[idx].status === "Aktif" ? "Nonaktif" : "Aktif";
    saveStore(store);
    return store.users[idx];
  }

  // Export Formatters (GeoJSON, CSV, JSON)
  function toGeoJSON(locations) {
    const list = locations || getPublicLocations();
    return {
      type: "FeatureCollection",
      metadata: {
        source: "Palopo GreenMap (Data Contoh Prototipe)",
        exported_at: new Date().toISOString()
      },
      features: list.map((loc) => ({
        type: "Feature",
        geometry: {
          type: "Point",
          coordinates: [loc.longitude, loc.latitude]
        },
        properties: {
          id_kebun: loc.id_kebun,
          nama_lokasi_pengelola: loc.nama_lokasi_pengelola,
          kategori_objek: loc.kategori_objek,
          kecamatan: loc.kecamatan,
          metode_budidaya: loc.metode_budidaya,
          komoditas_utama: loc.komoditas_utama,
          estimasi_luas_m2: loc.estimasi_luas_m2,
          status_panen: loc.status_panen,
          url_foto_lokasi: loc.url_foto_lokasi,
          is_dummy: loc.is_dummy
        }
      }))
    };
  }

  function toCSV(locations) {
    const list = locations || getPublicLocations();
    const headers = [
      "id_kebun",
      "nama_lokasi_pengelola",
      "kategori_objek",
      "kecamatan",
      "latitude",
      "longitude",
      "metode_budidaya",
      "komoditas_utama",
      "estimasi_luas_m2",
      "status_panen",
      "url_foto_lokasi",
      "is_dummy"
    ];
    const escapeCell = (val) => {
      const s = String(val === undefined || val === null ? "" : val);
      return `"${s.replace(/"/g, '""')}"`;
    };
    const rows = [headers.join(",")];
    list.forEach((loc) => {
      rows.push(headers.map((h) => escapeCell(loc[h])).join(","));
    });
    return rows.join("\r\n");
  }

  global.GreenMapStore = {
    KECAMATAN_LIST,
    KATEGORI_OBJEK,
    METODE_BUDIDAYA,
    STATUS_PANEN,
    STATUS_KONTRIBUSI,
    KATALOG_KATEGORI,
    KETERSEDIAAN_LIST,
    PALOPO_CENTER,
    loadStore,
    resetDemoStore,
    getCurrentUser,
    login,
    register,
    logout,
    updateProfile,
    getPublicLocations,
    getAllLocations,
    getLocationById,
    getPublicCatalog,
    getAllCatalog,
    getGuides,
    getGuideById,
    addLocation,
    updateLocation,
    deleteLocation,
    verifyLocation,
    addCatalogItem,
    updateCatalogItem,
    verifyCatalogItem,
    deleteCatalogItem,
    saveGuide,
    deleteGuide,
    toggleUserStatus,
    toGeoJSON,
    toCSV
  };
})(window);
