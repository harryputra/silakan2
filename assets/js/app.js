
/* =========================================================
   FILE: assets/js/app.js

   FUNGSI:
   Mengatur perilaku menu navigasi pada seluruh halaman
   aplikasi SILAKAN.

   FITUR:
   1. Mengambil tombol menu dan daftar menu dari HTML.
   2. Memeriksa apakah elemen HTML tersedia.
   3. Membuka menu ketika tombol diklik.
   4. Menutup menu ketika tombol diklik kembali.
   5. Menampilkan informasi proses melalui Console browser.

   FILE INI DIGUNAKAN PADA:
   Seluruh halaman aplikasi SILAKAN.
   ========================================================= */


// =========================================================
// BAGIAN 1. MENGAMBIL ELEMEN HTML
// =========================================================

// const digunakan untuk membuat variabel yang tidak dapat
// diberi nilai baru setelah dideklarasikan.

// document adalah objek yang mewakili seluruh dokumen HTML.

// getElementById() adalah fungsi untuk mencari elemen HTML
// berdasarkan atribut id.

// Mengambil elemen tombol menu dari HTML yang memiliki
// id="tombolMenu".

const tombolMenu = document.getElementById('tombolMenu');


// Mengambil elemen daftar menu dari HTML yang memiliki
// id="menu".

const menu = document.getElementById('menu');


// Menampilkan informasi ke Console browser.
// console.log() digunakan untuk memeriksa nilai variabel
// dan memastikan program berjalan.

console.log("=== 1. MENGAMBIL ELEMEN HTML ===");

console.log("Tombol Menu:", tombolMenu);

console.log("Daftar Menu:", menu);


// =========================================================
// BAGIAN 2. MEMERIKSA KEBERADAAN ELEMEN HTML
// =========================================================

// if digunakan untuk memeriksa suatu kondisi.

// Operator && berarti AND atau DAN.
// Kedua kondisi harus benar agar program di dalam if
// dijalankan.

// tombolMenu = elemen tombol menu.
// menu = elemen daftar menu.

// Artinya:
// Jika tombolMenu tersedia DAN menu tersedia,
// maka jalankan program di dalam if.

// Mengapa perlu pemeriksaan?
// Karena app.js digunakan oleh semua halaman.
// Ada kemungkinan suatu halaman tidak memiliki elemen
// dengan id tombolMenu atau menu.

if (tombolMenu && menu) {


  console.log("=== 2. ELEMEN HTML BERHASIL DITEMUKAN ===");


  // =======================================================
  // BAGIAN 3. MEMASANG EVENT LISTENER
  // =======================================================

  // addEventListener() digunakan untuk mendengarkan
  // suatu kejadian (event) pada elemen HTML.

  // 'click' adalah jenis event yang terjadi ketika
  // pengguna mengeklik suatu elemen.

  // Artinya:
  // JavaScript menunggu pengguna mengeklik tombol menu.
  // Jika tombol diklik, fungsi di bawah akan dijalankan.

  tombolMenu.addEventListener('click', function () {


    console.log("=== 3. TOMBOL MENU DIKLIK ===");


    // =====================================================
    // BAGIAN 4. MEMBUKA ATAU MENUTUP MENU
    // =====================================================

    // classList digunakan untuk mengelola class CSS
    // yang dimiliki oleh suatu elemen HTML.

    // toggle() memiliki dua perilaku:
    //
    // 1. Jika class 'terbuka' belum ada, maka class tersebut
    //    akan ditambahkan.
    //
    // 2. Jika class 'terbuka' sudah ada, maka class tersebut
    //    akan dihapus.
    //
    // Jadi, klik pertama membuka menu.
    // Klik kedua menutup menu.
    //
    // CSS akan mengatur tampilan menu berdasarkan
    // keberadaan class 'terbuka'.

    menu.classList.toggle('terbuka');


    console.log("Class CSS berhasil diubah.");


    // =====================================================
    // BAGIAN 5. MEMERIKSA KONDISI MENU
    // =====================================================

    // classList.contains() digunakan untuk memeriksa
    // apakah elemen memiliki class tertentu.

    // Dalam kasus ini, kita memeriksa apakah menu memiliki
    // class 'terbuka'.

    // Hasil pemeriksaan berupa boolean:
    // true  = class 'terbuka' tersedia.
    // false = class 'terbuka' tidak tersedia.

    const menuTerbuka = menu.classList.contains('terbuka');


    // Menampilkan kondisi menu ke Console.

    console.log("=== 4. KONDISI MENU ===");

    console.log("Apakah menu terbuka?", menuTerbuka);


    // className digunakan untuk melihat seluruh nama
    // class CSS yang dimiliki elemen menu.

    // Contoh hasil:
    // "menu terbuka" jika menu sedang terbuka.
    // "menu" jika menu sedang tertutup.

    console.log("Class menu saat ini:", menu.className);


    // =====================================================
    // BAGIAN 6. MEMBERIKAN INFORMASI HASIL PROSES
    // =====================================================

    // Jika menuTerbuka bernilai true, tampilkan pesan
    // bahwa menu berhasil dibuka.

    // Jika menuTerbuka bernilai false, tampilkan pesan
    // bahwa menu berhasil ditutup.

    if (menuTerbuka) {

      console.log("Menu berhasil DIBUKA.");

    } else {

      console.log("Menu berhasil DITUTUP.");

    }


    console.log("Proses klik menu selesai.");

  });


} else {


  // =======================================================
  // BAGIAN 7. MENANGANI JIKA ELEMEN TIDAK DITEMUKAN
  // =======================================================

  // Bagian else dijalankan jika tombolMenu atau menu
  // tidak ditemukan di halaman HTML.

  // console.warn() digunakan untuk menampilkan peringatan
  // di Console browser.

  console.warn("Tombol menu atau daftar menu tidak ditemukan!");

  console.warn("Event listener tidak dipasang.");

}


// =========================================================
// BAGIAN 8. INFORMASI AKHIR
// =========================================================

// console.log() di luar event listener akan dijalankan
// ketika file app.js pertama kali dimuat.

// Perlu dipahami:
// Pesan ini tidak menandakan tombol sudah diklik.
// Pesan ini hanya menandakan proses pemuatan file
// dan pemasangan event listener sudah selesai.

console.log("=== 5. APP.JS BERHASIL DIMUAT ===");
