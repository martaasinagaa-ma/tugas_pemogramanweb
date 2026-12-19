/* ==========================================================
   UKM Filia of God - fitur.js
   Kuis Minat Pelayanan. Hasil disimpan di localStorage
   (kunci: fog_kuis_v1) dan dimuat ulang saat halaman dibuka.
   ========================================================== */
(function () {
  "use strict";

  const esc = FOG.escapeHtml;
  const KEY = "fog_kuis_v1";
  const KEY_RIWAYAT = "fog_kuis_riwayat_v1";

  /* Setiap pilihan: [teks, kategori yang mendapat 1 poin] */
  const KUIS = [
    { t: "Di acara kampus, kamu paling nyaman berada di mana?", o: [
      ["Di barisan ibadah dan doa", "Ibadah"], ["Di dapur atau bagian logistik", "Sosial"],
      ["Di meja diskusi bersama teman", "Pelatihan"], ["Di panggung atau dekat alat musik", "Musik"]] },
    { t: "Waktu luang akhir pekan, kamu lebih suka...", o: [
      ["Berlatih gitar, keyboard, atau bernyanyi", "Musik"], ["Membaca dan belajar hal baru", "Pelatihan"],
      ["Mengunjungi orang yang membutuhkan", "Sosial"], ["Berdoa dan merenung dengan tenang", "Ibadah"]] },
    { t: "Teman bilang kamu itu...", o: [
      ["Pendengar yang baik dan penuh doa", "Ibadah"], ["Penjelas yang sabar", "Pelatihan"],
      ["Peduli dan sigap membantu", "Sosial"], ["Kreatif dan ekspresif", "Musik"]] },
    { t: "Kegiatan mana yang paling menarik bagimu?", o: [
      ["Bakti sosial ke panti asuhan", "Sosial"], ["Retret dan pendalaman Alkitab", "Pelatihan"],
      ["Ibadah raya mingguan", "Ibadah"], ["Paduan suara atau band ibadah", "Musik"]] },
    { t: "Apa yang ingin kamu dapatkan dari UKM ini?", o: [
      ["Keterampilan baru dan jiwa kepemimpinan", "Pelatihan"], ["Kehidupan doa yang lebih kuat", "Ibadah"],
      ["Kesempatan berbagi dengan sesama", "Sosial"], ["Wadah menyalurkan bakat seni", "Musik"]] }
  ];

  const HASIL = {
    Ibadah: { judul: "Pelayan Ibadah dan Doa", teks: "Kamu tenang, peka, dan suka hadir bagi orang lain lewat doa. Bidang ibadah akan cocok untuk kamu." },
    Sosial: { judul: "Pelayan Sosial", teks: "Kamu peduli dan suka bergerak langsung. Kegiatan sosial memberi ruang untuk kebaikan yang nyata." },
    Pelatihan: { judul: "Pembelajar dan Pembina", teks: "Kamu senang belajar dan berbagi. Kelompok kecil dan pelatihan adalah tempat yang pas." },
    Musik: { judul: "Pelayan Musik", teks: "Kamu punya rasa seni yang kuat. Tim musik dan paduan suara menunggu bakatmu." }
  };

  const form = document.getElementById("kuis-form");
  const host = document.getElementById("kuis-pertanyaan");
  const hasilBox = document.getElementById("kuis-hasil");
  const bar = document.getElementById("progress-bar");
  const label = document.getElementById("progress-label");
  const resetBtn = document.getElementById("kuis-reset");
  if (!form || !host) return;

  /* ---------- localStorage aman ---------- */
  function baca() {
    try {
      const data = JSON.parse(localStorage.getItem(KEY));
      if (data && Array.isArray(data.jawaban) && data.jawaban.length === KUIS.length && HASIL[data.hasil]) return data;
    } catch (e) { /* data rusak atau storage tidak tersedia */ }
    return null;
  }
  function simpan(data) {
    try { localStorage.setItem(KEY, JSON.stringify(data)); return true; } catch (e) { return false; }
  }
  function hapus() {
    try { localStorage.removeItem(KEY); localStorage.removeItem(KEY_RIWAYAT); } catch (e) { /* abaikan */ }
  }
  function bacaRiwayat() {
    try {
      const data = JSON.parse(localStorage.getItem(KEY_RIWAYAT));
      return Array.isArray(data) ? data : [];
    } catch (e) { return []; }
  }
  function tambahRiwayat(data) {
    const daftar = bacaRiwayat();
    daftar.unshift({ hasil: data.hasil, waktu: data.waktu });
    try { localStorage.setItem(KEY_RIWAYAT, JSON.stringify(daftar.slice(0, 5))); } catch (e) { /* abaikan */ }
  }
  function renderRiwayat() {
    const daftar = bacaRiwayat().filter(function (r) { return HASIL[r.hasil]; });
    document.getElementById("kuis-riwayat").innerHTML = daftar.map(function (r) {
      const waktu = new Date(r.waktu).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" });
      return '<li><p class="h-meta">' + esc(waktu) + "</p><p><strong>" + esc(HASIL[r.hasil].judul) + "</strong> (kategori " + esc(r.hasil) + ")</p></li>";
    }).join("");
    document.getElementById("kuis-riwayat-kosong").hidden = daftar.length > 0;
  }

  /* ---------- Render pertanyaan ---------- */
  host.innerHTML = KUIS.map(function (q, qi) {
    const opsi = q.o.map(function (o, oi) {
      const id = "q" + qi + "o" + oi;
      return (
        '<label class="option" for="' + id + '">' +
        '<input type="radio" id="' + id + '" name="q' + qi + '" value="' + esc(o[1]) + '" aria-describedby="err-q' + qi + '">' +
        "<span>" + esc(o[0]) + "</span></label>"
      );
    }).join("");
    return (
      "<fieldset><legend>" + (qi + 1) + ". " + esc(q.t) + "</legend>" +
      '<div class="option-list">' + opsi + "</div>" +
      '<small class="error-msg" id="err-q' + qi + '"></small></fieldset>'
    );
  }).join("");

  function jawabanSaatIni() {
    return KUIS.map(function (q, qi) {
      const c = form.querySelector('input[name="q' + qi + '"]:checked');
      return c ? c.value : null;
    });
  }

  function updateProgress() {
    const n = jawabanSaatIni().filter(Boolean).length;
    bar.style.width = (n / KUIS.length) * 100 + "%";
    label.textContent = "Terjawab " + n + " dari " + KUIS.length;
  }

  /* ---------- Hasil ---------- */
  function hitung(jawaban) {
    const skor = {};
    KATEGORI.forEach(function (k) { skor[k] = 0; });
    jawaban.forEach(function (k) { skor[k] += 1; });
    let menang = KATEGORI[0];
    KATEGORI.forEach(function (k) { if (skor[k] > skor[menang]) menang = k; });
    return { skor: skor, hasil: menang };
  }

  function tampilkanHasil(data) {
    const info = HASIL[data.hasil];
    const rekomendasi = PROGRAM.filter(function (p) { return p.kategori === data.hasil; }).map(function (p) {
      return '<li><a href="detail.html?id=' + p.id + '">' + esc(p.judul) + "</a></li>";
    }).join("");
    const rincian = KATEGORI.map(function (k) {
      return "<li>" + esc(k) + ": " + (data.skor[k] || 0) + " dari " + KUIS.length + "</li>";
    }).join("");
    const waktu = new Date(data.waktu).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" });

    hasilBox.innerHTML =
      '<div class="result-box">' +
      "<h2>" + esc(info.judul) + "</h2>" +
      "<p>" + esc(info.teks) + "</p>" +
      "<h3>Program yang cocok untukmu</h3><ul>" + rekomendasi + "</ul>" +
      "<h3>Rincian skor</h3><ul>" + rincian + "</ul>" +
      '<p style="margin:0">Disimpan di perangkat ini pada ' + esc(waktu) + ".</p></div>";
  }

  /* ---------- Event ---------- */
  form.addEventListener("change", function (e) {
    updateProgress();
    const qi = e.target.name ? e.target.name.replace("q", "") : "";
    const err = document.getElementById("err-q" + qi);
    if (err) err.textContent = "";
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const jawaban = jawabanSaatIni();
    let pertama = null;
    jawaban.forEach(function (j, qi) {
      const err = document.getElementById("err-q" + qi);
      err.textContent = j ? "" : "Pilih salah satu jawaban untuk pertanyaan ini.";
      if (!j && !pertama) pertama = form.querySelector('input[name="q' + qi + '"]');
    });
    if (pertama) { pertama.focus(); return; }

    const h = hitung(jawaban);
    const data = { jawaban: jawaban, skor: h.skor, hasil: h.hasil, waktu: new Date().toISOString() };
    if (!simpan(data)) {
      hasilBox.innerHTML = '<p class="form-status">Penyimpanan di browser tidak tersedia, hasil hanya tampil sekarang.</p>';
    }
    tambahRiwayat(data);
    renderRiwayat();
    tampilkanHasil(data);
    if (hasilBox.scrollIntoView) hasilBox.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  resetBtn.addEventListener("click", function () {
    hapus();
    form.reset();
    KUIS.forEach(function (q, qi) { document.getElementById("err-q" + qi).textContent = ""; });
    renderRiwayat();
    hasilBox.innerHTML = '<p class="form-status">Hasil dan riwayat kuis sudah dihapus dari perangkat ini.</p>';
    updateProgress();
    form.querySelector("input[type=radio]").focus();
  });

  /* ---------- Muat data tersimpan ---------- */
  const tersimpan = baca();
  if (tersimpan) {
    tersimpan.jawaban.forEach(function (nilai, qi) {
      const r = form.querySelector('input[name="q' + qi + '"][value="' + nilai + '"]');
      if (r) r.checked = true;
    });
    tampilkanHasil(tersimpan);
  }
  renderRiwayat();
  updateProgress();
  FOG.observeReveal();
})();
