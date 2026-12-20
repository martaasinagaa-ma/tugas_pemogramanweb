/* ==========================================================
   UKM Filia of God - galeri.js
   Render galeri dari GALERI (data.js) + lightbox Vanilla JS.
   ========================================================== */
(function () {
  "use strict";

  const esc = FOG.escapeHtml;
  const grid = document.getElementById("galeri-grid");
  const box = document.getElementById("lightbox");
  if (!grid || !box) return;

  const img = document.getElementById("lb-img");
  const cap = document.getElementById("lb-cap");
  const btnClose = document.getElementById("lb-close");
  const btnPrev = document.getElementById("lb-prev");
  const btnNext = document.getElementById("lb-next");
  let index = 0;
  let lastFocus = null;

  grid.innerHTML = GALERI.map(function (g, i) {
    return (
      '<figure class="gallery-item reveal">' +
      '<button class="gallery-btn" type="button" data-index="' + i + '" aria-label="Perbesar foto: ' + esc(g.judul) + '">' +
      '<img src="' + imgSrc(g.foto) + '" alt="' + esc(g.alt) + '" loading="lazy" width="640" height="480" style="object-position:' + esc(g.pos) + '">' +
      "</button>" +
      "<figcaption><strong>" + esc(g.judul) + "</strong>" +
      '<span class="meta" style="flex-direction:column">' +
      "<span>" + FOG.icon("pin") + '<span class="sr-only">Lokasi: </span>' + esc(g.lokasi) + "</span>" +
      "<span>" + FOG.icon("calendar") + '<span class="sr-only">Tanggal: </span>' + esc(g.tanggal) + "</span>" +
      "<span>" + FOG.icon("camera") + "Foto oleh " + esc(g.pemotret) + "</span>" +
      "</span></figcaption></figure>"
    );
  }).join("");
  const statsHost = document.getElementById("galeri-stats");
  if (statsHost) {
    const unik = function (kunci) {
      return GALERI.map(function (x) { return x[kunci]; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).length;
    };
    statsHost.innerHTML = [
      [GALERI.length, "Foto kegiatan"], [unik("lokasi"), "Lokasi berbeda"],
      [unik("pemotret"), "Pemotret"], [unik("tanggal"), "Tanggal terdokumentasi"]
    ].map(function (s) {
      return '<div class="stat reveal"><strong>' + s[0] + "</strong><span>" + s[1] + "</span></div>";
    }).join("");
  }
  FOG.observeReveal(grid);
  FOG.observeReveal();

  function show(i) {
    index = (i + GALERI.length) % GALERI.length;
    const g = GALERI[index];
    img.src = imgSrc(g.foto);
    img.alt = g.alt;
    cap.innerHTML =
      "<strong>" + esc(g.judul) + "</strong><br>" +
      "Lokasi: " + esc(g.lokasi) + " | Tanggal: " + esc(g.tanggal) + " | Foto oleh " + esc(g.pemotret) +
      "<br>Foto " + (index + 1) + " dari " + GALERI.length;
  }

  function open(i) {
    lastFocus = document.activeElement;
    show(i);
    box.classList.add("open");
    document.body.style.overflow = "hidden";
    btnClose.focus();
  }

  function close() {
    box.classList.remove("open");
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  grid.addEventListener("click", function (e) {
    const btn = e.target.closest(".gallery-btn");
    if (btn) open(Number(btn.getAttribute("data-index")));
  });

  btnClose.addEventListener("click", close);
  btnPrev.addEventListener("click", function () { show(index - 1); });
  btnNext.addEventListener("click", function () { show(index + 1); });
  box.addEventListener("click", function (e) { if (e.target === box) close(); });

  document.addEventListener("keydown", function (e) {
    if (!box.classList.contains("open")) return;
    if (e.key === "Escape") { close(); return; }
    if (e.key === "ArrowLeft") { show(index - 1); return; }
    if (e.key === "ArrowRight") { show(index + 1); return; }
    if (e.key === "Tab") {
      /* jebakan fokus di dalam lightbox */
      const urutan = [btnClose, btnPrev, btnNext];
      const pos = urutan.indexOf(document.activeElement);
      e.preventDefault();
      const next = e.shiftKey ? pos - 1 : pos + 1;
      urutan[(next + urutan.length) % urutan.length].focus();
    }
  });
})();
