/* =========================================================
   assets/js/data-dummy.js
   DATA DUMMY (data contoh) untuk Tahap 2.
   Bentuknya: ARRAY yang berisi OBJEK. Setiap objek = satu laporan.
   Pada Tahap 3, data ini DIGANTI oleh isi tabel "laporan" di database,
   dengan nama kolom yang sama persis.
   ========================================================= */

const dataLaporan = [
  {
    kode: 'LPR-261206-482',
    nama: 'Rina Lestari',
    kategori: 'Listrik',
    lokasi: 'Gedung B, Ruang 204',
    deskripsi: 'Lampu di atas papan tulis mati sejak Senin.',
    status: 'Baru',
    dibuat_pada: '06-12-2026 09:15'
  },
  {
    kode: 'LPR-261205-117',
    nama: 'Budi Santoso',
    kategori: 'Komputer dan Jaringan',
    lokasi: 'Laboratorium Komputer 2',
    deskripsi: 'Wi-Fi sering terputus pada jam praktikum.',
    status: 'Diproses',
    dibuat_pada: '05-12-2026 13:40'
  },
  {
    kode: 'LPR-261204-905',
    nama: 'Sari Wulandari',
    kategori: 'Air dan Sanitasi',
    lokasi: 'Toilet Gedung A Lantai 1',
    deskripsi: 'Keran wastafel bocor dan air menggenang.',
    status: 'Selesai',
    dibuat_pada: '04-12-2026 08:05'
  },
  {
    kode: 'LPR-261204-330',
    nama: 'Andi Pratama',
    kategori: 'Furnitur',
    lokasi: 'Perpustakaan, meja baca 5',
    deskripsi: 'Kaki meja patah sehingga meja miring.',
    status: 'Baru',
    dibuat_pada: '04-12-2026 10:22'
  },
  {
    kode: 'LPR-261203-761',
    nama: 'Dewi Anggraini',
    kategori: 'Kebersihan',
    lokasi: 'Kantin Utama',
    deskripsi: 'Tempat sampah penuh dan tidak diangkut dua hari.',
    status: 'Diproses',
    dibuat_pada: '03-12-2026 15:10'
  }
];
