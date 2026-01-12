// Data Agenda Khusus Desa Pengkol

const agendaData = [
    {
        id: 1,
        title: "Musyawarah Desa (Musdes) Tahunan",
        date: "2024-12-10",
        time: "09.00 - 15.00 WIB",
        location: "Balai Desa Pengkol",
        description: "Musyawarah desa membahas APBDes 2025, program kerja, dan evaluasi kinerja tahun 2024. Diikuti seluruh perangkat desa dan perwakilan 10 dukuh.",
        category: "pemerintahan",
        peserta: "Perangkat Desa, BPD, Tokoh Masyarakat, Perwakilan Dukuh"
    },
    {
        id: 2,
        title: "Pelatihan Digital Marketing untuk UMKM",
        date: "2024-12-15",
        time: "13.00 - 16.00 WIB",
        location: "Aula Kantor Desa",
        description: "Pelatihan gratis untuk pelaku UMKM desa tentang pemasaran digital, social media marketing, dan e-commerce. Bersama Dinas Koperasi dan UKM Gunungkidul.",
        category: "ekonomi",
        peserta: "Pelaku UMKM, Karang Taruna, Ibu PKK"
    },
    {
        id: 3,
        title: "Pasar Murah Sembako Bulanan",
        date: "2024-12-20",
        time: "08.00 - 14.00 WIB",
        location: "Lapangan Dukuh Pengkol",
        description: "Pasar murah sembako dengan harga khusus untuk warga Desa Pengkol. Kerjasama dengan Bulog dan Dinas Perdagangan Gunungkidul.",
        category: "ekonomi",
        peserta: "Seluruh Warga Desa"
    },
    {
        id: 4,
        title: "Festival Budaya & Pentas Seni 10 Dukuh",
        date: "2024-12-25",
        time: "16.00 - 22.00 WIB",
        location: "Area Wisata Bukit Karangmojo",
        description: "Festival budaya menampilkan kesenian tradisional dari 10 dukuh: jathilan, karawitan, wayang kulit, dan drama tradisional.",
        category: "budaya",
        peserta: "Seniman Desa, Masyarakat, Tamu Undangan"
    },
    {
        id: 5,
        title: "Gotong Royong Bersih Desa",
        date: "2025-01-05",
        time: "07.00 - 11.00 WIB",
        location: "Seluruh 10 Dukuh",
        description: "Kegiatan gotong royong serentak di 10 dukuh membersihkan lingkungan, saluran air, dan fasilitas umum.",
        category: "lingkungan",
        peserta: "Seluruh Warga Desa"
    },
    {
        id: 6,
        title: "Pemeriksaan Kesehatan Gratis",
        date: "2025-01-10",
        time: "09.00 - 15.00 WIB",
        location: "Puskesmas Pembantu Desa",
        description: "Pemeriksaan kesehatan gratis: tensi darah, gula darah, kolesterol, dan konsultasi dokter umum. Kerjasama dengan Puskesmas Nglipar.",
        category: "kesehatan",
        peserta: "Lansia, Ibu Hamil, Balita, Warga Umum"
    },
    {
        id: 7,
        title: "Pelatihan Pertanian Organik",
        date: "2025-01-15",
        time: "08.00 - 12.00 WIB",
        location: "Lahan Percobaan Dukuh Kebonagung",
        description: "Pelatihan teknik pertanian organik dan pembuatan pupuk kompos untuk petani desa. Bersama Dinas Pertanian Gunungkidul.",
        category: "pertanian",
        peserta: "Petani, Kelompok Tani, Penyuluh Pertanian"
    },
    {
        id: 8,
        title: "Rakor Perangkat Desa dan Kepala Dukuh",
        date: "2025-01-20",
        time: "19.00 - 21.00 WIB",
        location: "Kantor Desa Pengkol",
        description: "Rapat koordinasi bulanan membahas perkembangan 10 dukuh, masalah yang dihadapi, dan koordinasi program desa.",
        category: "pemerintahan",
        peserta: "Perangkat Desa, 10 Kepala Dukuh, BPD"
    }
];

// Data Kategori Agenda
const agendaCategories = [
    { id: "pemerintahan", name: "Pemerintahan", color: "#2c5530", icon: "🏛️" },
    { id: "ekonomi", name: "Ekonomi", color: "#27ae60", icon: "💰" },
    { id: "budaya", name: "Budaya", color: "#9b59b6", icon: "🎭" },
    { id: "lingkungan", name: "Lingkungan", color: "#2ecc71", icon: "🌳" },
    { id: "kesehatan", name: "Kesehatan", color: "#e74c3c", icon: "🏥" },
    { id: "pertanian", name: "Pertanian", color: "#f39c12", icon: "🚜" }
];

// Kalender Kegiatan Tetap
const kalenderTetap = [
    {
        hari: "Setiap Senin",
        kegiatan: "Apel Pagi Perangkat Desa",
        waktu: "07.30 WIB"
    },
    {
        hari: "Setiap Selasa",
        kegiatan: "Pelayanan Administrasi Khusus",
        waktu: "08.00 - 14.00 WIB"
    },
    {
        hari: "Setiap Rabu",
        kegiatan: "Kunjungan ke Dukuh (Bergiliran)",
        waktu: "09.00 - 12.00 WIB"
    },
    {
        hari: "Setiap Kamis",
        kegiatan: "Pertemuan dengan Tokoh Masyarakat",
        waktu: "19.00 - 21.00 WIB"
    },
    {
        hari: "Setiap Jumat",
        kegiatan: "Kerja Bakti Lingkungan",
        waktu: "07.00 - 09.00 WIB"
    },
    {
        hari: "Setiap Sabtu Minggu",
        kegiatan: "Pos Kamling (Siskamling)",
        waktu: "20.00 - 06.00 WIB"
    }
];