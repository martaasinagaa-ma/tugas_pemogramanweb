<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Galeri Kegiatan | UKM Filia of God</title>
  <meta name="description" content="Galeri foto kegiatan UKM Filia of God lengkap dengan lokasi, tanggal, dan nama pemotret.">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Source+Sans+3:wght@400;600;700&display=swap">
  <link rel="stylesheet" href="style.css">
  <link rel="icon" type="image/png" href="assets/img/logo-fog.png">
</head>
<body>
  <a class="skip-link" href="#main">Lewati ke konten utama</a>
  <header class="site-header" id="site-header"></header>

  <main id="main">
    <section class="page-head">
      <div class="container">
        <h1>Galeri Kegiatan</h1>
        <p>Momen ibadah, latihan, dan pelayanan kami. Klik foto untuk memperbesar.</p>
      </div>
    </section>

    <section class="section" aria-labelledby="judul-galeri">
      <div class="container">
        <h2 class="sr-only" id="judul-galeri">Kumpulan foto</h2>
        <div class="stats" id="galeri-stats"></div>
        <div class="gallery-grid" id="galeri-grid"></div>
      </div>
    </section>
  </main>

  <div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Foto diperbesar">
    <button class="lb-btn lb-close" id="lb-close" type="button" aria-label="Tutup tampilan foto">Tutup</button>
    <figure>
      <img id="lb-img" alt="" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" width="960" height="720">
      <figcaption id="lb-cap"></figcaption>
    </figure>
    <div class="lightbox-controls">
      <button class="lb-btn" id="lb-prev" type="button" aria-label="Foto sebelumnya">&larr; Sebelumnya</button>
      <button class="lb-btn" id="lb-next" type="button" aria-label="Foto berikutnya">Berikutnya &rarr;</button>
    </div>
  </div>

  <footer class="site-footer" id="site-footer"></footer>

  <script src="data.js"></script>
  <script src="main.js"></script>
  <script src="galeri.js"></script>
</body>
</html>
