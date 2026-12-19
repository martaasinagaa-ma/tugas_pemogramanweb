/* ==========================================================
   UKM Filia of God - katalog.js
   Dipakai oleh katalog.html dan detail.html.
   Bergantung pada data.js (PROGRAM, KATEGORI, imgSrc,
   getProgramById, getRelated) dan main.js (window.FOG).
   ========================================================== */
(function () {
  "use strict";

  const esc = FOG.escapeHtml;

  /* ======================= KATALOG ======================= */
  function initKatalog() {
    const grid = document.getElementById("katalog-grid");
    const input = document.getElementById("cari");
    const chipsHost = document.getElementById("chips");
    const info = document.getElementById("result-info");
    const empty = document.getElementById("empty-state");
    const form = document.getElementById("filter-form");
    const resetBtn = document.getElementById("reset-filter");
    if (!grid || !input || !chipsHost) return;

    const SEMUA = "Semua";
    const kategoriList = [SEMUA].concat(KATEGORI);
    const params = new URLSearchParams(window.location.search);
    let kategori = kategoriList.indexOf(params.get("kategori")) !== -1 ? params.get("kategori") : SEMUA;
    input.value = params.get("q") || "";

    function normalisasi(teks) {
      return String(teks).toLowerCase().trim();
    }

    function cocok(p, kata) {
      const bahan = normalisasi([p.judul, p.kategori, p.ringkas, p.deskripsi, p.lokasi, p.jadwal].join(" "));
      return kata.every(function (k) { return bahan.indexOf(k) !== -1; });
    }

    function hasil() {
      const kata = normalisasi(input.value).split(/\s+/).filter(Boolean);
      return PROGRAM.filter(function (p) {
        return (kategori === SEMUA || p.kategori === kategori) && cocok(p, kata);
      });
    }

    function renderChips() {
      chipsHost.innerHTML = kategoriList.map(function (k) {
        return '<button class="chip" type="button" data-kategori="' + esc(k) + '" aria-pressed="' + (k === kategori) + '">' + esc(k) + "</button>";
      }).join("");
    }

    function render() {
      const list = hasil();
      grid.innerHTML = list.map(FOG.programCard).join("");
      grid.hidden = list.length === 0;
      empty.hidden = list.length !== 0;

      let teks = "Menampilkan " + list.length + " dari " + PROGRAM.length + " program";
      if (kategori !== SEMUA) teks += " pada kategori " + kategori;
      if (input.value.trim()) teks += " untuk kata kunci \"" + input.value.trim() + "\"";
      info.textContent = teks + ".";

      FOG.observeReveal(grid);
    }

    chipsHost.addEventListener("click", function (e) {
      const btn = e.target.closest("button[data-kategori]");
      if (!btn) return;
      kategori = btn.getAttribute("data-kategori");
      Array.prototype.forEach.call(chipsHost.querySelectorAll("button"), function (b) {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      render();
    });

    input.addEventListener("input", render);
    form.addEventListener("submit", function (e) { e.preventDefault(); });

    resetBtn.addEventListener("click", function () {
      input.value = "";
      kategori = SEMUA;
      renderChips();
      render();
      input.focus();
    });

    renderChips();
    render();
  }

  /* ======================= DETAIL ======================= */
  function tampilkanTidakAda(pesan) {
    const root = document.getElementById("detail-root");
    document.getElementById("judul-detail").textContent = "Program tidak ditemukan";
    document.getElementById("ringkas-detail").textContent = pesan;
    document.title = "Program tidak ditemukan | UKM Filia of God";
    root.innerHTML =
      '<div class="empty-state">' +
      "<h2>Kami tidak menemukan program itu</h2>" +
      '<p style="margin-inline: auto">Tautan mungkin salah atau program sudah tidak tersedia.</p>' +
      '<a class="btn" href="katalog.html">Lihat semua program</a>' +
      "</div>";
  }

  function initDetail() {
    const root = document.getElementById("detail-root");
    if (!root) return;

    const idParam = new URLSearchParams(window.location.search).get("id");
    if (idParam === null || idParam.trim() === "") {
      tampilkanTidakAda("Buka halaman ini lewat daftar program di katalog.");
      return;
    }
    const p = /^\d+$/.test(idParam.trim()) ? getProgramById(idParam.trim()) : null;
    if (!p) {
      tampilkanTidakAda("Program dengan nomor \"" + idParam + "\" tidak ada.");
      return;
    }

    document.title = p.judul + " | UKM Filia of God";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", p.ringkas);
    document.getElementById("judul-detail").textContent = p.judul;
    document.getElementById("ringkas-detail").textContent = p.ringkas;

    const tujuan = p.tujuan.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("");

    root.innerHTML =
      '<div class="detail reveal">' +
      '<div class="stack">' +
      '<img class="detail-media" src="' + imgSrc(p.foto) + '" alt="' + esc(p.alt) + '" width="960" height="540">' +
      '<span class="badge">' + esc(p.kategori) + "</span>" +
      "<h2>Tentang kegiatan ini</h2>" +
      "<p>" + esc(p.deskripsi) + "</p>" +
      "<h3>Tujuan</h3>" +
      "<ul>" + tujuan + "</ul>" +
      "</div>" +
      '<aside class="info-box stack" aria-label="Informasi singkat">' +
      "<dl>" +
      "<div><dt>Jadwal</dt><dd>" + esc(p.jadwal) + "</dd></div>" +
      "<div><dt>Lokasi</dt><dd>" + esc(p.lokasi) + "</dd></div>" +
      "<div><dt>Penanggung jawab</dt><dd>" + esc(p.penanggungjawab) + "</dd></div>" +
      "<div><dt>Kategori</dt><dd>" + esc(p.kategori) + "</dd></div>" +
      "</dl>" +
      '<a class="btn btn-outline" href="katalog.html">Kembali ke katalog</a>' +
      "</aside>" +
      "</div>";

    const terkait = getRelated(p.id, 3);
    const section = document.getElementById("related-section");
    const relatedGrid = document.getElementById("related-grid");
    if (section && relatedGrid && terkait.length) {
      relatedGrid.innerHTML = terkait.map(FOG.programCard).join("");
      section.hidden = false;
    }

    FOG.observeReveal();
  }

  initKatalog();
  initDetail();
})();
