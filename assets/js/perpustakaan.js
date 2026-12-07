/* Halaman perpustakaan: cari judul + saring per kategori.
   Data diambil dari assets/js/data-buku.js (window.DATA_BUKU). */
(function(){
  "use strict";
  var data = window.DATA_BUKU || {};
  var semua = (Array.isArray(data.buku) ? data.buku : []).filter(function(b){ return b && b.judul; });

  var $ = function(s){ return document.querySelector(s); };
  var isian = $("#f-cari"), wadahKat = $("#kategori"), badan = $("#isi-buku"),
      tabel = $("#tabel-buku"), jumlah = $("#jumlah"), kosong = $("#kosong"),
      kataKosong = $("#kata-kosong"), ulang = $("#ulang"), contoh = $("#contoh"),
      formCari = $("#form-cari"), gagal = $("#gagal");
  if (!isian || !badan) return;

  /* data tidak ada / rusak / masih kosong: jangan tampilkan pencarian yang tak berguna */
  if (!semua.length){
    formCari.hidden = true; tabel.hidden = true; jumlah.hidden = true;
    if (gagal) gagal.hidden = false;
    return;
  }

  /* teks per bahasa halaman */
  var EN = document.documentElement.lang === "en";
  var T = EN ? {
    semua: "All", dari: " of ", contoh: " sample titles", buku: " books",
    takCocok: function(kata, kat){ return "No title matches “" + kata + "”" + (kat ? " in the " + kat + " category" : "") + "."; },
    katKosong: "There are no books in this category yet."
  } : {
    semua: "Semua", dari: " dari ", contoh: " judul contoh", buku: " buku",
    takCocok: function(kata, kat){ return "Tidak ada judul yang cocok dengan “" + kata + "”" + (kat ? " di kategori " + kat : "") + "."; },
    katKosong: "Belum ada buku di kategori ini."
  };
  /* nama kategori versi Inggris (opsional) dari data-buku.js; judul buku tidak diterjemahkan */
  var namaEn = (EN && data.kategoriEn) || {};

  if (contoh) contoh.hidden = !data.contoh;
  var satuan = data.contoh ? T.contoh : T.buku;

  /* huruf kecil, tanpa aksen, tanda baca jadi spasi: pencarian tidak pilih-pilih */
  function rata(t){
    t = String(t == null ? "" : t).toLowerCase();
    if (t.normalize) t = t.normalize("NFD").replace(/[̀-ͯ]/g, "");
    return t.replace(/[^a-z0-9]+/g, " ").trim();
  }

  /* kategori unik menurut urutan muncul; "fiksi", "Fiksi " dan "Fiksi" dianggap sama */
  var kategori = [], kunciAda = {};
  semua.forEach(function(b){
    b._kat = String(b.kategori == null ? "" : b.kategori).trim();
    b._kunci = rata(b._kat);
    b._teks = rata(b.judul) + " " + b._kunci;
    if (b._kunci && !kunciAda[b._kunci]){ kunciAda[b._kunci] = namaEn[b._kat] || b._kat; kategori.push(b._kunci); }
    /* di halaman Inggris, nama kategori versi Inggris juga bisa dicari */
    if (namaEn[b._kat]) b._teks += " " + rata(namaEn[b._kat]);
  });

  var aktif = "";   /* "" = semua kategori */
  var tombol = [];
  function buatTombol(teks, kunci){
    var t = document.createElement("button");
    t.type = "button"; t.className = "keping"; t.textContent = teks;
    t.dataset.kunci = kunci;
    t.addEventListener("click", function(){ aktif = kunci; tampil(); });
    wadahKat.appendChild(t); tombol.push(t);
  }
  buatTombol(T.semua, "");
  kategori.forEach(function(k){ buatTombol(kunciAda[k], k); });

  function sel(tag, kelas, teks){
    var e = document.createElement(tag);
    if (kelas) e.className = kelas;
    if (teks != null) e.textContent = teks;   /* textContent: judul tampil apa adanya, bukan sebagai HTML */
    return e;
  }

  function tampil(){
    var mentah = isian.value.trim();
    var kata = rata(mentah).split(" ").filter(Boolean);
    var hasil = semua.filter(function(b){
      if (aktif && b._kunci !== aktif) return false;
      return kata.every(function(k){ return b._teks.indexOf(k) >= 0; });
    });

    tombol.forEach(function(t){ t.setAttribute("aria-pressed", String(t.dataset.kunci === aktif)); });

    badan.textContent = "";
    hasil.forEach(function(b, i){
      var tr = sel("tr");
      tr.appendChild(sel("td", "buku__no", String(i + 1)));
      var judul = sel("td", "buku__judul");
      judul.appendChild(sel("span", "", b.judul));
      judul.appendChild(sel("small", "", kunciAda[b._kunci] || ""));
      tr.appendChild(judul);
      tr.appendChild(sel("td", "buku__kat", kunciAda[b._kunci] || ""));
      badan.appendChild(tr);
    });

    tabel.hidden = !hasil.length;
    kosong.hidden = !!hasil.length;
    if (!hasil.length){
      kataKosong.textContent = mentah ? T.takCocok(mentah, aktif ? kunciAda[aktif] : "") : T.katKosong;
    }
    jumlah.textContent = hasil.length === semua.length
      ? semua.length + satuan
      : hasil.length + T.dari + semua.length + satuan;
  }

  isian.addEventListener("input", tampil);
  formCari.addEventListener("submit", function(ev){ ev.preventDefault(); });
  if (ulang) ulang.addEventListener("click", function(){ isian.value = ""; aktif = ""; tampil(); isian.focus(); });
  tampil();
})();
