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
  slogan: "Bersahabat dalam kasih, berkembang dalam hal berbahasa inggris.",
  alamat: "Sekretariat UKM Filia of God, Gedung Kemahasiswaan teologi Lt. 2, Kampus dua IAKN Tarutung",
  instagram: "filiaofgod_",
  wa: "082259318543"
};

const KATEGORI = ["Ibadah", "english club", "soft skill", "spiritual development"];

const PILAR = [
  {
    ikon: "heart",
    judul: "Kasih persaudaraan,learning english together",
    teks: "Filia berarti kasih persaudaraan. Setiap mahasiswa disambut sebagai sahabat, apa pun latar belakangnya."
  },
  {
    ikon: "book",
    judul: "Bertumbuh dalam iman dan berkembang dalam bidang bahasa inggris",
    teks: "Ibadah,belajar, dan berlatih public speaking,soft skill dan spiritual development membantu anggota tetap berkembang di tengah kesibukan kuliah."
  },
  {
    ikon: "hands",
    judul: "Melayani sesama untuk berkembang",
    teks: "mengembangkan soft skill, spiritual development, dan kegiatan english club menjadi tempat mental dan pengembangan diri diwujudkan lewat tindakan."
  }
];

/* Program kerja / pelayanan pengembangan diri (8 item) */
const PROGRAM = [
  {
    id: 1,
    judul: "English Club(I Can Speak English)",
    kategori: "Pengembangan Diri & Bahasa",
    ringkas: "Kelas Latihan speaking bahasa Inggris gratis dan santai untuk seluruh mahasiswa.",
    deskripsi: "English Club merupakan program kelas bahasa inggris gratis bagi mahasiswa IAKN Tarutung yang berfokus pada praktik berbicara (speaking), permainan interaktif,serta peningkatan rasa percaya diri berkomunikasi dalam bahasa Inggris tanpa takut salah.",
    jadwal: "Setiap Jumat / Sabtu, 14.00 - 16.00 WIB",
    lokasi: "Lingkungan kampus IAKN Tarutung",
    penanggungjawab: "Divisi Pengembangan Diri & Bahasa",
    foto: 0,
    alt: "Mahasiswa anggota UKM Filia of God mengikuti sesi latihan berbicara di kelas English Club",
    tujuan: ["Melatih keberanian dan kelancaran mahasiswa berbicara bahasa Inggris secara aktif","Menyediakan wadah belajar bahasa asing yang santai,suportif,dan gratis bagi mahasiswa lintas prodi","Mempersiapkan mahasiswa menghadapi kegiatan akademik maupun seminar internasional kampus"]
  },
  {
    id: 2,
    judul: "Persekutuan Doa Pagi",
    kategori: "Ibadah",
    ringkas: "Doa singkat sebelum kuliah, untuk memulai hari dengan tenang.",
    deskripsi: "Selama 30 menit, anggota berkumpul untuk membaca satu perikop, berdoa bagi pergumulan masing-masing, dan mendoakan kampus. Suasananya santai dan terbuka bagi siapa saja yang ingin ikut.",
    jadwal: "Selasa dan Kamis, 06.30 - 07.00 WIB",
    lokasi: "Ruang Doa Gedung Kemahasiswaan",
    penanggungjawab: "Divisi Ibadah",
    foto: 1,
    alt: "Sekelompok mahasiswa berkumpul untuk doa pagi bersama",
    tujuan: ["Memulai hari dengan doa", "Saling menguatkan dalam pergumulan", "Mendoakan kampus dan dosen"]
  },
  {
    id: 3,
    judul: "Kelompok Tumbuh Bersama",
    kategori: "Pelatihan",
    ringkas: "Kelompok kecil untuk belajar Alkitab dan berbagi hidup secara akrab.",
    deskripsi: "Satu kelompok terdiri dari 6 sampai 8 mahasiswa dengan satu pendamping senior. Setiap pekan kelompok membahas satu topik Alkitab, berbagi cerita, dan saling mendoakan. Kelompok kecil membuat tiap anggota lebih mudah didengar.",
    jadwal: "Setiap Rabu, 15.30 - 17.00 WIB",
    lokasi: "Ruang Diskusi Perpustakaan",
    penanggungjawab: "Divisi Pembinaan",
    foto: 2,
    alt: "Mahasiswa duduk melingkar dalam diskusi kelompok kecil",
    tujuan: ["Memahami Alkitab secara praktis", "Membangun persahabatan yang dalam", "Melatih kepemimpinan pendamping"]
  },
  {
    id: 4,
    judul: "Pelatihan Musik dan Worship",
    kategori: "Musik",
    ringkas: "Belajar vokal, gitar, keyboard, dan drum untuk melayani dalam ibadah.",
    deskripsi: "Pelatihan ini terbuka untuk pemula. Peserta belajar teknik dasar alat musik, kerja sama tim band, dan sikap hati dalam memimpin pujian. Di akhir pelatihan, peserta berkesempatan melayani dalam ibadah raya.",
    jadwal: "Setiap Sabtu, 10.00 - 12.00 WIB",
    lokasi: "Studio Musik Kampus",
    penanggungjawab: "Divisi Musik",
    foto: 3,
    alt: "Anggota tim musik berlatih alat musik bersama di studio",
    tujuan: ["Menambah pelayan musik baru", "Meningkatkan kualitas ibadah", "Menyalurkan bakat mahasiswa"]
  },
  {
    id: 5,
    judul: "Paduan Suara Filia Choir",
    kategori: "Musik",
    ringkas: "Paduan suara UKM yang tampil dalam ibadah dan acara natal kampus.",
    deskripsi: "Filia Choir berlatih rutin dan tampil pada ibadah, perayaan Natal, dan undangan gereja mitra. Tidak ada seleksi khusus; yang dibutuhkan hanya komitmen hadir latihan dan kemauan belajar.",
    jadwal: "Setiap Senin, 17.00 - 18.30 WIB",
    lokasi: "Aula Kemahasiswaan",
    penanggungjawab: "Divisi Musik",
    foto: 4,
    alt: "Paduan suara mahasiswa berdiri berbaris saat bernyanyi",
    tujuan: ["Melayani lewat nyanyian", "Melatih harmoni dan disiplin", "Mengisi acara Natal kampus"]
  },
  {
    id: 6,
    judul: "Bakti Sosial Panti Asuhan",
    kategori: "Sosial",
    ringkas: "Kunjungan, bermain, dan berbagi kebutuhan pokok bersama anak-anak panti.",
    deskripsi: "Setiap semester anggota mengumpulkan dana dan donasi barang, lalu mengunjungi panti asuhan mitra. Acara berisi permainan, belajar bersama, dan penyerahan bantuan. Anggota juga menjaga hubungan dengan panti di luar hari kunjungan.",
    jadwal: "Satu kali per semester, hari Minggu",
    lokasi: "Panti Asuhan mitra (diumumkan sebelum acara)",
    penanggungjawab: "Divisi Sosial",
    foto: 1,
    alt: "Mahasiswa dan anak-anak panti asuhan berfoto bersama setelah kegiatan",
    tujuan: ["Berbagi dengan yang membutuhkan", "Menumbuhkan kepedulian anggota", "Menjalin hubungan jangka panjang dengan panti"]
  },
  {
    id: 7,
    judul: "Retret dan Camp Tahunan",
    kategori: "Pelatihan",
    ringkas: "Tiga hari di luar kota untuk istirahat, belajar, dan mengenal satu sama lain.",
    deskripsi: "Retret diadakan setiap awal tahun ajaran. Isi acaranya sesi firman, permainan tim, malam api unggun, dan waktu pribadi untuk berdoa. Peserta membayar iuran terjangkau dan ada subsidi bagi yang membutuhkan.",
    jadwal: "Satu kali per tahun, 3 hari 2 malam",
    lokasi: "Villa pegunungan (ditentukan panitia)",
    penanggungjawab: "Panitia Retret",
    foto: 2,
    alt: "Peserta retret berkumpul di area terbuka saat kegiatan kelompok",
    tujuan: ["Memperdalam iman dan persahabatan", "Menyambut angkatan baru", "Menyusun arah kegiatan setahun"]
  },
  {
    id: 8,
    judul: "Dapur Berbagi",
    kategori: "Sosial",
    ringkas: "Membagikan makanan gratis untuk mahasiswa dan warga sekitar kampus.",
    deskripsi: "Anggota memasak dan mengemas makanan sederhana, lalu membagikannya di sekitar kampus. Kegiatan ini terbuka untuk siapa saja, tanpa memandang agama, dan dibiayai dari kas UKM serta donasi sukarela.",
    jadwal: "Dua kali per bulan, Jumat, 11.00 - 13.00 WIB",
    lokasi: "Halaman Gedung Kemahasiswaan",
    penanggungjawab: "Divisi Sosial",
    foto: 0,
    alt: "Anggota UKM membagikan paket makanan kepada warga di halaman kampus",
    tujuan: ["Meringankan beban mahasiswa perantau", "Melayani warga sekitar", "Melatih kerja tim dan kebersihan pangan"]
  }
];

/* Id program unggulan untuk beranda (3 item) */
const PROGRAM_UNGGULAN = [1, 4, 6];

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
