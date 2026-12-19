/* ==========================================================
   UKM Filia of God - main.js
   Dimuat di semua halaman SETELAH data.js.
   Tugas: header & footer identik, menu aktif, hamburger,
   scroll reveal, dan helper bersama (window.FOG).
   ========================================================== */
(function () {
  "use strict";

  /* ---------- Ikon SVG inline (gaya konsisten) ---------- */
  const ICONS = {
    heart: '<path d="M12 20s-7-4.4-9-9.2C1.6 7.3 3.8 4 7 4c2 0 3.4 1.1 5 3 1.6-1.9 3-3 5-3 3.2 0 5.4 3.3 4 6.8C19 15.6 12 20 12 20z"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5z"/><path d="M4 19a2 2 0 0 1 2-2h13"/>',
    hands: '<path d="M12 21V9"/><path d="M6 13l6-4 6 4"/><path d="M9 21h6"/><circle cx="12" cy="5" r="2"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    pin: '<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    camera: '<path d="M3 8h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="13" r="4"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    phone: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>'
  };

  function icon(name) {
    return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (ICONS[name] || "") + "</svg>";
  }

  /* ---------- Logo SVG buatan sendiri ---------- */
  /* Dua lingkaran saling bertaut (filia = persahabatan) + salib kecil */
  const LOGO =
    '<svg viewBox="0 0 48 48" role="img" aria-label="Logo UKM Filia of God" focusable="false">' +
    '<rect width="48" height="48" rx="12" style="fill:var(--primary)"/>' +
    '<circle cx="19" cy="28" r="10" fill="none" style="stroke:var(--white)" stroke-width="2.5"/>' +
    '<circle cx="29" cy="28" r="10" fill="none" style="stroke:var(--white)" stroke-width="2.5"/>' +
    '<path d="M24 5v14M18 10h12" style="stroke:var(--white)" stroke-width="3" stroke-linecap="round"/>' +
    "</svg>";

  /* ---------- Helper ---------- */
  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function programCard(p) {
    return (
      '<article class="card reveal">' +
      '<img class="card-media" src="' + imgSrc(p.foto) + '" alt="' + escapeHtml(p.alt) + '" loading="lazy" width="640" height="400">' +
      '<div class="card-body">' +
      '<span class="badge">' + escapeHtml(p.kategori) + "</span>" +
      "<h3>" + escapeHtml(p.judul) + "</h3>" +
      "<p>" + escapeHtml(p.ringkas) + "</p>" +
      '<div class="meta"><span>' + icon("calendar") + escapeHtml(p.jadwal) + "</span></div>" +
      '<a class="card-link" href="detail.html?id=' + p.id + '">Lihat detail<span class="sr-only"> ' + escapeHtml(p.judul) + "</span></a>" +
      "</div></article>"
    );
  }

  /* ---------- Header & footer (identik di 7 halaman) ---------- */
  const NAV = [
    { href: "index.html", label: "Beranda" },
    { href: "tentang.html", label: "Tentang" },
    { href: "katalog.html", label: "Katalog" },
    { href: "galeri.html", label: "Galeri" },
    { href: "fitur.html", label: "Fitur" },
    { href: "kontak.html", label: "Kontak" }
  ];

  function currentPage() {
    let file = window.location.pathname.split("/").pop();
    if (!file) file = "index.html";
    if (file === "detail.html") file = "katalog.html"; /* detail menandai menu Katalog */
    return file;
  }

  function renderHeader() {
    const host = document.getElementById("site-header");
    if (!host) return;
    const page = currentPage();
    const links = NAV.map(function (n) {
      const active = n.href === page;
      return '<li><a href="' + n.href + '"' + (active ? ' class="active" aria-current="page"' : "") + ">" + n.label + "</a></li>";
    }).join("");

    host.innerHTML =
      '<div class="container header-inner">' +
      '<a class="brand" href="index.html">' + LOGO + "<span>Filia of God</span></a>" +
      '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Buka menu">' +
      "<span></span><span></span><span></span></button>" +
      '<nav class="site-nav" id="site-nav" aria-label="Menu utama"><ul>' + links + "</ul></nav>" +
      "</div>";

    initHamburger(host);
  }

  function renderFooter() {
    const host = document.getElementById("site-footer");
    if (!host) return;
    const links = NAV.map(function (n) {
      return '<li><a href="' + n.href + '">' + n.label + "</a></li>";
    }).join("");

    host.innerHTML =
      '<div class="container">' +
      '<div class="footer-grid">' +
      '<div><div class="footer-brand">' + LOGO + "<span>" + SITE.nama + "</span></div>" +
      "<p>" + SITE.slogan + "</p></div>" +
      '<div><h2>Menu</h2><ul>' + links + "</ul></div>" +
      '<div><h2>Hubungi kami</h2><ul>' +
      "<li>" + SITE.alamat + "</li>" +
      '<li><a href="mailto:' + SITE.email + '">' + SITE.email + "</a></li>" +
      "<li>WhatsApp: " + SITE.wa + "</li></ul></div>" +
      "</div>" +
      '<p class="copyright">&copy; ' + new Date().getFullYear() + " " + SITE.nama + ". Semua hak dilindungi.</p>" +
      "</div>";
  }

  /* ---------- Hamburger menu ---------- */
  function initHamburger(host) {
    const btn = host.querySelector(".nav-toggle");
    const nav = host.querySelector(".site-nav");
    if (!btn || !nav) return;

    function setOpen(open) {
      nav.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
    }

    btn.addEventListener("click", function () {
      setOpen(btn.getAttribute("aria-expanded") !== "true");
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        setOpen(false);
        btn.focus();
      }
    });

    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });

    document.addEventListener("click", function (e) {
      if (!host.contains(e.target)) setOpen(false);
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 960) setOpen(false);
    });
  }

  /* ---------- Scroll reveal (IntersectionObserver) ---------- */
  let observer = null;

  function observeReveal(root) {
    const items = (root || document).querySelectorAll(".reveal:not(.is-visible)");
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!("IntersectionObserver" in window) || reduce) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    if (!observer) {
      observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15 });
    }
    items.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- Inisialisasi ---------- */
  /* Skrip dimuat di akhir <body>, jadi elemen header/footer sudah ada.
     Dirender langsung agar tidak terjadi layout shift. */
  renderHeader();
  renderFooter();
  observeReveal();

  /* Dipakai oleh skrip halaman berikutnya (beranda, katalog, detail, dst.) */
  window.FOG = {
    icon: icon,
    escapeHtml: escapeHtml,
    programCard: programCard,
    observeReveal: observeReveal
  };
})();
