/* SDN 2 Ampeldento v2 — perilaku halaman (tanpa pustaka luar).
   Dipakai di index.html dan list_buku.html; setiap bagian memeriksa dulu
   apakah elemennya ada di halaman. */
(function(){
  "use strict";

  /* Nomor WhatsApp sekolah (format internasional tanpa +). Bila nomornya berubah,
     ganti di sini, di semua tautan wa.me pada index.html dan list_buku.html,
     pada nomor yang tertulis di bagian Kontak, dan di "telephone" (JSON-LD) di <head> index.html. */
  var NOMOR = "62812345678";
  var YOUTUBE_ID = "FWsYg1eezUc";
  var PETA = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63229.38128570529!2d112.53215674612078!3d-7.912159999999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7881edf4da3b03%3A0x29e70f6b6631dac5!2sSDN%202!5e0!3m2!1sid!2sid!4v1689327574077!5m2!1sid!2sid";

  /* Teks yang dibuat lewat skrip, per bahasa halaman (<html lang="id"> atau <html lang="en">). */
  var EN = document.documentElement.lang === "en";
  var T = EN ? {
    salam: function(nama){ return "Hello, my name is " + nama + "."; },
    cuplikan: "Clip of a morning at SDN 2 Ampeldento, 20 seconds, no sound",
    video: "SDN 2 Ampeldento profile video",
    peta: "Map showing the location of SDN 2 Ampeldento"
  } : {
    salam: function(nama){ return "Perkenalkan, saya " + nama + "."; },
    cuplikan: "Cuplikan suasana pagi di SDN 2 Ampeldento, 20 detik, tanpa suara",
    video: "Profil SDN 2 Ampeldento",
    peta: "Peta lokasi SDN 2 Ampeldento"
  };
  if (EN) PETA = PETA.replace("!1sid!2sid!4v", "!1sen!2sid!4v");   /* label peta berbahasa Inggris */

  var $ = function(s, r){ return (r || document).querySelector(s); };
  var $$ = function(s, r){ return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* --- pilihan bahasa: simpan pilihan, pertahankan #bagian yang sedang dibuka --- */
  $$(".bahasa a").forEach(function(a){
    a.addEventListener("click", function(ev){
      if (a.getAttribute("aria-current") === "true"){ ev.preventDefault(); return; }
      try { localStorage.setItem("bahasa", a.dataset.bahasa); } catch (e) { /* penyimpanan diblokir: ?bahasa=id di tautan tetap berlaku */ }
      if (location.hash){ ev.preventDefault(); location.href = a.href.split("#")[0] + location.hash; }
    });
  });

  /* --- menu: tandai bagian yang sedang dibaca (hanya tautan #bagian) --- */
  var tautan = $$(".menu a").filter(function(a){ return a.getAttribute("href").charAt(0) === "#"; });
  var bagian = tautan.map(function(a){ return $(a.getAttribute("href")); }).filter(Boolean);
  function tandai(id){
    tautan.forEach(function(a){
      if (a.getAttribute("href") === "#" + id) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  }
  if (tautan.length){
    if ("IntersectionObserver" in window){
      var pengamat = new IntersectionObserver(function(entri){
        entri.forEach(function(e){ if (e.isIntersecting) tandai(e.target.id); });
      }, { rootMargin: "-35% 0px -60% 0px" });
      bagian.forEach(function(b){ pengamat.observe(b); });
    }
    var awal = (location.hash || "#beranda").slice(1);
    /* #lokasi ada di dalam bagian kontak */
    tandai(awal === "lokasi" ? "kontak" : awal);
  }

  /* --- batang aksi HP: sembunyi saat tombol utama atau bagian kontak terlihat --- */
  var batang = $("#batang"), aksi = $("#aksi-utama"), kontak = $("#kontak");
  if (batang && aksi && kontak && "IntersectionObserver" in window){
    var terlihat = {};
    var pengamat2 = new IntersectionObserver(function(entri){
      entri.forEach(function(e){ terlihat[e.target.id] = e.isIntersecting; });
      batang.dataset.sembunyi = (terlihat["aksi-utama"] || terlihat["kontak"]) ? "true" : "false";
    });
    pengamat2.observe(aksi); pengamat2.observe(kontak);
    /* animasi geser baru dipakai setelah pengunjung menggulir sendiri */
    window.addEventListener("scroll", function(){ batang.classList.add("siap"); }, { once: true, passive: true });
  }

  /* gulir halus hanya setelah pengunjung mulai menyentuh halaman,
     supaya lompatan ke #bagian saat halaman dibuka terjadi langsung */
  ["pointerdown", "keydown"].forEach(function(t){
    window.addEventListener(t, function(){ document.documentElement.classList.add("halus"); }, { once: true, passive: true });
  });

  /* --- cuplikan sekolah: video 20 detik baru diunduh setelah ditekan --- */
  var cuplik = $("#putar-cuplikan");
  if (cuplik){
    cuplik.addEventListener("click", function(){
      var kotak = cuplik.parentNode, gambar = $("img", kotak);
      var v = document.createElement("video");
      v.src = cuplik.dataset.video;
      if (gambar) v.poster = gambar.currentSrc || gambar.src;
      v.controls = true; v.muted = true; v.loop = true; v.autoplay = true;
      v.playsInline = true; v.setAttribute("playsinline", "");
      v.setAttribute("aria-label", T.cuplikan);
      if (gambar) kotak.removeChild(gambar);
      kotak.removeChild(cuplik);
      kotak.appendChild(v);
      var janji = v.play();
      if (janji && janji.catch) janji.catch(function(){ /* pengunjung bisa menekan tombol putar pada video */ });
      v.focus();
    });
  }

  /* --- formulir WhatsApp --- */
  var form = $("#form-wa");
  if (form){
    var nama = $("#f-nama"), pesan = $("#f-pesan"), pratinjau = $("#pratinjau");
    var keping = $$(".keping", form);
    /* tanpa JavaScript formulir tetap jalan dengan pemeriksaan bawaan peramban;
       dengan JavaScript: pesan galat sendiri, pilihan pertanyaan, dan pratinjau */
    form.noValidate = true;
    $("#cepat").hidden = false;
    $("#kotak-pratinjau").hidden = false;
    var susun = function(){
      return T.salam(nama.value.trim() || "…") + "\n" + pesan.value.trim();
    };
    var segarkan = function(){ pratinjau.textContent = susun(); };
    var galat = function(el, id, ada){
      $("#" + id).hidden = !ada;
      if (ada){ el.setAttribute("aria-invalid", "true"); el.setAttribute("aria-describedby", id); }
      else { el.removeAttribute("aria-invalid"); el.removeAttribute("aria-describedby"); }
    };
    nama.addEventListener("input", function(){ if (nama.value.trim()) galat(nama, "e-nama", false); segarkan(); });
    /* pilihan dianggap aktif selama kalimatnya masih ada di dalam pesan */
    var tandaiKeping = function(){
      keping.forEach(function(k){ k.setAttribute("aria-pressed", String(pesan.value.indexOf(k.dataset.pesan) >= 0)); });
    };
    pesan.addEventListener("input", function(){
      if (pesan.value.trim()) galat(pesan, "e-pesan", false);
      tandaiKeping(); segarkan();
    });
    keping.forEach(function(k){
      k.addEventListener("click", function(){
        var isi = pesan.value.trim(), kalimat = k.dataset.pesan;
        var hanyaPilihan = keping.some(function(x){ return x.dataset.pesan === isi; });
        if (isi.indexOf(kalimat) >= 0){
          /* ditekan lagi: cabut kalimat itu, tulisan lain dibiarkan */
          pesan.value = isi.split(kalimat).join("").split("\n").map(function(b){ return b.trim(); }).filter(Boolean).join("\n");
        } else if (!isi || hanyaPilihan){
          pesan.value = kalimat;
        } else {
          /* pengunjung sudah menulis sendiri: tambahkan, jangan timpa */
          pesan.value = isi + "\n" + kalimat;
        }
        tandaiKeping();
        if (pesan.value.trim()) galat(pesan, "e-pesan", false);
        segarkan();
      });
    });
    form.addEventListener("submit", function(ev){
      ev.preventDefault();
      var n = !nama.value.trim(), p = !pesan.value.trim();
      galat(nama, "e-nama", n); galat(pesan, "e-pesan", p);
      if (n){ nama.focus(); return; }
      if (p){ pesan.focus(); return; }
      window.open("https://wa.me/" + NOMOR + "?text=" + encodeURIComponent(susun()), "_blank", "noopener");
    });
    segarkan();
  }

  /* --- video profil: baru memuat YouTube setelah ditekan --- */
  var putar = $("#putar");
  if (putar){
    putar.addEventListener("click", function(){
      /* pemutar tertanam YouTube menolak halaman yang dibuka langsung dari berkas (file://) */
      if (location.protocol === "file:"){
        window.open("https://www.youtube.com/watch?v=" + YOUTUBE_ID, "_blank", "noopener");
        return;
      }
      var f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + YOUTUBE_ID + "?autoplay=1&rel=0" + (EN ? "&hl=en" : "&hl=id");
      f.title = T.video;
      f.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture";
      f.allowFullscreen = true;
      var kotak = $("#pemutar"); kotak.innerHTML = ""; kotak.appendChild(f); f.focus();
    });
  }

  /* --- peta: baru memuat Google Maps setelah ditekan --- */
  var muatPeta = $("#muat-peta");
  if (muatPeta){
    muatPeta.addEventListener("click", function(){
      var f = document.createElement("iframe");
      f.src = PETA;
      f.title = T.peta;
      f.referrerPolicy = "no-referrer-when-downgrade";
      f.tabIndex = 0;
      var kotak = $("#peta"); kotak.innerHTML = ""; kotak.appendChild(f); f.focus();
    });
  }
})();
