// Data UMKM Khas Gunungkidul untuk Desa Pengkol

const umkmData = [
    {
        id: 1,
        category: "makanan",
        title: "Gathot Kering Khas Gunungkidul",
        owner: "Kelompok Ibu PKK Dukuh Pengkol",
        description: "Gathot (gaplek/singkong kering) olahan khas Gunungkidul. Diproses secara tradisional tanpa pengawet, siap masak untuk berbagai olahan makanan.",
        price: "Rp 25.000/kg",
        contact: "0812-3456-7891",
        image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800",
        featured: true,
        dukuh: "Pengkol"
    },
    {
        id: 2,
        category: "kerajinan",
        title: "Kerajinan Batik Ciprat'",
        owner: "Ibu Dewi - Dukuh Pagutan",
        description: "Kerajinan bambu berupa furniture, alat rumah tangga, dan souvenir. Menggunakan bambu lokal dengan teknik anyaman tradisional.",
        price: "Rp 100.000 - 200.000",
        contact: "0857-8901-2346",
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800",
        featured: true,
        dukuh: "Pagutan"
    },
    {
        id: 3,
      
    },
    {
        id: 4,
        category: "makanan",
        title: "Kripik Tempe Rasa Original",
        owner: "Ibu Siti - Dukuh Sembungan",
        description: "Kripik tempe dengan bumbu khas Jawa. Renyah, gurih, dibuat dari kedelai pilihan tanpa MSG dan pengawet.",
        price: "Rp 15.000/100gr",
        contact: "0821-2345-6790",
        image: "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?auto=format&fit=crop&w=800",
        featured: false,
        dukuh: "Sembungan"
    },
    {
        id: 5,
       
    },
    {
        id: 6,
        category: "kerajinan",
        title: "Tenun Lurik Khas Gunungkidul",
        owner: "Kelompok Pengrajin Dukuh Girirejo",
        description: "Kain tenun lurik dengan motif tradisional Gunungkidul. Dibuat menggunakan alat tenun bukan mesin (ATBM).",
        price: "Rp 150.000 - 750.000",
        contact: "0815-6789-0124",
        image: "https://images.unsplash.com/photo-1594736797933-d0f9593a283d?auto=format&fit=crop&w=800",
        featured: false,
        dukuh: "Girirejo"
    },
    {
        id: 7,
        category: "pertanian",
        title: "Madu Hutan Asli Gunungkidul",
        owner: "Kelompok Tani Hutan Lestari",
        description: "Madu murni hasil panen dari hutan Gunungkidul. Rasanya manis alami dengan khasiat obat yang tinggi.",
        price: "Rp 80.000/500ml",
        contact: "0818-9012-3456",
        image: "https://images.unsplash.com/photo-1587049352851-8d4e89133924?auto=format&fit=crop&w=800",
        featured: true,
        dukuh: "Kebonagung"
    },
    {
        id: 8,
        category: "makanan",
        title: "Dawet Ayu Khas Desa",
        owner: "Ibu Ratna - Dukuh Mangunan",
        description: "Minuman tradisional dawet dengan gula aren asli. Disajikan dengan es serut dan santan segar.",
        price: "Rp 5.000/gelas",
        contact: "0823-4567-8901",
        image: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&w=800",
        featured: false,
        dukuh: "Mangunan"
    }
];


// Data Kategori UMKM
const umkmCategories = [
    { id: "makanan", name: "Makanan Olahan", icon: "🍲" },
    { id: "kerajinan", name: "Kerajinan Tangan", icon: "🎨" },
    { id: "pertanian", name: "Hasil Pertanian", icon: "🌾" },
    { id: "jasa", name: "Jasa", icon: "🛠️" }
];

// Data Prestasi UMKM Desa
const prestasiUMKM = [
    "Juara 1 Lomba Produk Unggulan Desa se-Kecamatan Nglipar 2023",
    "Peraih Hibah Kemenkop UKM untuk Pengembangan UMKM 2022",
    "Pameran di Jogja Expo Center 2023",
    "Mitra Binaan Dinas Perindustrian dan Perdagangan Gunungkidul"
];

// EKSPOR DATA KE WINDOW OBJECT
window.umkmData = umkmData;
window.umkmCategories = umkmCategories;
window.prestasiUMKM = prestasiUMKM;
