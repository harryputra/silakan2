
/* =========================================================
   FILE: assets/js/dasbor.js

   FUNGSI:
   Mengatur halaman Dasbor Admin aplikasi SILAKAN.

   FITUR:
   1. Menghitung jumlah laporan berdasarkan status.
   2. Menampilkan data laporan ke dalam tabel.
   3. Menyaring laporan berdasarkan status.
   4. Mencari laporan berdasarkan nama dan lokasi.
   5. Membuat pilihan status pada setiap baris tabel.

   SUMBER DATA:
   Array dataLaporan dari file data-dummy.js.
   ========================================================= */


// =========================================================
// BAGIAN 1. MENGAMBIL ELEMEN HTML
// =========================================================

// document merupakan objek yang mewakili dokumen HTML.

// getElementById() digunakan untuk mengambil elemen HTML
// berdasarkan atribut id.

// Mengambil elemen tbody dengan id="isiTabel".
// Elemen ini menjadi tempat untuk menampilkan baris laporan.

const isiTabel = document.getElementById('isiTabel');


// Mengambil elemen select dengan id="saringStatus".
// Digunakan untuk memilih status laporan yang ingin ditampilkan.

const saringStatus = document.getElementById('saringStatus');


// Mengambil elemen input dengan id="cariTeks".
// Digunakan untuk mencari laporan berdasarkan nama atau lokasi.

const cariTeks = document.getElementById('cariTeks');


// Menampilkan elemen yang berhasil ditemukan ke Console.

console.log("=== 1. MEMERIKSA ELEMEN HTML ===");

console.log("Isi Tabel:", isiTabel);

console.log("Saring Status:", saringStatus);

console.log("Cari Teks:", cariTeks);


// Memastikan seluruh elemen HTML tersedia.
// Jika salah satu tidak ditemukan, program dihentikan.

if (!isiTabel || !saringStatus || !cariTeks) {

  console.error("Elemen HTML dasbor tidak lengkap!");

  throw new Error("Elemen HTML dasbor tidak ditemukan.");

}


// Memastikan dataLaporan tersedia dari data-dummy.js.

if (typeof dataLaporan === 'undefined') {

  console.error("Variabel dataLaporan tidak ditemukan!");

  throw new Error("Data laporan belum tersedia.");

}


// Menampilkan data yang akan diproses.

console.log("=== 2. DATA LAPORAN TERSEDIA ===");

console.log("Isi data laporan:", dataLaporan);

console.log("Jumlah seluruh laporan:", dataLaporan.length);


// =========================================================
// BAGIAN 2. MENGHITUNG JUMLAH LAPORAN PER STATUS
// =========================================================

// function digunakan untuk membuat fungsi.

// Fungsi hitungRingkasan() bertugas menghitung jumlah
// laporan berdasarkan statusnya.

// Fungsi ini akan dipanggil ketika halaman dasbor dibuka.

function hitungRingkasan() {


  console.log("=== 3. MULAI MENGHITUNG RINGKASAN ===");


  // Membuat objek bernama jumlah.

  // Objek digunakan untuk menyimpan beberapa data
  // dalam bentuk pasangan key dan value.

  // Dalam kasus ini:
  // Baru      = 0
  // Diproses  = 0
  // Selesai   = 0

  // Angka 0 merupakan nilai awal penghitung.

  const jumlah = {
    Baru: 0,
    Diproses: 0,
    Selesai: 0
  };


  console.log("Nilai awal penghitung:", jumlah);


  // for...of digunakan untuk melakukan perulangan
  // terhadap setiap elemen dalam array.

  // dataLaporan berisi seluruh laporan.
  // laporan merupakan satu objek yang sedang diperiksa.

  // Artinya:
  // Ambil satu laporan, periksa statusnya,
  // kemudian lanjutkan ke laporan berikutnya.

  for (const laporan of dataLaporan) {


    console.log("Sedang menghitung laporan:", laporan.kode);


    // laporan.status mengambil status dari objek laporan.

    // Contoh:
    // laporan.status = "Baru"

    // jumlah[laporan.status] berarti mengambil nilai
    // penghitung berdasarkan nama status.

    // Jika statusnya Baru:
    // jumlah.Baru = jumlah.Baru + 1

    // Jika statusnya Diproses:
    // jumlah.Diproses = jumlah.Diproses + 1

    // Jika statusnya Selesai:
    // jumlah.Selesai = jumlah.Selesai + 1

    jumlah[laporan.status] = jumlah[laporan.status] + 1;


    // Menampilkan perkembangan penghitungan.

    console.log("Status laporan:", laporan.status);

    console.log("Hasil sementara:", jumlah);

  }


  // Setelah seluruh laporan selesai dihitung,
  // tampilkan hasil akhirnya.

  console.log("=== 4. HASIL PENGHITUNGAN ===");

  console.log("Jumlah Baru:", jumlah.Baru);

  console.log("Jumlah Diproses:", jumlah.Diproses);

  console.log("Jumlah Selesai:", jumlah.Selesai);


  // Mengambil elemen HTML berdasarkan ID.

  // textContent digunakan untuk mengubah teks
  // yang ada di dalam elemen HTML.

  // Menampilkan jumlah laporan Baru.

  document.getElementById('jumlahBaru').textContent = jumlah.Baru;


  // Menampilkan jumlah laporan Diproses.

  document.getElementById('jumlahDiproses').textContent = jumlah.Diproses;


  // Menampilkan jumlah laporan Selesai.

  document.getElementById('jumlahSelesai').textContent = jumlah.Selesai;


  console.log("Ringkasan berhasil ditampilkan ke HTML.");

}


// =========================================================
// BAGIAN 3. MEMBUAT PILIHAN STATUS
// =========================================================

// Fungsi buatPilihanStatus() digunakan untuk membuat
// pilihan status berupa elemen HTML <option>.

// Parameter statusSekarang menerima status laporan
// yang sedang diproses.

// Contoh:
// buatPilihanStatus("Diproses")

// Hasilnya akan membuat tiga pilihan:
// Baru
// Diproses (terpilih)
// Selesai

function buatPilihanStatus(statusSekarang) {


  console.log("=== 5. MEMBUAT PILIHAN STATUS ===");

  console.log("Status yang sedang berlaku:", statusSekarang);


  // Membuat array yang berisi daftar status laporan.

  // Array adalah tempat menyimpan beberapa nilai
  // dalam satu variabel.

  const daftarStatus = [
    'Baru',
    'Diproses',
    'Selesai'
  ];


  // Variabel pilihan digunakan untuk menampung
  // hasil HTML yang akan dibuat.

  // Nilai awalnya string kosong.

  let pilihan = '';


  // Melakukan perulangan terhadap setiap status
  // yang ada dalam array daftarStatus.

  for (const status of daftarStatus) {


    console.log("Memeriksa pilihan status:", status);


    // Operator ternary merupakan bentuk singkat dari if...else.

    // Kondisi:
    // Apakah status sama dengan statusSekarang?

    // Jika benar:
    // terpilih berisi teks ' selected'.

    // Jika salah:
    // terpilih berisi string kosong.

    // Atribut selected membuat pilihan tersebut
    // menjadi pilihan aktif pada elemen select.

    const terpilih = status === statusSekarang ? ' selected' : '';


    console.log("Apakah status dipilih?", status === statusSekarang);


    // Operator += digunakan untuk menambahkan teks
    // ke variabel pilihan tanpa menghapus isi sebelumnya.

    // Contoh hasil:
    // <option>Baru</option>
    // <option selected>Diproses</option>
    // <option>Selesai</option>

    pilihan += '<option' + terpilih + '>' + status + '</option>';

  }


  // Mengembalikan hasil HTML kepada bagian program
  // yang memanggil fungsi ini.

  // return tidak hanya menghentikan fungsi,
  // tetapi juga mengirimkan nilai hasilnya.

  console.log("HTML pilihan status:", pilihan);

  return pilihan;

}


// =========================================================
// BAGIAN 4. MENAMPILKAN DAN MENYARING DATA TABEL
// =========================================================

// Fungsi tampilkanTabel() bertugas:
// 1. Mengambil pilihan status.
// 2. Mengambil kata kunci pencarian.
// 3. Menyaring data laporan.
// 4. Membuat baris tabel.
// 5. Menampilkan hasil ke HTML.

function tampilkanTabel() {


  console.log("=== 6. FUNGSI TAMPILKAN TABEL DIJALANKAN ===");


  // Mengambil nilai status yang dipilih pengguna.

  // value digunakan untuk mengambil nilai dari
  // elemen input atau select.

  const status = saringStatus.value;


  // Mengambil kata kunci dari input pencarian.

  // trim() menghapus spasi di awal dan akhir.

  // toLowerCase() mengubah huruf menjadi kecil
  // agar pencarian tidak membedakan huruf besar
  // dan huruf kecil.

  const kataKunci = cariTeks.value.trim().toLowerCase();


  console.log("Status yang dipilih:", status);

  console.log("Kata kunci pencarian:", kataKunci);


  // =======================================================
  // BAGIAN 5. MENYARING DATA MENGGUNAKAN FILTER()
  // =======================================================

  // filter() merupakan fungsi bawaan JavaScript
  // untuk menyaring elemen dalam sebuah array.

  // filter() menghasilkan array baru yang berisi
  // data yang memenuhi kondisi.

  const hasil = dataLaporan.filter(function (laporan) {


    console.log("Sedang memeriksa laporan:", laporan.kode);


    // Memeriksa kesesuaian status.

    // Jika status === '', artinya pengguna memilih
    // pilihan Semua Status.

    // Jika demikian, seluruh status diperbolehkan.

    // Jika tidak kosong, status laporan harus sama
    // dengan status yang dipilih pengguna.

    const cocokStatus =
      status === '' || laporan.status === status;


    // Memeriksa kesesuaian kata kunci.

    // includes() digunakan untuk memeriksa apakah
    // suatu teks mengandung kata atau karakter tertentu.

    // Contoh:
    // "Jalan Garuda".toLowerCase().includes("garuda")
    // hasilnya true.

    // Pencarian dilakukan pada dua bagian:
    // 1. Nama pelapor.
    // 2. Lokasi laporan.

    const cocokTeks =
      laporan.nama.toLowerCase().includes(kataKunci) ||
      laporan.lokasi.toLowerCase().includes(kataKunci);


    // Operator && berarti AND atau DAN.
    // Kedua kondisi harus benar agar laporan ditampilkan.

    // Artinya:
    // Status harus cocok DAN kata kunci harus cocok.

    console.log("Cocok status?", cocokStatus);

    console.log("Cocok teks?", cocokTeks);

    console.log("Lolos penyaringan?", cocokStatus && cocokTeks);


    // Mengembalikan hasil pemeriksaan kepada filter().
    // Jika true, laporan masuk ke array hasil.
    // Jika false, laporan tidak dimasukkan.

    return cocokStatus && cocokTeks;

  });


  // Menampilkan hasil penyaringan.

  console.log("=== 7. HASIL PENYARINGAN ===");

  console.log("Data hasil filter:", hasil);

  console.log("Jumlah data yang cocok:", hasil.length);


  // =======================================================
  // BAGIAN 6. MEMERIKSA APAKAH HASIL FILTER KOSONG
  // =======================================================

  // length digunakan untuk mengetahui jumlah elemen
  // dalam sebuah array.

  // Jika hasil.length === 0, artinya tidak ada
  // laporan yang sesuai dengan kriteria pencarian.

  if (hasil.length === 0) {


    console.warn("Tidak ada laporan yang cocok.");


    // Menampilkan pesan di dalam tabel.

    // colspan="7" berarti satu sel tabel akan
    // menempati ruang tujuh kolom.

    isiTabel.innerHTML =
      '<tr><td colspan="7">Tidak ada laporan yang cocok.</td></tr>';


    // Menghentikan fungsi karena tidak ada data
    // yang perlu ditampilkan.

    return;

  }


  // =======================================================
  // BAGIAN 7. MEMBUAT BARIS TABEL
  // =======================================================

  // Variabel baris digunakan untuk menampung
  // seluruh kode HTML tabel yang akan dibuat.

  // Nilai awal berupa string kosong.

  let baris = '';


  // forEach() digunakan untuk menjalankan fungsi
  // pada setiap elemen array.

  // laporan = objek laporan yang sedang diproses.
  // indeks = nomor urut data dalam array hasil.

  hasil.forEach(function (laporan, indeks) {


    console.log("Membuat baris tabel:", laporan.kode);


    // Membuat nama class CSS berdasarkan status.

    // toLowerCase() mengubah huruf menjadi kecil.

    // Contoh:
    // "Diproses" menjadi "diproses".

    // Hasil:
    // "status-diproses"

    const kelasStatus = 'status-' + laporan.status.toLowerCase();


    console.log("Kelas status:", kelasStatus);


    // =====================================================
    // BAGIAN 8. MENYUSUN HTML SETIAP BARIS
    // =====================================================

    // += berarti menambahkan teks ke variabel baris.

    // Setiap laporan dibuat menjadi satu baris tabel <tr>.

    // <td> merupakan kolom tabel.

    baris +=

      '<tr>' +


      // Kolom 1: Nomor urut laporan.

      // indeks dimulai dari 0.
      // Karena nomor urut dimulai dari 1,
      // maka digunakan indeks + 1.

      '<td>' + (indeks + 1) + '</td>' +


      // Kolom 2: Kode laporan.

      '<td class="kode-sel">' +
      laporan.kode +
      '</td>' +


      // Kolom 3: Nama pelapor.

      '<td>' +
      laporan.nama +
      '</td>' +


      // Kolom 4: Kategori laporan.

      '<td>' +
      laporan.kategori +
      '</td>' +


      // Kolom 5: Lokasi laporan.

      '<td>' +
      laporan.lokasi +
      '</td>' +


      // Kolom 6: Status laporan.

      // kelasStatus digunakan untuk memberikan
      // tampilan CSS sesuai status laporan.

      '<td><span class="lencana ' +
      kelasStatus +
      '">' +
      laporan.status +
      '</span></td>' +


      // Kolom 7: Area tindakan admin.

      '<td class="aksi">' +


      // Membuat dropdown pilihan status.

      // Fungsi buatPilihanStatus() dipanggil untuk
      // membuat tiga pilihan status.

      // laporan.status dikirim sebagai parameter
      // agar status yang sedang berlaku terpilih.

      '<select aria-label="Ubah status">' +
      buatPilihanStatus(laporan.status) +
      '</select>' +


      // Tombol Simpan.
      // Pada kode ini tombol hanya dibuat sebagai tampilan.
      // Belum ada event listener untuk menyimpan perubahan.

      '<button class="tombol tombol-kecil">' +
      'Simpan' +
      '</button>' +


      // Tombol Hapus.
      // Pada kode ini tombol juga belum memiliki
      // fungsi penghapusan data.

      '<button class="tombol tombol-bahaya tombol-kecil">' +
      'Hapus' +
      '</button>' +


      '</td>' +

      '</tr>';

  });


  // =======================================================
  // BAGIAN 9. MENAMPILKAN TABEL KE HTML
  // =======================================================

  // Setelah seluruh baris tabel selesai dibuat,
  // masukkan HTML tersebut ke elemen isiTabel.

  // innerHTML digunakan untuk mengubah isi elemen HTML.

  // Browser akan menampilkan seluruh baris laporan.

  isiTabel.innerHTML = baris;


  console.log("=== 8. TABEL BERHASIL DITAMPILKAN ===");

  console.log("HTML tabel:", isiTabel.innerHTML);

  console.log("Jumlah baris ditampilkan:", hasil.length);

}


// =========================================================
// BAGIAN 10. MENJALANKAN FUNGSI SAAT HALAMAN DIBUKA
// =========================================================

// Fungsi tidak otomatis berjalan hanya karena dibuat.

// Fungsi harus dipanggil agar instruksi di dalamnya
// benar-benar dijalankan.

// hitungRingkasan() menjalankan proses penghitungan
// jumlah laporan berdasarkan status.

console.log("=== 9. MEMULAI DASBOR ADMIN ===");

hitungRingkasan();


// tampilkanTabel() menjalankan proses menampilkan
// seluruh laporan ke dalam tabel sesuai filter awal.

tampilkanTabel();


// =========================================================
// BAGIAN 11. MEMASANG EVENT LISTENER PADA FILTER
// =========================================================

// change merupakan event yang dijalankan ketika
// nilai elemen select berubah.

// Artinya:
// Jika admin memilih status lain, fungsi tampilkanTabel()
// akan dipanggil kembali.

saringStatus.addEventListener('change', function () {

  console.log("=== 10. FILTER STATUS BERUBAH ===");

  console.log("Status baru:", saringStatus.value);

  tampilkanTabel();

});


// input merupakan event yang dijalankan setiap kali
// pengguna mengetik atau mengubah isi input pencarian.

// Artinya:
// Setiap kali admin mengetik nama atau lokasi,
// tabel akan diperbarui secara otomatis.

cariTeks.addEventListener('input', function () {

  console.log("=== 11. INPUT PENCARIAN BERUBAH ===");

  console.log("Kata kunci:", cariTeks.value);

  tampilkanTabel();

});


// =========================================================
// BAGIAN 12. INFORMASI AKHIR
// =========================================================

// Pesan ini muncul setelah seluruh fungsi awal dijalankan
// dan event listener berhasil dipasang.

console.log("=== DASBOR ADMIN BERHASIL DIINISIALISASI ===");
