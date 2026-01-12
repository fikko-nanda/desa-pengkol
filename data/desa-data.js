// Data Khusus Desa Pengkol, Nglipar, Gunungkidul

// Data 10 Dukuh Desa Pengkol
const dukuhData = [
    {
        id: 1,
        name: "Gagan",
        rw: 1,
        rt: 6,
        kepalaDukuh: "RUSTUTI WAHYUNINGSIH",
        jumlahKK: 147,
        jumlahPenduduk: 465,
        karakteristik: "Pusat pemerintahan desa, terdapat Kantor Desa dan Balai Desa",
        potensi: "Pusat ekonomi, pendidikan, dan pemerintahan"
    },
    {
        id: 2,
        name: "Gebang",
        rw: 2,
        rt: 6,
        kepalaDukuh: "AGUS BAYU SETYA BUDI",
        jumlahKK: 182,
        jumlahPenduduk: 568,
        karakteristik: "Wilayah pertanian dengan sawah tadah hujan yang subur",
        potensi: "Pertanian padi dan palawija"
    },
    {
        id: 3,
        name: "Geger",
        rw: 3,
        rt: 15,
        kepalaDukuh: "SUMARJO",
        jumlahKK: 224,
        jumlahPenduduk: 680,
        karakteristik: "Daerah perbukitan dengan panorama alam yang indah",
        potensi: "Agrowisata dan perkebunan buah"
    },
    {
        id: 4,
        name: "Glompong",
        rw: 4,
        rt: 6,
        kepalaDukuh: "AGUS WIDODO",
        jumlahKK: 85,
        jumlahPenduduk: 274,
        karakteristik: "Dukuh terpadat dengan masyarakat yang heterogen",
        potensi: "UKM kerajinan tangan dan home industry"
    },
    {
        id: 5,
        name: "Karangsari",
        rw: 5,
        rt: 16,
        kepalaDukuh: "MARYONO, AMd.",
        jumlahKK: 286,
        jumlahPenduduk: 906,
        karakteristik: "Wilayah dengan sumber mata air alami",
        potensi: "Sumber air bersih dan perikanan air tawar"
    },
    {
        id: 6,
        name: "Kebonjero",
        rw: 6,
        rt: 16,
        kepalaDukuh: "Bapak Wasidi",
        jumlahKK: 240,
        jumlahPenduduk: 722,
        karakteristik: "Dukuh yang terkenal dengan kesenian tradisional",
        potensi: "Kesenian jathilan dan karawitan"
    },
    {
        id: 7,
        name: "Kedokploso",
        rw: 7,
        rt: 7,
        kepalaDukuh: "SUPRIYADI",
        jumlahKK: 130,
        jumlahPenduduk: 391,
        karakteristik: "Sentra perkebunan dan tanaman keras",
        potensi: "Perkebunan melinjo, cengkeh, dan kopi"
    },
    {
        id: 8,
        name: "Pagutan",
        rw: 8,
        rt: 9,
        kepalaDukuh: " SUBAGYO",
        jumlahKK: 242,
        jumlahPenduduk: 710,
        karakteristik: "Wilayah dengan akses transportasi yang baik",
        potensi: "Pengembangan ekonomi kreatif"
    },
    {
        id: 9,
        name: "Pengkol",
        rw: 9,
        rt: 10,
        kepalaDukuh: "YULI LESTARI, SE.",
        jumlahKK: 313,
        jumlahPenduduk: 1007,
        karakteristik: "Dukuh dengan banyak pemuda kreatif",
        potensi: "Startup desa dan teknologi informasi"
    },
    {
        id: 10,
        name: "Wungurejo",
        rw: 10,
        rt: 10,
        kepalaDukuh: "BARIYO",
        jumlahKK: 135,
        jumlahPenduduk: 439,
        karakteristik: "Wilayah perbatasan dengan panorama pegunungan",
        potensi: "Wisata alam dan homestay"
    }
];

// Data Statistik Desa Pengkol
const desaStats = {
    totalPenduduk: 3120,
    totalKK: 835,
    luasWilayah: 1250, // dalam hektar
    jumlahRW: 10,
    jumlahRT: 35,
    jumlahDukuh: 10,
    ketinggian: 350, // meter di atas permukaan laut
    iklim: "Tropis Basah dengan musim kemarau yang panjang",
    batasUtara: "Desa Nglipar",
    batasSelatan: "Desa Kedungpoh",
    batasBarat: "Desa Pilangrejo",
    batasTimur: "Desa Bendungan"
};

// Data Kepemimpinan Desa
const kepemimpinanData = {
    Lurah: "AGUS SUNARJO",
    Carik: "ANTONIA INDARWANTO, SE",
    Jagabaya: "SIGIT SANTOSO",
    UluUlu: "WARTOYO",
    Kamituwa: "SULARJA",
    KaurPangripta: "ANISA DIAN PERTIWI, S.Pd.",
    KaurTataLaksana: "DEWI RIA RAHAYU, SE.",
    KaurDanarta: "TRI SUSANTO",
    StafKaTataLaksana: "SUMARYADI",
    StafKamituwa: "DIDIK ROHNIYAWAN",
    StafJagabaya: "SURYANTO"
};

// Data Potensi Wisata
const wisataData = [
    {
        id: 1,
        name: "Bukit Karangmojo",
        type: "Wisata Alam",
        location: "Dukuh Karangmojo",
        description: "Bukit dengan panorama 360° melihat seluruh wilayah Desa Pengkol. Cocok untuk camping dan foto sunrise.",
        facilities: "Area parkir, warung makan, spot foto"
    },
    {
        id: 2,
        name: "Mata Air Kedungpoh",
        type: "Wisata Alam",
        location: "Dukuh Kedungpoh",
        description: "Sumber mata air alami yang jernih dan tidak pernah kering sepanjang tahun.",
        facilities: "Kolam pemandian, area piknik, musholla"
    },
    {
        id: 3,
        name: "Agrowisata Kebonagung",
        type: "Wisata Pertanian",
        location: "Dukuh Kebonagung",
        description: "Perkebunan organik dengan sistem edukasi pertanian untuk pengunjung.",
        facilities: "Kebun contoh, area panen buah, workshop pertanian"
    },
    {
        id: 4,
        name: "Sanggar Seni Girirejo",
        type: "Wisata Budaya",
        location: "Dukuh Girirejo",
        description: "Sanggar seni tradisional yang melestarikan kesenian jathilan dan karawitan.",
        facilities: "Panggung pertunjukan, museum mini, workshop seni"
    }
];

// Data Galeri
const galleryData = {
    alam: [
        { id: 1, url: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800", title: "Panorama Perbukitan" },
        { id: 2, url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800", title: "Sawah Tadah Hujan" },
        { id: 3, url: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=800", title: "Mata Air Alami" },
        { id: 4, url: "https://images.unsplash.com/photo-1464207687429-7505649dae38?auto=format&fit=crop&w=800", title: "Sunrise di Bukit" }
    ],
    kegiatan: [
        { id: 5, url: "https://images.unsplash.com/photo-1517999144091-3d9dca6d1e43?auto=format&fit=crop&w=800", title: "Gotong Royong" },
        { id: 6, url: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800", title: "Balai Pintar" },
        { id: 7, url: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=800", title: "Pelatihan UMKM" },
        { id: 8, url: "https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?auto=format&fit=crop&w=800", title: "Kegiatan PKK" }
    ],
    budaya: [
        { id: 9, url: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=800", title: "Kesenian Jathilan" },
        { id: 10, url: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=800", title: "Wayang Kulit" },
        { id: 11, url: "https://images.unsplash.com/photo-1527525443983-6e60c75fff46?auto=format&fit=crop&w=800", title: "Karawitan" },
        { id: 12, url: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=800", title: "Festival Desa" }
    ]
};