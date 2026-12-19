/* ==========================================================
   UKM Filia of God - home.js
   Merender 3 pilar dan 3 program unggulan dari data.js
   ========================================================== */
(function () {
  "use strict";

  const pilarHost = document.getElementById("pilar-list");
  const programHost = document.getElementById("program-unggulan");

  if (pilarHost) {
    pilarHost.innerHTML = PILAR.map(function (p) {
      return (
        '<div class="pillar reveal">' +
        '<div class="icon-wrap">' + FOG.icon(p.ikon) + "</div>" +
        "<div><h3>" + FOG.escapeHtml(p.judul) + "</h3>" +
        "<p>" + FOG.escapeHtml(p.teks) + "</p></div></div>"
      );
    }).join("");
  }

  if (programHost) {
    const unggulan = PROGRAM_UNGGULAN.map(getProgramById).filter(Boolean);
    programHost.innerHTML = unggulan.map(FOG.programCard).join("");
  }

  FOG.observeReveal();
})();
