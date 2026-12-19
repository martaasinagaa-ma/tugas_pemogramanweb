/* ==========================================================
   UKM Filia of God - kontak.js
   Validasi formulir kustom (tanpa alert), riwayat pesan di
   localStorage (kunci: fog_pesan_v1), dan profil tim.
   ========================================================== */
(function () {
  "use strict";

  const esc = FOG.escapeHtml;
  const KEY = "fog_pesan_v1";

  const form = document.getElementById("form-kontak");
  if (!form) return;

  const status = document.getElementById("form-status");
  const list = document.getElementById("riwayat-list");
  const kosong = document.getElementById("riwayat-kosong");
  const hapusBtn = document.getElementById("hapus-riwayat");
  const fields = {
    nama: document.getElementById("nama"),
    kontak: document.getElementById("kontak"),
    pesan: document.getElementById("pesan")
  };

  /* ---------- Info kontak & tim ---------- */
  const kartu = [
    ["pin", "Alamat sekretariat", esc(SITE.alamat)],
    ["mail", "Email", '<a href="mailto:' + esc(SITE.email) + '">' + esc(SITE.email) + "</a>"],
    ["phone", "WhatsApp", esc(SITE.wa)]
  ];
  document.getElementById("kontak-cards").innerHTML = kartu.map(function (c) {
    return (
      '<div class="info-card reveal"><div class="pillar"><div class="icon-wrap">' + FOG.icon(c[0]) + "</div>" +
      "<div><h3>" + c[1] + "</h3><p>" + c[2] + "</p></div></div></div>"
    );
  }).join("");

  document.getElementById("tim-list").innerHTML = TIM.map(function (t) {
    return (
      '<article class="team-card reveal"><h3>' + esc(t.nama) + "</h3>" +
      "<dl><div><dt>NIM</dt><dd>" + esc(t.nim) + "</dd></div>" +
      "<div><dt>Bagian yang dikerjakan</dt><dd>" + esc(t.bagian) + "</dd></div>" +
      '<div><dt>Repositori</dt><dd><a href="' + esc(t.github) + '" target="_blank" rel="noopener">Buka GitHub<span class="sr-only"> ' + esc(t.nama) + " (tab baru)</span></a></dd></div>" +
      "</dl></article>"
    );
  }).join("");
  FOG.observeReveal();

  /* ---------- Validasi ---------- */
  const validator = {
    nama: function (v) {
      v = v.trim();
      if (!v) return "Nama wajib diisi.";
      if (v.length < 3) return "Nama minimal 3 karakter.";
      if (v.length > 60) return "Nama maksimal 60 karakter.";
      if (!/^[A-Za-z\u00C0-\u024F'. -]+$/.test(v)) return "Nama hanya boleh berisi huruf dan spasi.";
      return "";
    },
    kontak: function (v) {
      v = v.trim();
      if (!v) return "Nomor WhatsApp atau email wajib diisi.";
      if (/^[0-9+\s-]+$/.test(v)) {
        const digit = v.replace(/[\s-]/g, "");
        if (digit.indexOf("08") !== 0) return "Nomor WhatsApp harus diawali 08.";
        if (!/^\d+$/.test(digit)) return "Nomor WhatsApp hanya boleh berisi angka.";
        if (digit.length < 10) return "Nomor WhatsApp minimal 10 digit.";
        if (digit.length > 13) return "Nomor WhatsApp maksimal 13 digit.";
        return "";
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return "Masukkan nomor WhatsApp (08...) atau alamat email yang valid.";
      return "";
    },
    pesan: function (v) {
      v = v.trim();
      if (!v) return "Pesan wajib diisi.";
      if (v.length < 10) return "Pesan minimal 10 karakter.";
      if (v.length > 500) return "Pesan maksimal 500 karakter.";
      return "";
    }
  };

  function setError(nama, pesan) {
    const input = fields[nama];
    const wrap = input.closest(".field");
    document.getElementById("err-" + nama).textContent = pesan;
    wrap.classList.toggle("invalid", Boolean(pesan));
    input.setAttribute("aria-invalid", pesan ? "true" : "false");
  }

  function cek(nama) {
    const pesan = validator[nama](fields[nama].value);
    setError(nama, pesan);
    return !pesan;
  }

  Object.keys(fields).forEach(function (nama) {
    fields[nama].addEventListener("blur", function () { cek(nama); });
    fields[nama].addEventListener("input", function () {
      if (fields[nama].closest(".field").classList.contains("invalid")) cek(nama);
    });
  });

  /* ---------- localStorage aman ---------- */
  function bacaRiwayat() {
    try {
      const data = JSON.parse(localStorage.getItem(KEY));
      return Array.isArray(data) ? data : [];
    } catch (e) { return []; }
  }
  function simpanRiwayat(data) {
    try { localStorage.setItem(KEY, JSON.stringify(data)); return true; } catch (e) { return false; }
  }

  function renderRiwayat() {
    const data = bacaRiwayat();
    list.innerHTML = data.map(function (m) {
      const waktu = new Date(m.waktu).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" });
      return (
        "<li><p class=\"h-meta\"><strong>" + esc(m.nama) + "</strong> | " + esc(m.kontak) + " | " + esc(waktu) + "</p>" +
        "<p>" + esc(m.pesan) + "</p></li>"
      );
    }).join("");
    kosong.hidden = data.length > 0;
    hapusBtn.hidden = data.length === 0;
  }

  /* ---------- Kirim ---------- */
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    status.textContent = "";

    let pertama = null;
    ["nama", "kontak", "pesan"].forEach(function (nama) {
      if (!cek(nama) && !pertama) pertama = fields[nama];
    });
    if (pertama) {
      pertama.focus();
      status.textContent = "Periksa kembali isian yang ditandai.";
      return;
    }

    const data = bacaRiwayat();
    data.unshift({
      id: Date.now(),
      nama: fields.nama.value.trim(),
      kontak: fields.kontak.value.trim(),
      pesan: fields.pesan.value.trim(),
      waktu: new Date().toISOString()
    });
    const tersimpan = simpanRiwayat(data);

    status.textContent = tersimpan
      ? "Terima kasih, " + fields.nama.value.trim() + ". Pesanmu sudah tersimpan di riwayat di bawah."
      : "Pesan valid, tetapi penyimpanan browser tidak tersedia sehingga riwayat tidak disimpan.";

    form.reset();
    Object.keys(fields).forEach(function (nama) { setError(nama, ""); });
    if (tersimpan) renderRiwayat();
  });

  hapusBtn.addEventListener("click", function () {
    try { localStorage.removeItem(KEY); } catch (e) { /* abaikan */ }
    renderRiwayat();
    status.textContent = "Riwayat pesan sudah dihapus dari perangkat ini.";
  });

  renderRiwayat();
})();
