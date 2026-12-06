/* =========================================================
   FILE: assets/js/cek.js

   FUNGSI:
   Memeriksa status laporan berdasarkan kode laporan
   yang dimasukkan oleh pengguna.

   SUMBER DATA:
   dataLaporan dari file data-dummy.js
   ========================================================= */

// =========================================================
// BAGIAN 1. MENGAMBIL ELEMEN HTML
// =========================================================

// const digunakan untuk membuat variabel yang tidak
// dapat diberi nilai baru.

// document adalah objek yang mewakili halaman HTML.

// getElementById() digunakan untuk mencari elemen HTML
// berdasarkan atribut id.

// Mengambil elemen form dengan id="formCek".
const formCek = document.getElementById("formCek");

// Mengambil elemen div dengan id="hasilCek".
// Elemen ini digunakan untuk menampilkan hasil pencarian.

const hasilCek = document.getElementById("hasilCek");

// Menampilkan informasi ke Console browser.
// console.log() digunakan untuk melihat nilai variabel
// dan mengetahui apakah suatu bagian program dijalankan.

console.log("=== 1. CEK ELEMEN HTML ===");

console.log("Form Cek:", formCek);
console.log("Tempat Hasil:", hasilCek);

// Memastikan kedua elemen HTML berhasil ditemukan.
// Jika tidak ditemukan, program dihentikan agar tidak
// terjadi error ketika elemen digunakan.

if (!formCek || !hasilCek) {
  console.error("Elemen HTML formCek atau hasilCek tidak ditemukan!");

  throw new Error("Elemen HTML tidak tersedia.");
}

// =========================================================
// BAGIAN 2. MEMASANG EVENT LISTENER
// =========================================================

// addEventListener() digunakan untuk mendengarkan kejadian
// pada elemen HTML.

// 'submit' adalah jenis kejadian yang dipantau.

// Artinya:
// Ketika pengguna menekan tombol Cek, fungsi di bawah
// ini akan dijalankan.

formCek.addEventListener("submit", function (kejadian) {
  console.log("=== 2. EVENT SUBMIT DIJALANKAN ===");

  // =======================================================
  // BAGIAN 3. MENCEGAH HALAMAN DIMUAT ULANG
  // =======================================================

  // preventDefault() digunakan untuk mencegah perilaku
  // bawaan browser ketika formulir dikirim.

  // Tujuannya agar proses pencarian dapat dilakukan
  // langsung oleh JavaScript tanpa reload halaman.

  kejadian.preventDefault();

  console.log("Submit berhasil, halaman tidak dimuat ulang.");

  // =======================================================
  // BAGIAN 4. MENGAMBIL INPUT PENGGUNA
  // =======================================================

  // getElementById('kode') mencari elemen input
  // yang memiliki id="kode".

  // value mengambil isi yang diketik pengguna.

  // trim() menghapus spasi di awal dan akhir teks.

  // toUpperCase() mengubah semua huruf menjadi kapital.

  // Contoh:
  // Input:  " lpr-001 "
  // Hasil:  "LPR-001"

  const kodeDicari = document.getElementById("kode").value.trim().toUpperCase();

  // Menampilkan kode yang sudah dibersihkan ke Console.

  console.log("=== 3. MEMERIKSA INPUT ===");

  console.log("Kode yang dimasukkan:", kodeDicari);

  console.log("Tipe data kode:", typeof kodeDicari);

  // =======================================================
  // BAGIAN 5. VALIDASI INPUT
  // =======================================================

  // if digunakan untuk memeriksa kondisi.

  // === berarti membandingkan nilai dan tipe data.

  // Jika kodeDicari sama dengan string kosong (''),
  // artinya pengguna belum memasukkan kode laporan.

  if (kodeDicari === "") {
    console.warn("Input kosong. Validasi gagal.");

    // innerHTML digunakan untuk mengubah isi elemen HTML.

    // Pesan kesalahan ditampilkan di dalam elemen hasilCek.

    hasilCek.innerHTML =
      '<div class="notifikasi notifikasi-galat">' +
      "Kode laporan wajib diisi." +
      "</div>";

    console.log("Pesan validasi kosong berhasil ditampilkan.");

    // return menghentikan fungsi saat ini.

    // Artinya proses tidak dilanjutkan ke pencarian data
    // karena pengguna belum memasukkan kode.

    return;
  }

  console.log("Input valid. Melanjutkan pencarian.");

  // =======================================================
  // BAGIAN 6. MEMERIKSA DATA LAPORAN
  // =======================================================

  // dataLaporan merupakan array yang berasal dari
  // file data-dummy.js.

  // Array adalah tempat untuk menyimpan banyak data
  // dalam satu variabel.

  // Periksa apakah dataLaporan tersedia.

  if (typeof dataLaporan === "undefined") {
    console.error("Variabel dataLaporan tidak ditemukan!");

    hasilCek.innerHTML =
      '<div class="notifikasi notifikasi-galat">' +
      "Data laporan belum tersedia." +
      "</div>";

    return;
  }

  // Menampilkan seluruh data laporan di Console.

  console.log("=== 4. DATA LAPORAN ===");

  console.log("Isi data laporan:", dataLaporan);

  console.log("Jumlah laporan:", dataLaporan.length);

  // =======================================================
  // BAGIAN 7. MENCARI LAPORAN MENGGUNAKAN FIND()
  // =======================================================

  // find() adalah fungsi bawaan JavaScript untuk mencari
  // satu data pertama yang memenuhi kondisi tertentu
  // di dalam array.

  // function(item) merupakan fungsi yang menerima
  // setiap objek laporan yang sedang diperiksa.

  // item.kode mengambil kode dari objek laporan.

  // item.kode === kodeDicari membandingkan apakah kode
  // pada data sama dengan kode yang dimasukkan pengguna.

  // return mengembalikan hasil perbandingan kepada find().

  const laporan = dataLaporan.find(function (item) {
    console.log("Sedang memeriksa data:", item);

    console.log("Kode pada data:", item.kode);

    console.log("Kode yang dicari:", kodeDicari);

    // Membandingkan kode laporan.

    const cocok = item.kode === kodeDicari;

    // Menampilkan hasil perbandingan.
    // true  = kode cocok.
    // false = kode tidak cocok.

    console.log("Apakah kode cocok?", cocok);

    // Mengembalikan hasil perbandingan kepada find().

    return cocok;
  });

  // Menampilkan hasil akhir pencarian.

  console.log("=== 5. HASIL PENCARIAN ===");

  console.log("Hasil pencarian:", laporan);

  // =======================================================
  // BAGIAN 8. MEMERIKSA HASIL PENCARIAN
  // =======================================================

  // Jika laporan bernilai undefined, artinya data
  // yang dicari tidak ditemukan di dalam array.

  if (laporan === undefined) {
    console.warn("Laporan tidak ditemukan!");

    // Menampilkan pesan bahwa kode tidak ditemukan.

    // Penggabungan teks menggunakan operator +.

    hasilCek.innerHTML =
      '<div class="notifikasi notifikasi-galat">' +
      "Kode <strong>" +
      kodeDicari +
      "</strong> tidak ditemukan." +
      "</div>";

    console.log("Pesan laporan tidak ditemukan ditampilkan.");

    // Menghentikan fungsi karena laporan tidak tersedia.

    return;
  }

  // Jika program sampai di bagian ini,
  // artinya laporan berhasil ditemukan.

  console.log("Laporan berhasil ditemukan!");

  console.log("Kode:", laporan.kode);

  console.log("Kategori:", laporan.kategori);

  console.log("Lokasi:", laporan.lokasi);

  console.log("Tanggal:", laporan.dibuat_pada);

  console.log("Status:", laporan.status);

  // =======================================================
  // BAGIAN 9. MEMBUAT KELAS CSS STATUS
  // =======================================================

  // toLowerCase() mengubah teks menjadi huruf kecil.

  // Contoh:
  // "Diproses" menjadi "diproses".

  // Operator + digunakan untuk menggabungkan teks.

  // Hasil:
  // "status-" + "diproses"
  // menjadi "status-diproses".

  const kelasStatus = "status-" + laporan.status.toLowerCase();

  console.log("=== 6. MEMBUAT KELAS STATUS ===");

  console.log("Kelas CSS:", kelasStatus);

  // =======================================================
  // BAGIAN 10. MENAMPILKAN HASIL PENCARIAN
  // =======================================================

  // innerHTML digunakan untuk memasukkan HTML ke dalam
  // elemen dengan id="hasilCek".

  // Operator + digunakan untuk menggabungkan HTML
  // dengan nilai dari objek laporan.

  // Setiap laporan memiliki properti:
  // kode
  // kategori
  // lokasi
  // dibuat_pada
  // status

  hasilCek.innerHTML =
    '<table class="tabel-ringkas">' +
    // Menampilkan kode laporan.

    "<tr><th>Kode</th><td>" +
    laporan.kode +
    "</td></tr>" +
    // Menampilkan kategori laporan.

    "<tr><th>Kategori</th><td>" +
    laporan.kategori +
    "</td></tr>" +
    // Menampilkan lokasi laporan.

    "<tr><th>Lokasi</th><td>" +
    laporan.lokasi +
    "</td></tr>" +
    // Menampilkan tanggal laporan dibuat.

    "<tr><th>Tanggal Lapor</th><td>" +
    laporan.dibuat_pada +
    "</td></tr>" +
    // Menampilkan status laporan.
    // kelasStatus digunakan untuk menentukan tampilan
    // warna status berdasarkan class CSS.

    '<tr><th>Status</th><td><span class="lencana ' +
    kelasStatus +
    '">' +
    laporan.status +
    "</span></td></tr>" +
    "</table>";

  // =======================================================
  // BAGIAN 11. MEMERIKSA HASIL AKHIR
  // =======================================================

  // Menampilkan HTML yang berhasil dibuat ke Console.

  console.log("=== 7. HASIL AKHIR ===");

  console.log("HTML yang ditampilkan:", hasilCek.innerHTML);

  // Memberikan informasi bahwa seluruh proses selesai.

  console.log("Pencarian laporan selesai!");
});
