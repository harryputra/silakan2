/* =========================================================
   FILE: assets/js/lapor.js

   FUNGSI:
   Mengatur halaman Buat Laporan pada aplikasi SILAKAN.

   FITUR:
   1. Mengaktifkan dan menonaktifkan tombol Kirim.
   2. Memeriksa persetujuan pengguna.
   3. Memvalidasi nama pelapor.
   4. Memvalidasi alamat email.
   5. Memvalidasi kategori laporan.
   6. Memvalidasi lokasi laporan.
   7. Memvalidasi deskripsi laporan.
   8. Menampilkan pesan kesalahan pada setiap isian.
   9. Mencegah formulir dikirim jika validasi gagal.

   ========================================================= */

// =========================================================
// BAGIAN 1. MENGAMBIL ELEMEN HTML
// =========================================================

// document merupakan objek yang mewakili dokumen HTML.

// getElementById() digunakan untuk mencari elemen HTML
// berdasarkan atribut id.

// Mengambil elemen form dengan id="formLapor".
// Form ini berisi seluruh isian laporan.

const formLapor = document.getElementById("formLapor");

// Mengambil kotak persetujuan dengan id="setuju".
// Elemen ini biasanya berupa checkbox.

const kotakSetuju = document.getElementById("setuju");

// Mengambil tombol Kirim dengan id="tombolKirim".

const tombolKirim = document.getElementById("tombolKirim");

// Menampilkan hasil pencarian elemen HTML ke Console.

console.log("=== 1. MEMERIKSA ELEMEN HTML ===");

console.log("Form Lapor:", formLapor);

console.log("Kotak Persetujuan:", kotakSetuju);

console.log("Tombol Kirim:", tombolKirim);

// Memastikan ketiga elemen HTML tersedia.
// Jika salah satu tidak ditemukan, program dihentikan.

if (!formLapor || !kotakSetuju || !tombolKirim) {
  console.error("Elemen formulir laporan tidak lengkap!");

  throw new Error("Elemen HTML formulir tidak ditemukan.");
}

// =========================================================
// BAGIAN 2. MENGATUR TOMBOL KIRIM
// =========================================================

// addEventListener() digunakan untuk mendengarkan
// suatu kejadian (event) pada elemen HTML.

// 'change' adalah event yang dijalankan ketika
// nilai suatu input berubah.

// Pada checkbox, event change terjadi ketika
// pengguna mencentang atau menghilangkan centang.

// Artinya:
// Ketika kotak persetujuan berubah, jalankan fungsi
// yang ada di bawah ini.

kotakSetuju.addEventListener("change", function () {
  console.log("=== 2. KOTAK PERSETUJUAN BERUBAH ===");

  // checked digunakan untuk mengetahui apakah
  // checkbox sedang dicentang atau tidak.

  // Hasilnya berupa boolean:
  // true  = dicentang.
  // false = tidak dicentang.

  console.log("Apakah persetujuan dicentang?", kotakSetuju.checked);

  // disabled digunakan untuk mengaktifkan atau
  // menonaktifkan suatu elemen HTML.

  // Tanda ! berarti NOT atau kebalikan.

  // Jika checkbox dicentang:
  // kotakSetuju.checked = true
  // !true = false
  // tombolKirim.disabled = false
  // Artinya tombol aktif.

  // Jika checkbox tidak dicentang:
  // kotakSetuju.checked = false
  // !false = true
  // tombolKirim.disabled = true
  // Artinya tombol nonaktif.

  tombolKirim.disabled = !kotakSetuju.checked;

  // Menampilkan kondisi tombol ke Console.

  console.log("Status tombol Kirim nonaktif?", tombolKirim.disabled);

  if (tombolKirim.disabled) {
    console.log("Tombol Kirim masih NONAKTIF.");
  } else {
    console.log("Tombol Kirim sudah AKTIF.");
  }
});

// =========================================================
// BAGIAN 3. MEMBUAT FUNGSI VALIDASI ISIAN
// =========================================================

// function digunakan untuk membuat fungsi.

// tandaiIsian() adalah fungsi buatan programmer
// untuk memberikan tanda pada input yang salah
// dan menampilkan pesan kesalahan.

// Fungsi ini menerima tiga parameter:
//
// 1. idIsian  = ID input yang akan diperiksa.
// 2. idGalat  = ID elemen tempat pesan kesalahan.
// 3. pesan    = Teks pesan kesalahan.
//
// Contoh pemanggilan:
//
// tandaiIsian(
//   'nama',
//   'galatNama',
//   'Nama minimal 3 huruf.'
// );

function tandaiIsian(idIsian, idGalat, pesan) {
  console.log("=== 3. FUNGSI TANDAI ISIAN DIJALANKAN ===");

  console.log("ID Isian:", idIsian);

  console.log("ID Pesan Kesalahan:", idGalat);

  console.log("Pesan:", pesan);

  // Mengambil elemen input berdasarkan idIsian.

  // Contoh:
  // Jika idIsian = 'nama',
  // maka JavaScript mencari elemen id="nama".

  const isian = document.getElementById(idIsian);

  // Mengambil elemen pesan kesalahan berdasarkan idGalat.

  // textContent digunakan untuk mengubah teks
  // di dalam suatu elemen HTML.

  // Jika pesan berisi teks, teks tersebut ditampilkan.
  // Jika pesan kosong, pesan kesalahan dihapus.

  document.getElementById(idGalat).textContent = pesan;

  // Memeriksa apakah pesan kesalahan kosong.

  if (pesan === "") {
    // Jika pesan kosong, berarti isian dianggap benar.

    // classList.remove() digunakan untuk menghapus
    // class CSS dari suatu elemen.

    // Class 'salah' dihapus agar input tidak lagi
    // mendapatkan tampilan kesalahan.

    isian.classList.remove("salah");

    console.log("Isian valid. Class salah dihapus.");
  } else {
    // Jika pesan tidak kosong, berarti isian salah.

    // classList.add() digunakan untuk menambahkan
    // class CSS pada suatu elemen.

    // Class 'salah' ditambahkan agar input dapat
    // ditampilkan dengan tanda kesalahan.

    isian.classList.add("salah");

    console.log("Isian tidak valid. Class salah ditambahkan.");
  }

  // Menampilkan kondisi class CSS saat ini.

  console.log("Class input saat ini:", isian.className);
}

// =========================================================
// BAGIAN 4. MEMASANG EVENT SUBMIT PADA FORMULIR
// =========================================================

// addEventListener() digunakan untuk mendengarkan event.

// 'submit' adalah event ketika formulir dikirim.

// Ketika tombol Kirim ditekan dan formulir disubmit,
// fungsi di bawah akan dijalankan.

formLapor.addEventListener("submit", function (kejadian) {
  console.log("=== 4. FORMULIR DIKIRIM ===");

  // =======================================================
  // BAGIAN 5. MENGAMBIL NILAI SELURUH ISIAN
  // =======================================================

  // Mengambil nama pelapor.
  // trim() menghapus spasi di awal dan akhir teks.

  const nama = document.getElementById("nama").value.trim();

  // Mengambil alamat email.

  const email = document.getElementById("email").value.trim();

  // Mengambil kategori laporan.
  // Pada elemen select, value mengambil pilihan pengguna.

  const kategori = document.getElementById("kategori").value;

  // Mengambil lokasi laporan.

  const lokasi = document.getElementById("lokasi").value.trim();

  // Mengambil deskripsi laporan.

  const deskripsi = document.getElementById("deskripsi").value.trim();

  // Menampilkan semua nilai input ke Console.

  console.log("=== 5. NILAI INPUT PENGGUNA ===");

  console.log("Nama:", nama);

  console.log("Email:", email);

  console.log("Kategori:", kategori);

  console.log("Lokasi:", lokasi);

  console.log("Deskripsi:", deskripsi);

  // =======================================================
  // BAGIAN 6. MENENTUKAN STATUS VALIDASI AWAL
  // =======================================================

  // let digunakan untuk membuat variabel yang nilainya
  // dapat berubah selama program berjalan.

  // semuaBenar digunakan sebagai penanda apakah
  // seluruh isian sudah memenuhi aturan validasi.

  // Nilai awal true berarti kita menganggap seluruh
  // isian benar sebelum diperiksa satu per satu.

  let semuaBenar = true;

  console.log("Status validasi awal:", semuaBenar);

  // =======================================================
  // BAGIAN 7. VALIDASI NAMA PELAPOR
  // =======================================================

  // length digunakan untuk menghitung jumlah karakter
  // dalam suatu teks.

  // Jika nama kurang dari 3 karakter,
  // maka nama dianggap tidak valid.

  if (nama.length < 3) {
    console.warn("Nama tidak valid! Minimal 3 karakter.");

    // Memanggil fungsi tandaiIsian().
    // Parameter pertama: ID input nama.
    // Parameter kedua: ID pesan kesalahan.
    // Parameter ketiga: Pesan kesalahan.

    tandaiIsian("nama", "galatNama", "Nama minimal 3 huruf.");

    // Jika nama salah, semuaBenar diubah menjadi false.

    semuaBenar = false;
  } else {
    // Jika nama memenuhi syarat,
    // hapus pesan kesalahan yang mungkin sebelumnya muncul.

    tandaiIsian("nama", "galatNama", "");
  }

  // =======================================================
  // BAGIAN 8. VALIDASI EMAIL
  // =======================================================

  // Email harus memiliki format yang sesuai.

  // Regular Expression (Regex) adalah pola yang digunakan
  // untuk memeriksa apakah suatu teks memenuhi format tertentu.

  // Pola email berikut memiliki beberapa aturan:
  //
  // ^       = Awal teks.
  // [^\s@]+ = Minimal satu karakter yang bukan spasi/@.
  // @       = Harus memiliki simbol @.
  // [^\s@]+ = Minimal satu karakter setelah @.
  // \.      = Harus memiliki tanda titik.
  // [^\s@]+ = Minimal satu karakter setelah titik.
  // $       = Akhir teks.

  const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // test() merupakan fungsi Regex untuk memeriksa
  // apakah teks sesuai dengan pola yang ditentukan.

  // Hasilnya:
  // true  = Format email sesuai pola.
  // false = Format email tidak sesuai pola.

  const emailValid = polaEmail.test(email);

  console.log("=== 6. VALIDASI EMAIL ===");

  console.log("Email yang diperiksa:", email);

  console.log("Apakah email valid?", emailValid);

  if (!emailValid) {
    console.warn("Format email tidak benar.");

    tandaiIsian("email", "galatEmail", "Format email belum benar.");

    semuaBenar = false;
  } else {
    // Jika email valid, hapus pesan kesalahan.

    tandaiIsian("email", "galatEmail", "");
  }

  // =======================================================
  // BAGIAN 9. VALIDASI KATEGORI
  // =======================================================

  // Memeriksa apakah pengguna sudah memilih kategori.

  // Jika kategori === '', artinya belum ada kategori
  // yang dipilih.

  if (kategori === "") {
    console.warn("Kategori belum dipilih.");

    tandaiIsian("kategori", "galatKategori", "Pilih salah satu kategori.");

    semuaBenar = false;
  } else {
    // Jika kategori sudah dipilih,
    // hapus pesan kesalahan.

    tandaiIsian("kategori", "galatKategori", "");
  }

  // =======================================================
  // BAGIAN 10. VALIDASI LOKASI
  // =======================================================

  // Memeriksa apakah lokasi laporan sudah diisi.

  // Jika lokasi kosong, tampilkan pesan kesalahan.

  if (lokasi === "") {
    console.warn("Lokasi laporan belum diisi.");

    tandaiIsian("lokasi", "galatLokasi", "Lokasi wajib diisi.");

    semuaBenar = false;
  } else {
    // Jika lokasi sudah diisi, hapus pesan kesalahan.

    tandaiIsian("lokasi", "galatLokasi", "");
  }

  // =======================================================
  // BAGIAN 11. VALIDASI DESKRIPSI
  // =======================================================

  // length menghitung jumlah karakter dalam deskripsi.

  // Deskripsi minimal harus memiliki 10 karakter.

  // Jika kurang dari 10 karakter, dianggap tidak valid.

  if (deskripsi.length < 10) {
    console.warn("Deskripsi terlalu pendek!");

    tandaiIsian("deskripsi", "galatDeskripsi", "Uraian minimal 10 karakter.");

    semuaBenar = false;
  } else {
    // Jika deskripsi memenuhi syarat,
    // hapus pesan kesalahan.

    tandaiIsian("deskripsi", "galatDeskripsi", "");
  }

  // =======================================================
  // BAGIAN 12. MEMERIKSA HASIL SELURUH VALIDASI
  // =======================================================

  // Setelah seluruh isian diperiksa,
  // periksa nilai variabel semuaBenar.

  console.log("=== 7. HASIL AKHIR VALIDASI ===");

  console.log("Apakah seluruh isian benar?", semuaBenar);

  // Operator ! berarti NOT atau kebalikan.

  // Jika semuaBenar = false,
  // maka !semuaBenar = true.

  // Artinya masih ada isian yang salah.

  if (!semuaBenar) {
    console.warn("Formulir tidak dapat dikirim karena masih ada kesalahan.");

    // preventDefault() mencegah perilaku bawaan browser
    // ketika formulir dikirim.

    // Dalam hal ini, formulir tidak boleh dikirim
    // sebelum seluruh isian dinyatakan valid.

    kejadian.preventDefault();

    console.log("Pengiriman formulir dibatalkan.");

    return;
  }

  // Jika program sampai di bagian ini,
  // artinya seluruh validasi berhasil.

  console.log("Seluruh validasi berhasil!");

  console.log("Formulir siap dikirim.");

  // CATATAN:
  // Pada kode ini belum ada proses menyimpan laporan
  // ke database atau server.
  //
  // Jika form menggunakan action dan method,
  // browser akan melanjutkan pengiriman formulir
  // sesuai pengaturan HTML setelah event selesai.
});

// =========================================================
// BAGIAN 13. INFORMASI AKHIR
// =========================================================

// Pesan ini muncul ketika file lapor.js selesai dimuat
// dan seluruh event listener berhasil dipasang.

// Perlu diingat:
// Pesan ini bukan berarti formulir sudah dikirim.
// Ini hanya menandakan JavaScript berhasil diinisialisasi.

console.log("=== 8. LAPOR.JS BERHASIL DIMUAT ===");
