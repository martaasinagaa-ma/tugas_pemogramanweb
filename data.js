/* ==========================================================
   UKM Filia of God - data.js
   Sumber data tunggal untuk: beranda, katalog, detail, galeri,
   fitur, dan kontak. Dimuat SEBELUM main.js.
   CATATAN: nama, tanggal, lokasi, dan jadwal di bawah adalah
   contoh isian. Ganti dengan data asli UKM Anda.
   ========================================================== */

const IMG_DIR = "assets/img/";

/* 5 foto asli dari ZIP */
const FOTO = [
  "WhatsApp Image 2026-12-19 at 00.57.14.jpeg",
  "WhatsApp Image 2026-12-19 at 00.57.15.jpeg",
  "WhatsApp Image 2026-12-19 at 00.57.16.jpeg",
  "WhatsApp Image 2026-12-19 at 00.57.16 (1).jpeg",
  "WhatsApp Image 2026-12-19 at 00.57.16 (2).jpeg"
];

/* Ubah nama file menjadi URL aman (spasi dan tanda kurung) */
function imgSrc(index) {
  return IMG_DIR + encodeURIComponent(FOTO[index % FOTO.length]);
}

const SITE = {
  nama: "UKM Filia of God",
  slogan: "Bertumbuh dalam Iman,Berdaya dalam Potensi,Melayani dalam Kasih.",
  alamat: "Sekretariat UKM Filia of God, Gedung Kemahasiswaan teologi Lt. 2, Kampus Utama",
  email: "filiaofgod@kampus.ac.id",
  wa: "0812-3456-7890"
};

const KATEGORI = ["Kerohanian", "Pengembangan Diri", "Bahasa", "Pelayanan"];

const PILAR = [
  {
    ikon: "heart",
    judul: "Kasih Persaudaraan",
    teks: "Filia berarti kasih persaudaraan. Setiap mahasiswa IAKN Tarutung lintas program studi disambut sebagai sahabat untuk bertumbuh bersama."
  },
  {
    ikon: "book",
    judul: "Bertumbuh dalam Iman",
    teks: "Spiritual Class, pendalaman firman, dan doa bersama membantu anggota tetap teguh dalam iman serta membentuk karakter rendah hati."
  },
  {
    ikon: "star",
    judul: "Pengembangan Diri & Bahasa",
    teks: "Kelas gratis seperti I Can Speak English dan Mengenal Diri melatih keberanian berbicara bahasa asing, komunikasi, serta soft skill."
  },
  {
    ikon: "users",
    judul: "Aksi Nyata & Pelayanan",
    teks: "Menggerakkan mahasiswa untuk melayani sesama secara nyata, mulai dari pelayanan PAUD hingga kepanitiaan kegiatan kampus."
  }
];

/* Program kerja / pelayanan (3 item) */
const PROGRAM = [
  {
    id: 1,
    judul: "English Club (I Can Speak English)",
    kategori: "Bahasa",
    ringkas: "Kelas latihan speaking bahasa Inggris gratis dan santai untuk seluruh mahasiswa.",
    deskripsi: "English Club merupakan program kelas bahasa Inggris gratis bagi mahasiswa IAKN Tarutung yang berfokus pada praktik berbicara (speaking), permainan interaktif, serta peningkatan rasa percaya diri berkomunikasi dalam bahasa Inggris tanpa takut salah.",
    jadwal: "Setiap Jumat / Sabtu, 14.00 - 17.00 WIB",
    lokasi: "Lingkungan Kampus IAKN Tarutung",
    penanggungjawab: "Divisi Pengembangan Diri & Bahasa",
    foto: 0,
    alt: "Mahasiswa anggota UKM Filia of God mengikuti sesi latihan berbicara di kelas English Club",
    tujuan: [
      "Melatih keberanian dan kelancaran mahasiswa berbicara bahasa Inggris secara aktif",
      "Menyediakan wadah belajar bahasa asing yang santai, suportif, dan gratis bagi mahasiswa lintas prodi",
      "Mempersiapkan mahasiswa menghadapi kegiatan akademik maupun seminar internasional kampus"
    ]
  },
  {
    id: 2,
    judul: "Kelas Soft Skill & Pengembangan Diri",
    kategori: "Pengembangan Diri",
    ringkas: "Pelatihan pengenalan potensi diri, komunikasi, dan kepemimpinan untuk seluruh mahasiswa.",
    deskripsi: "Kelas Soft Skill merupakan program pembinaan karakter dan keterampilan non-teknis bagi mahasiswa IAKN Tarutung yang mencakup pengenalan potensi diri (self-awareness), komunikasi efektif, kerja sama tim, dan kepemimpinan yang beretika.",
    jadwal: "Setiap Jumat / Sabtu, 14.00 - 17.00 WIB",
    lokasi: "Lingkungan Kampus IAKN Tarutung",
    penanggungjawab: "Divisi Pengembangan Diri & Kaderisasi",
    foto: 1,
    alt: "Mahasiswa anggota UKM Filia of God berdiskusi dalam sesi pelatihan soft skill dan pengembangan diri",
    tujuan: [
      "Membantu mahasiswa mengenali potensi, karakter, serta nilai diri secara mendalam",
      "Melatih kemampuan komunikasi interpersonal, kerja sama tim, dan kepemimpinan",
      "Membekali mahasiswa dengan kesiapan mental dan karakter sebelum terjun ke dunia kerja dan pelayanan"
    ]
  },
  {
    id: 3,
    judul: "Spiritual Development (Spiritual Class)",
    kategori: "Kerohanian",
    ringkas: "Kelas pembinaan iman, diskusi rohani, dan doa bersama untuk pertumbuhan rohani mahasiswa.",
    deskripsi: "Spiritual Development merupakan program pembinaan kerohanian bagi mahasiswa IAKN Tarutung melalui sesi diskusi firman, pendalaman karakter Kristiani (seperti kerendahan hati dan integritas), serta persekutuan doa bersama yang didampingi oleh pembimbing rohani dan alumni.",
    jadwal: "Setiap Jumat / Sabtu, 14.00 - 17.00 WIB",
    lokasi: "Lingkungan Kampus IAKN Tarutung",
    penanggungjawab: "Divisi Kerohanian & Pembinaan Iman",
    foto: 2,
    alt: "Mahasiswa anggota UKM Filia of God mengikuti sesi Spiritual Class dan doa bersama",
    tujuan: [
      "Membangun kedewasaan iman serta karakter Kristiani mahasiswa di lingkungan kampus",
      "Menyediakan ruang persekutuan, sharing, dan doa bersama yang saling menguatkan lintas program studi",
      "Menanamkan nilai kerendahan hati dan integritas sebagai dasar dalam pelayanan dan kehidupan sehari-hari"
    ]
  },
   {
    id: 4,
    judul: "Fun Speaking & English Games",
    kategori: "Bahasa",
    ringkas: "Sesi permainan kosakata, storytelling, dan diskusi ringan dalam bahasa Inggris.",
    deskripsi: "Program latihan bahasa Inggris berbasis permainan kelompok, bercerita (storytelling), dan simulasi percakapan sehari-hari untuk membantu mahasiswa memperkaya kosakata aktif serta terbiasa tampil berbicara di depan umum.",
    jadwal: "Setiap Sabtu, 14.00 - 16.30 WIB",
    lokasi: "Lingkungan Kampus IAKN Tarutung",
    penanggungjawab: "Divisi Bahasa (English Club)",
    foto: 3,
    alt: "Anggota UKM Filia of God bermain games edukatif dalam sesi latihan bahasa Inggris",
    tujuan: [
      "Menambah penguasaan kosakata (vocabulary) dan pelafalan bahasa Inggris secara menyenangkan",
      "Melatih kepercayaan diri mahasiswa tampil sebagai pembicara atau MC berbahasa Inggris",
      "Membangun suasana belajar yang akrab antaranggota lintas program studi"
    ]
  },
   {
    id: 5,
    judul: "Pelayanan Anak & Pendampingan PAUD",
    kategori: "Pelayanan",
    ringkas: "Aksi pelayanan kasih dan edukasi kreatif bersama anak-anak lintas program studi.",
    deskripsi: "Program pelayanan nyata mahasiswa Filia of God bersama mahasiswa Pendidikan PAUD dan lintas program studi dalam mendampingi kegiatan belajar kreatif, bercerita, serta berbagi kasih dengan anak-anak di lingkungan kampus dan sekitar Tarutung.",
    jadwal: "Berkala / Menyesuaikan Jadwal Pelayanan",
    lokasi: "PAUD & Lingkungan Sekitar Tarutung",
    penanggungjawab: "Divisi Pelayanan & Aksi Sosial",
    foto: 4,
    alt: "Anggota UKM Filia of God melaksanakan kegiatan pelayanan edukasi bersama anak-anak",
    tujuan: [
      "Mewujudkan nilai kasih dan kepedulian sosial mahasiswa secara nyata di tengah masyarakat",
      "Mempererat kolaborasi pelayanan antaranggota lintas program studi di IAKN Tarutung",
      "Melatih kepekaan sosial serta keterampilan mendampingi anak-anak dengan kreatif"
    ]
  },
  {
    id: 6,
    judul: "Kepanitiaan & Pelayanan Acara Kampus",
    kategori: "Pelayanan",
    ringkas: "Kontribusi aktif anggota sebagai panitia dan tim pendukung kegiatan akademik maupun rohani kampus.",
    deskripsi: "Pelibatan aktif anggota Filia of God dalam mendukung penyelenggaraan seminar nasional maupun internasional (seperti Faith, Technology, and Humanity), ibadah raya, serta kegiatan mahasiswa di lingkungan IAKN Tarutung.",
    jadwal: "Insidentil (Sesuai Agenda Kampus)",
    lokasi: "Auditorium & Lingkungan Kampus IAKN Tarutung",
    penanggungjawab: "Pengurus Inti & Divisi Pelayanan",
    foto: 5,
    alt: "Tim panitia UKM Filia of God bertugas dalam kegiatan seminar di kampus IAKN Tarutung",
    tujuan: [
      "Melatih tanggung jawab, manajemen acara, dan kerja sama tim dalam skala kegiatan kampus",
      "Mendukung kelancaran acara akademik dan kerohanian di lingkungan IAKN Tarutung",
      "Membangun jejaring positif antara mahasiswa, dosen, dan pembimbing rohani"
    ]
  },
];

/* Id program unggulan untuk beranda (3 item) */
const PROGRAM_UNGGULAN = [1, 2, 3];

/* Galeri: 8 foto (5 asli + 3 variasi dengan keterangan berbeda) */
const GALERI = [
  { foto: 0, pos: "center", judul: "Diskusi kelompok di perpustakaan", lokasi: "Ruang Diskusi Perpustakaan", tanggal: "23 September 2026", pemotret: "Nama Anggota 1" },
  { foto: 1, pos: "center", judul: "Foto bersama pengurus dan anggota", lokasi: "Ruang Sekretariat", tanggal: "12 September 2026", pemotret: "Nama Anggota 2" },
  { foto: 2, pos: "center", judul: "Kebersamaan anggota di halaman kampus", lokasi: "Halaman Gedung Kemahasiswaan", tanggal: "5 September 2026", pemotret: "Nama Anggota 1" },
  { foto: 3, pos: "center", judul: "Foto angkatan di tangga taman", lokasi: "Taman Kampus", tanggal: "3 Oktober 2026", pemotret: "Nama Anggota 2" },
  { foto: 4, pos: "center", judul: "Kegiatan bersama di ruang kelas", lokasi: "Ruang Kelas Kampus", tanggal: "9 November 2026", pemotret: "Nama Anggota 1" },
  { foto: 0, pos: "left center", judul: "Belajar Alkitab dalam kelompok kecil", lokasi: "Ruang Diskusi Perpustakaan", tanggal: "30 September 2026", pemotret: "Nama Anggota 2" },
  { foto: 2, pos: "right center", judul: "Kebersamaan saat retret awal tahun ajaran", lokasi: "Villa pegunungan", tanggal: "14 Agustus 2026", pemotret: "Nama Anggota 1" },
  { foto: 3, pos: "top center", judul: "Foto bersama setelah pelayanan", lokasi: "Taman Kampus", tanggal: "15 Desember 2026", pemotret: "Nama Anggota 2" }
];

/* Teks alt per foto (sesuai isi foto asli). Ubah di sini bila perlu. */
const ALT_FOTO = [
  "Sekelompok mahasiswa berdiskusi mengelilingi meja di ruang perpustakaan",
  "Anggota UKM berfoto bersama di ruangan berpanel kayu",
  "Foto selfie anggota UKM bersama teman-teman di area luar ruangan",
  "Anggota UKM berfoto bersama di tangga taman kampus",
  "Anggota UKM berkegiatan bersama di ruang kelas berdekorasi warna-warni"
];
PROGRAM.forEach(function (p) { p.alt = ALT_FOTO[p.foto] + " (foto program " + p.judul + ")"; });
GALERI.forEach(function (g) { g.alt = ALT_FOTO[g.foto] + " (" + g.judul + ")"; });

/* Profil tim (2 anggota) - ganti dengan data asli */
const TIM = [
  { nama: "Nama Anggota 1", nim: "00000000001", bagian: "Beranda, Tentang, Galeri, dan CSS utama", github: "https://github.com/username-anggota-1/filia-of-god" },
  { nama: "Nama Anggota 2", nim: "00000000002", bagian: "Katalog, Detail, Fitur, dan Kontak", github: "https://github.com/username-anggota-2/filia-of-god" }
];

/* ---------- Helper data ---------- */
function getProgramById(id) {
  return PROGRAM.find(function (p) { return p.id === Number(id); }) || null;
}

/* Program terkait: kategori sama dulu, lalu diisi dari program lain */
function getRelated(id, max) {
  const current = getProgramById(id);
  if (!current) return [];
  const sama = PROGRAM.filter(function (p) { return p.id !== current.id && p.kategori === current.kategori; });
  const lain = PROGRAM.filter(function (p) { return p.id !== current.id && p.kategori !== current.kategori; });
  return sama.concat(lain).slice(0, max || 3);
}
