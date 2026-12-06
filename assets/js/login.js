/* =========================================================
   FILE: assets/js/login.js

   FUNGSI:
   Mengatur perilaku halaman Masuk Admin aplikasi SILAKAN.

   TAHAP PENGEMBANGAN: TAHAP 2

   FITUR:
   1. Mengambil data username dan password.
   2. Memeriksa apakah username sudah diisi.
   3. Memeriksa apakah password sudah diisi.
   4. Menampilkan pesan kesalahan jika isian kosong.
   5. Mengizinkan proses dilanjutkan jika kedua isian terisi.

   CATATAN:
   Login belum menggunakan database.
   Username dan password belum diverifikasi kebenarannya.
   ========================================================= */

// =========================================================
// BAGIAN 1. MENGAMBIL ELEMEN HTML
// =========================================================

// document merupakan objek yang mewakili dokumen HTML.

// getElementById() digunakan untuk mencari elemen HTML
// berdasarkan atribut id.

// Mengambil elemen form dengan id="formLogin".
// Form ini berisi input username dan password.

const formLogin = document.getElementById("formLogin");

// Mengambil elemen tempat menampilkan pesan kesalahan
// dengan id="pesanLogin".

const pesanLogin = document.getElementById("pesanLogin");

// Menampilkan elemen yang berhasil ditemukan ke Console.

console.log("=== 1. MEMERIKSA ELEMEN HTML ===");

console.log("Form Login:", formLogin);

console.log("Pesan Login:", pesanLogin);

// Memastikan elemen HTML tersedia.

// Jika formLogin atau pesanLogin tidak ditemukan,
// program dihentikan agar tidak terjadi error
// ketika elemen tersebut digunakan.

if (!formLogin || !pesanLogin) {
  console.error("Elemen formulir login tidak ditemukan!");

  throw new Error("Elemen HTML login tidak tersedia.");
}

// =========================================================
// BAGIAN 2. MEMASANG EVENT LISTENER
// =========================================================

// addEventListener() digunakan untuk mendengarkan
// suatu kejadian (event) pada elemen HTML.

// 'submit' adalah event yang terjadi ketika
// pengguna mengirim formulir.

// Dalam halaman login, event ini terjadi ketika
// pengguna menekan tombol Masuk.

formLogin.addEventListener("submit", function (kejadian) {
  console.log("=== 2. FORM LOGIN DIKIRIM ===");

  // =======================================================
  // BAGIAN 3. MENGAMBIL NILAI USERNAME
  // =======================================================

  // getElementById('username') mencari elemen input
  // yang memiliki id="username".

  // value mengambil nilai yang diketik pengguna.

  // trim() menghapus spasi di awal dan akhir teks.

  // Contoh:
  // Input: "  admin  "
  // Hasil: "admin"

  const username = document.getElementById("username").value.trim();

  // =======================================================
  // BAGIAN 4. MENGAMBIL NILAI PASSWORD
  // =======================================================

  // Mengambil nilai dari input dengan id="password".

  // value digunakan untuk membaca password yang diketik.

  // Pada password tidak digunakan trim() agar karakter
  // spasi yang mungkin menjadi bagian password tidak
  // dihilangkan secara otomatis.

  const password = document.getElementById("password").value;

  // Menampilkan informasi hasil pengambilan input.

  console.log("=== 3. NILAI INPUT LOGIN ===");

  console.log("Username:", username);

  // Jangan menampilkan password asli ke Console.
  // Cukup tampilkan apakah password sudah diisi.

  console.log("Apakah password sudah diisi?", password !== "");

  // Menampilkan jumlah karakter password.
  // Tidak menampilkan isi password demi keamanan.

  console.log("Jumlah karakter password:", password.length);

  // =======================================================
  // BAGIAN 5. MEMERIKSA ISIAN USERNAME DAN PASSWORD
  // =======================================================

  // if digunakan untuk memeriksa suatu kondisi.

  // Operator || berarti OR atau ATAU.

  // Artinya:
  // Jika username kosong ATAU password kosong,
  // maka jalankan perintah di dalam if.

  // username === '' berarti username kosong.

  // password === '' berarti password kosong.

  if (username === "" || password === "") {
    console.warn("Validasi login gagal!");

    // =====================================================
    // BAGIAN 6. MENCEGAH FORMULIR DIKIRIM
    // =====================================================

    // preventDefault() digunakan untuk mencegah
    // perilaku bawaan browser ketika formulir dikirim.

    // Tujuannya agar halaman tidak langsung berpindah
    // ketika username atau password masih kosong.

    kejadian.preventDefault();

    console.log("Pengiriman formulir dibatalkan.");

    // =====================================================
    // BAGIAN 7. MENAMPILKAN PESAN KESALAHAN
    // =====================================================

    // textContent digunakan untuk mengubah teks
    // di dalam elemen HTML.

    // Pesan ini akan ditampilkan kepada pengguna.

    pesanLogin.textContent = "Username dan password wajib diisi.";

    // hidden adalah properti HTML untuk menyembunyikan
    // atau menampilkan suatu elemen.

    // hidden = false berarti elemen ditampilkan.

    pesanLogin.hidden = false;

    console.log("Pesan kesalahan berhasil ditampilkan.");

    // return digunakan untuk menghentikan fungsi
    // agar proses tidak dilanjutkan.

    return;
  }

  // =======================================================
  // BAGIAN 8. JIKA USERNAME DAN PASSWORD SUDAH DIISI
  // =======================================================

  // Jika program sampai di bagian ini,
  // berarti username dan password tidak kosong.

  console.log("=== 4. VALIDASI INPUT BERHASIL ===");

  console.log("Username sudah diisi.");

  console.log("Password sudah diisi.");

  // Jika sebelumnya ada pesan kesalahan,
  // sembunyikan kembali pesan tersebut.

  pesanLogin.hidden = true;

  // =======================================================
  // BAGIAN 9. PROSES LOGIN TAHAP 2
  // =======================================================

  // Pada Tahap 2 belum ada pemeriksaan username
  // dan password terhadap database.

  // Artinya, program hanya memastikan kedua input
  // sudah diisi, bukan memastikan akun benar.

  // Jika form HTML memiliki action dan method,
  // browser akan melanjutkan pengiriman formulir
  // sesuai pengaturan HTML setelah event selesai.

  console.log("Formulir siap dilanjutkan.");

  console.log("CATATAN: Username dan password belum diverifikasi.");
});

// =========================================================
// BAGIAN 10. INFORMASI AKHIR
// =========================================================

// Pesan ini muncul ketika file login.js selesai dimuat
// dan event listener berhasil dipasang.

// Pesan ini tidak berarti pengguna sudah berhasil login.

console.log("=== 5. LOGIN.JS BERHASIL DIMUAT ===");
