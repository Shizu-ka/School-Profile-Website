/* Daftar buku perpustakaan SDN 2 Ampeldento.
   Cara mengisi:
   1. Ganti isi "buku" di bawah dengan buku yang benar-benar ada di perpustakaan.
      Tiap baris: { judul: "...", kategori: "..." }
      Kategori boleh apa saja; tombol kategori di halaman dibuat otomatis.
   2. Setelah datanya asli, ubah "contoh: true" menjadi "contoh: false"
      supaya pemberitahuan "data contoh" di halaman hilang.
   3. Hapus baris <meta name="robots" content="noindex"> di list_buku.html
      supaya halaman boleh muncul di mesin pencari.
   4. Aktifkan tautan Perpustakaan di bagian bawah index.html. */
window.DATA_BUKU = {
  contoh: true,
  /* Nama kategori untuk halaman berbahasa Inggris (en/list_buku.html). Kategori yang
     tidak ada di sini tampil apa adanya. Judul buku tidak diterjemahkan. */
  kategoriEn: {
    "Matematika": "Mathematics",
    "Geografi": "Geography",
    "Bahasa Indonesia": "Indonesian",
    "Bahasa Inggris": "English",
    "Fiksi": "Fiction"
  },
  buku: [
    { judul: "Matematika Kelas 1", kategori: "Matematika" },
    { judul: "Matematika Kelas 2", kategori: "Matematika" },
    { judul: "Matematika Kelas 3", kategori: "Matematika" },
    { judul: "Berhitung Cepat", kategori: "Matematika" },
    { judul: "Mengenal Bangun Datar", kategori: "Matematika" },

    { judul: "Atlas Indonesia", kategori: "Geografi" },
    { judul: "Atlas Dunia", kategori: "Geografi" },
    { judul: "Mengenal Provinsi di Indonesia", kategori: "Geografi" },
    { judul: "Gunung dan Sungai", kategori: "Geografi" },
    { judul: "Mengenal Peta", kategori: "Geografi" },

    { judul: "Bahasa Indonesia Kelas 1", kategori: "Bahasa Indonesia" },
    { judul: "Bahasa Indonesia Kelas 2", kategori: "Bahasa Indonesia" },
    { judul: "Belajar Membaca Lancar", kategori: "Bahasa Indonesia" },
    { judul: "Menulis Tegak Bersambung", kategori: "Bahasa Indonesia" },
    { judul: "Kamus Bahasa Indonesia", kategori: "Bahasa Indonesia" },

    { judul: "Bahasa Inggris Dasar 1", kategori: "Bahasa Inggris" },
    { judul: "Bahasa Inggris Dasar 2", kategori: "Bahasa Inggris" },
    { judul: "Kamus Bergambar Inggris-Indonesia", kategori: "Bahasa Inggris" },
    { judul: "Belajar Percakapan Sehari-hari", kategori: "Bahasa Inggris" },
    { judul: "Mengenal Kosakata Bahasa Inggris", kategori: "Bahasa Inggris" },

    { judul: "Kumpulan Dongeng", kategori: "Fiksi" },
    { judul: "Kumpulan Cerita Rakyat", kategori: "Fiksi" },
    { judul: "Fabel Si Kancil", kategori: "Fiksi" },
    { judul: "Kumpulan Cerita Pendek Anak", kategori: "Fiksi" },
    { judul: "Kumpulan Legenda", kategori: "Fiksi" }
  ]
};
