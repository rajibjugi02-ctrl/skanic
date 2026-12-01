import type { MajorCode } from "@/lib/types";

export interface SchoolStat {
  label: string;
  value: string;
  note: string;
}

export interface FacilityItem {
  name: string;
  category: string;
  description: string;
  capacity: string;
}

export interface AchievementItem {
  title: string;
  level: string;
  year: string;
  major: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export type ExtracurricularCategory =
  | "Semua"
  | "Olahraga"
  | "Kepemimpinan"
  | "Akademik & Sosial";

export interface ExtracurricularItem {
  id: string;
  name: string;
  category: Exclude<ExtracurricularCategory, "Semua">;
  description: string;
  schedule: string;
  focus: string;
  image?: string;
  iconKey:
    | "paskibra"
    | "pramuka"
    | "rohis"
    | "english"
    | "pmr"
    | "voli"
    | "basket"
    | "futsal";
}

export interface MajorDetail {
  code: MajorCode;
  name: string;
  tagline: string;
  description: string;
  focusAreas: string[];
  toolsAndTech: string[];
  careerProspects: string[];
  highlightProject: string;
  achievements: string[];
}

export interface QuizOption {
  id: string;
  label: string;
  weights: Partial<Record<MajorCode, number>>;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: QuizOption[];
}

export type TourCategory =
  | "Semua"
  | "Teknologi"
  | "Kreatif & Media"
  | "Bengkel & TEFA"
  | "Lingkungan Sekolah";

export interface SchoolAreaItem {
  id: string;
  title: string;
  category: Exclude<TourCategory, "Semua">;
  location: string;
  description: string;
  highlights: string[];
  accentColor: "ocean" | "amber";
}

export interface StudentWorkItem {
  id: string;
  title: string;
  major: MajorCode;
  creator: string;
  year: string;
  type: "Produk TEFA" | "Karya Siswa";
  description: string;
}

export const SCHOOL_PROFILE = {
  name: "SMK Negeri 1 Ciomas",
  shortName: "SKANIC",
  npsn: "20254135",
  status: "Negeri — SMK Pusat Keunggulan (SMK PK)",
  established: "9 Mei 2007",
  accreditation: "A (Unggul)",
  studentOrgs: "OSIS & MPK",
  address:
    "Jl. Raya Laladon, Desa Laladon, Kec. Ciomas, Kab. Bogor, Jawa Barat",
  tagline: "SMK Pusat Keunggulan Berbasis Industri, Kreatif, dan Berkarakter",
  description:
    "SMK Negeri 1 Ciomas (SKANIC) berdiri sejak 9 Mei 2007 sebagai sekolah vokasi negeri berstatus SMK Pusat Keunggulan (SMK PK) di Kabupaten Bogor. Memadukan pembelajaran Teaching Factory (TEFA), kemitraan industri aktif, serta pembinaan karakter melalui organisasi siswa OSIS & MPK.",
  vision:
    "Menjadi SMK Pusat Keunggulan yang menghasilkan lulusan kompeten, berakhlak mulia, adaptif terhadap teknologi industri, dan berdaya saing global.",
  missions: [
    "Menyelenggarakan pembelajaran vokasi berbasis proyek nyata dan Teaching Factory (TEFA).",
    "Memperkuat kemitraan strategis dengan dunia usaha dan dunia industri (DUDI) untuk praktik kerja dan penyerapan lulusan.",
    "Mengembangkan ekosistem kreatif digital, broadcasting, rekayasa otomotif, serta fabrikasi pengelasan berstandar keselamatan kerja.",
    "Membentuk budaya kerja profesional, disiplin, kolaboratif, dan berkarakter melalui pembinaan OSIS, MPK, serta ekstrakurikuler.",
  ],
};

export const SCHOOL_STATS: SchoolStat[] = [
  {
    label: "Program Keahlian",
    value: "5 Jurusan",
    note: "PPLG, Animasi, BCF, TO, TPFL",
  },
  {
    label: "Status Keunggulan",
    value: "SMK PK",
    note: "SMK Pusat Keunggulan Nasional",
  },
  {
    label: "Berdiri Sejak",
    value: "9 Mei 2007",
    note: "Sekolah Vokasi Negeri Terpercaya",
  },
  {
    label: "Organisasi Siswa",
    value: "OSIS & MPK",
    note: "Aktif & 8 Ekstrakurikuler",
  },
];

export const EXTRACURRICULAR_CATEGORIES: ExtracurricularCategory[] = [
  "Semua",
  "Kepemimpinan",
  "Akademik & Sosial",
  "Olahraga",
];

export const EXTRACURRICULARS: ExtracurricularItem[] = [
  {
    id: "paskibra",
    name: "Paskibra",
    category: "Kepemimpinan",
    description:
      "Membentuk kedisiplinan, baris-berbaris, kepemimpinan, dan kesiapan bertugas pada upacara resmi sekolah maupun tingkat daerah.",
    schedule: "Selasa & Sabtu",
    focus: "Tata Upacara & LKBB Daerah",
    iconKey: "paskibra",
  },
  {
    id: "pramuka",
    name: "Pramuka",
    category: "Kepemimpinan",
    description:
      "Melatih kemandirian, kerja sama tim, kepramukaan, dan kepedulian sosial di lingkungan sekolah dan masyarakat.",
    schedule: "Rabu & Sabtu",
    focus: "Kepemimpinan & Kemandirian",
    image: "/assets/eskul/pramuka.jpg",
    iconKey: "pramuka",
  },
  {
    id: "rohis",
    name: "Rohis",
    category: "Akademik & Sosial",
    description:
      "Wadah pembinaan rohani Islam, kajian keagamaan, akhlak mulia, dan kegiatan sosial keagamaan siswa SKANIC.",
    schedule: "Sabtu",
    focus: "Kajian & Bakti Sosial",
    image: "/assets/eskul/rohis.jpg",
    iconKey: "rohis",
  },
  {
    id: "english-club",
    name: "English Club",
    category: "Akademik & Sosial",
    description:
      "Mengasah kemampuan berbicara, debat, presentasi, dan komunikasi bahasa Inggris untuk persiapan dunia kerja global.",
    schedule: "Kamis Sore",
    focus: "Public Speaking & Debate",
    iconKey: "english",
  },
  {
    id: "pmr",
    name: "PMR",
    category: "Akademik & Sosial",
    description:
      "Palang Merah Remaja yang membekali siswa keterampilan pertolongan pertama, kesehatan sekolah, dan aksi kemanusiaan.",
    schedule: "Selasa Sore",
    focus: "Pertolongan Pertama & Siaga",
    image: "/assets/eskul/pmr.jpg",
    iconKey: "pmr",
  },
  {
    id: "voli",
    name: "Voli",
    category: "Olahraga",
    description:
      "Latihan rutin teknik dasar, strategi permainan tim bola voli, serta persiapan turnamen antarpelajar.",
    schedule: "Senin & Kamis",
    focus: "Turnamen Bola Voli Pelajar",
    image: "/assets/eskul/voli.jpg",
    iconKey: "voli",
  },
  {
    id: "basket",
    name: "Basket",
    category: "Olahraga",
    description:
      "Mengembangkan ketangkasan, koordinasi tim, dan sportivitas melalui latihan serta kompetisi bola basket pelajar.",
    schedule: "Kamis & Sabtu",
    focus: "Kompetisi Basket Antarpelajar",
    iconKey: "basket",
  },
  {
    id: "futsal",
    name: "Futsal",
    category: "Olahraga",
    description:
      "Membina fisik, taktik bermain cepat, dan kekompakan tim futsal SMKN 1 Ciomas di berbagai kejuaraan.",
    schedule: "Rabu & Sabtu",
    focus: "Liga & Kejuaraan Futsal",
    iconKey: "futsal",
  },
];

export const SCHOOL_FACILITIES: FacilityItem[] = [
  {
    name: "Laboratorium & TEFA PPLG",
    category: "Teknologi",
    description:
      "Workstation pemrograman web, mobile, dan gim dengan koneksi fiber optik dan ruang kolaborasi Teaching Factory.",
    capacity: "36 Siswa / Sesi",
  },
  {
    name: "Studio & TEFA Animasi",
    category: "Kreatif",
    description:
      "Pen tablet grafis, workstation render 3D, dan ruang produksi film animasi 2D/3D berstandar industri.",
    capacity: "32 Siswa / Sesi",
  },
  {
    name: "Studio BCF",
    category: "Media",
    description:
      "Studio penyiaran TV, green screen, tata cahaya tiga titik, kamera sinema, dan ruang editing audio-visual.",
    capacity: "30 Siswa / Sesi",
  },
  {
    name: "Bengkel Praktik TO",
    category: "Rekayasa",
    description:
      "Area praktik perawatan berkala, car lift hidrolik, scanner diagnostik kelistrikan & ECU kendaraan.",
    capacity: "36 Siswa / Sesi",
  },
  {
    name: "Bengkel TPFL",
    category: "Manufaktur",
    description:
      "Bilik pengelasan SMAW, GMAW/MIG, GTAW/TIG, mesin potong logam, dan area fabrikasi berstandar K3.",
    capacity: "28 Siswa / Sesi",
  },
  {
    name: "Perpustakaan Sekolah",
    category: "Umum",
    description:
      "Koleksi buku referensi kejuruan, ruang baca nyaman, dan akses literasi digital bagi seluruh siswa.",
    capacity: "60 Pengunjung",
  },
];

export const SCHOOL_ACHIEVEMENTS: AchievementItem[] = [
  {
    title: "Juara 1 LKS Nasional Bidang Animasi",
    level: "Nasional",
    year: "2026",
    major: "Animasi",
  },
  {
    title: "Peringkat 4 Besar Tingkat ASEAN Bidang Animasi",
    level: "ASEAN",
    year: "2026",
    major: "Animasi",
  },
  {
    title: "Juara 1 Nasional Ki Hajar STEM",
    level: "Nasional",
    year: "2025",
    major: "PPLG",
  },
  {
    title: "Juara 2 Nasional KKSI & Juara 1 ANIMAKINI IKJ",
    level: "Nasional",
    year: "2025",
    major: "PPLG & Animasi",
  },
  {
    title: "Juara 2 LKS Teknik Otomotif Tingkat Kabupaten Bogor",
    level: "Kabupaten Bogor",
    year: "2026",
    major: "TO",
  },
];

export const SCHOOL_FAQS: FaqItem[] = [
  {
    question: "Kapan jadwal pelaksanaan SKANIC2027?",
    answer:
      "SKANIC2027 diselenggarakan menjelang masa pendaftaran peserta didik baru sebagai ajang pengenalan 5 program keahlian, tur lab/bengkel, dan konsultasi langsung bersama guru produktif.",
  },
  {
    question:
      "Apakah calon siswa SMP/MTs boleh mencoba fasilitas praktik saat SKANIC2027?",
    answer:
      "Ya, pengunjung dapat mengikuti sesi demo praktik terpandu di TEFA PPLG, Studio Animasi, Studio BCF, Bengkel TO, dan Bengkel TPFL.",
  },
  {
    question: "Apa keunggulan status SMK Pusat Keunggulan (SMK PK) di SMKN 1 Ciomas?",
    answer:
      "Sebagai SMK PK, SMKN 1 Ciomas menerapkan kurikulum selaras industri, Teaching Factory (TEFA) nyata, serta kemitraan erat dengan DUDI untuk magang dan penyerapan kerja.",
  },
  {
    question: "Kapan pendaftaran SPMB / PPDB 2027 dibuka?",
    answer:
      "Informasi resmi jadwal, jalur pendaftaran, dan kuota SPMB / PPDB 2027 akan diumumkan mengikuti ketetapan Dinas Pendidikan Provinsi Jawa Barat. Menu SPMB 2027 di portal ini akan aktif saat pendaftaran resmi dibuka.",
  },
  {
    question: "Apakah lulusan SMKN 1 Ciomas bisa melanjutkan kuliah?",
    answer:
      "Tentu saja. Lulusan dibekali ijazah dan sertifikat kompetensi yang mendukung jalur kerja, wirausaha, maupun melanjutkan pendidikan ke perguruan tinggi negeri dan swasta.",
  },
];

export const MAJORS_DATA: MajorDetail[] = [
  {
    code: "PPLG",
    name: "Pengembangan Perangkat Lunak dan Gim",
    tagline: "Pemrograman web, mobile, gim interaktif, dan TEFA PPLG",
    description:
      "Mempelajari rekayasa perangkat lunak secara menyeluruh mulai dari pemrograman web & mobile, pengembangan gim, UI/UX, basis data, hingga produksi proyek nyata melalui unit Teaching Factory (TEFA) PPLG.",
    focusAreas: [
      "Pemrograman Web & Aplikasi Mobile",
      "Pengembangan Gim Interaktif 2D/3D",
      "Desain Antarmuka (UI/UX) & Basis Data",
      "Produksi Proyek Industri di TEFA PPLG",
    ],
    toolsAndTech: [
      "TypeScript",
      "Next.js",
      "React",
      "Laravel",
      "PostgreSQL",
      "Unity",
      "Figma",
    ],
    careerProspects: [
      "Full-Stack Web Developer",
      "Mobile App Developer",
      "Game Programmer",
      "UI/UX Designer",
      "Quality Assurance Engineer",
    ],
    highlightProject: "Portal Layanan Digital & Gim Edukasi TEFA PPLG",
    achievements: ["Juara 1 Nasional Ki Hajar", "Juara 2 Nasional KKSI"],
  },
  {
    code: "Animasi",
    name: "Animasi",
    tagline: "Animasi 2D/3D, desain karakter, storyboarding, dan TEFA Animasi",
    description:
      "Fokus pada penguasaan seni visual digital, desain karakter orisinal, storyboarding, animasi 2D/3D, rigging, hingga rendering film animasi melalui unit Teaching Factory (TEFA) Animasi.",
    focusAreas: [
      "Animasi 2D & 3D Standar Industri",
      "Desain Karakter & Concept Art",
      "Storyboarding & Animatic",
      "Produksi Film Pendek di TEFA Animasi",
    ],
    toolsAndTech: [
      "Blender 3D",
      "Adobe Animate",
      "Clip Studio Paint",
      "After Effects",
      "Wacom Pen Tablet",
    ],
    careerProspects: [
      "2D / 3D Animator",
      "3D Modeler & Rigger",
      "Storyboard Artist",
      "Motion Graphic Designer",
      "Concept Artist",
    ],
    highlightProject: "Film Animasi Pendek Produksi TEFA Animasi",
    achievements: [
      "Juara 1 LKS Nasional",
      "4 Besar ASEAN",
      "Juara 1 ANIMAKINI IKJ",
    ],
  },
  {
    code: "BCF",
    name: "Broadcasting dan Perfilman",
    tagline: "Produksi & penyiaran TV, sinematografi, dan editing audio-visual",
    description:
      "Membekali siswa dengan kompetensi produksi program televisi, siaran langsung, sinematografi, penyutradaraan, penulisan naskah, tata kamera, tata cahaya, dan editing audio-visual.",
    focusAreas: [
      "Produksi & Penyiaran Program TV",
      "Sinematografi & Tata Kamera",
      "Penyutradaraan & Penulisan Naskah",
      "Editing Audio-Visual & Color Grading",
    ],
    toolsAndTech: [
      "Cinema Camera",
      "DaVinci Resolve",
      "Premiere Pro",
      "OBS Studio",
      "Audio Mixer",
    ],
    careerProspects: [
      "Director of Photography",
      "Video Editor & Colorist",
      "Broadcast Technician",
      "Content Producer",
      "Sound Designer",
    ],
    highlightProject: "Program Siaran Live & Film Dokumenter Sekolah",
    achievements: ["Finalis Festival Film Pendek Pelajar Jawa Barat"],
  },
  {
    code: "TO",
    name: "Teknik Otomotif",
    tagline: "Perawatan, perbaikan, dan diagnosa mesin & kelistrikan kendaraan",
    description:
      "Mendalami perawatan berkala, perbaikan, serta diagnosa sistem mesin dan kelistrikan kendaraan bermotor modern menggunakan peralatan bengkel standar industri.",
    focusAreas: [
      "Perawatan & Perbaikan Mesin Kendaraan",
      "Diagnosa Kelistrikan & Sistem Injeksi ECU",
      "Sistem Rem, Suspensi & Transmisi",
      "Keselamatan Kerja & Layanan Bengkel",
    ],
    toolsAndTech: [
      "Diagnostic Scanner ECU",
      "Car Lift Hidrolik",
      "Multimeter Digital",
      "Engine Stand",
    ],
    careerProspects: [
      "Teknisi Bengkel Resmi (ATPM)",
      "Spesialis Diagnostik & Kelistrikan",
      "Service Advisor Otomotif",
      "Wirausaha Bengkel Mandiri",
    ],
    highlightProject: "Layanan Servis Berkala & Diagnosa Mesin Kendaraan",
    achievements: ["Juara 2 LKS Tingkat Kabupaten Bogor"],
  },
  {
    code: "TPFL",
    name: "Teknik Pengelasan dan Fabrikasi Logam",
    tagline: "Perancangan, pemotongan, pengelasan, dan fabrikasi logam industri",
    description:
      "Mempelajari perancangan gambar teknik, pemotongan material presisi, teknik pengelasan (welding) SMAW/MIG/TIG, hingga fabrikasi konstruksi logam berstandar industri dan keselamatan K3.",
    focusAreas: [
      "Perancangan & Gambar Teknik Konstruksi",
      "Pemotongan & Pembentukan Material Logam",
      "Pengelasan SMAW, MIG/MAG, dan TIG",
      "Fabrikasi Logam & Pengujian Kualitas Las",
    ],
    toolsAndTech: [
      "Mesin Las SMAW",
      "Mesin Las MIG/MAG",
      "Mesin Las TIG",
      "Alat Potong & Ukur Presisi",
    ],
    careerProspects: [
      "Certified Welder Industri",
      "Fabrikator Konstruksi Logam",
      "Welding Inspector Junior",
      "Teknisi Manufaktur & Galangan",
    ],
    highlightProject: "Fabrikasi Konstruksi Baja & Furnitur Logam Presisi",
    achievements: ["Sertifikasi Kompetensi Pengelasan Standar Industri"],
  },
];

export const INTEREST_QUIZ: QuizQuestion[] = [
  {
    id: 1,
    question:
      "Sekolah akan mengadakan acara pentas seni besar. Jika kamu diminta memilih peran di balik layar tanpa harus tampil di panggung, peran mana yang paling membuatmu tertantang?",
    options: [
      {
        id: "q1-a",
        label: "Membangun sistem tiket QR dan web jadwal acara real-time agar antrean tertib",
        weights: { PPLG: 3, BCF: 1 },
      },
      {
        id: "q1-b",
        label: "Merancang karakter maskot acara dan motion visual untuk layar panggung utama",
        weights: { Animasi: 3, PPLG: 1 },
      },
      {
        id: "q1-c",
        label: "Mengatur multi-kamera siaran langsung, tata cahaya, dan rekaman dokumenter",
        weights: { BCF: 3, Animasi: 1 },
      },
      {
        id: "q1-d",
        label: "Memastikan genset, jalur kelistrikan cadangan, dan kendaraan logistik bekerja tanpa kendala",
        weights: { TO: 3, TPFL: 1 },
      },
      {
        id: "q1-e",
        label: "Merancang dan merakit rangka struktur gerbang besi serta dudukan panggung yang kokoh",
        weights: { TPFL: 3, TO: 1 },
      },
    ],
  },
  {
    id: 2,
    question:
      "Ketika menemukan sesuatu yang rusak atau tidak berfungsi di rumah, apa reaksi spontan yang paling menggambarkan dirimu?",
    options: [
      {
        id: "q2-a",
        label: "Mencari pola kesalahan sistemnya di aplikasi atau pengaturan perangkat hingga ketemu akar masalahnya",
        weights: { PPLG: 3 },
      },
      {
        id: "q2-b",
        label: "Memperhatikan proporsi bentuk dan tampilannya, lalu membayangkan bagaimana memperindah desainnya",
        weights: { Animasi: 3, BCF: 1 },
      },
      {
        id: "q2-c",
        label: "Mendokumentasikan prosesnya atau mencari tutorial video yang jelas untuk dipelajari langkah demi langkah",
        weights: { BCF: 3 },
      },
      {
        id: "q2-d",
        label: "Mengambil obeng atau kunci pas untuk membongkar, mengecek komponen mekanis, dan merakitnya kembali",
        weights: { TO: 3, TPFL: 1 },
      },
      {
        id: "q2-e",
        label: "Mengukur bagian yang patah, menyiapkan material penguat, lalu menyambungnya agar kembali presisi",
        weights: { TPFL: 3, TO: 1 },
      },
    ],
  },
  {
    id: 3,
    question:
      "Dalam sebuah proyek kelompok berdurasi 2 minggu, kontribusi seperti apa yang membuatmu merasa paling puas di hari terakhir?",
    options: [
      {
        id: "q3-a",
        label: "Fitur aplikasi berjalan mulus tanpa bug saat diuji coba oleh pengguna langsung",
        weights: { PPLG: 3 },
      },
      {
        id: "q3-b",
        label: "Adegan visual bergerak halus dengan ekspresi karakter yang terasa hidup",
        weights: { Animasi: 3 },
      },
      {
        id: "q3-c",
        label: "Hasil video berpadu sempurna dengan audio jernih, ritme editing, dan pesan cerita yang kuat",
        weights: { BCF: 3 },
      },
      {
        id: "q3-d",
        label: "Mesin yang tadinya bermasalah kembali menyala halus dengan performa optimal",
        weights: { TO: 3 },
      },
      {
        id: "q3-e",
        label: "Produk fisik berbahan logam selesai terakit rapi, simetris, dan lolos uji ketahanan beban",
        weights: { TPFL: 3 },
      },
    ],
  },
  {
    id: 4,
    question:
      "Jika kamu diberi anggaran penuh untuk mengisi satu sudut ruang kerja impianmu, peralatan apa yang paling utama kamu pilih?",
    options: [
      {
        id: "q4-a",
        label: "Monitor ganda beresolusi tajam, keyboard mekanikal, dan server mini untuk eksperimen software",
        weights: { PPLG: 3 },
      },
      {
        id: "q4-b",
        label: "Pen display grafis sensitif tekanan, workstation render cepat, dan koleksi buku referensi seni",
        weights: { Animasi: 3 },
      },
      {
        id: "q4-c",
        label: "Kamera mirrorless lensa prime, mikrofon kondensor, lampu studio, dan panel audio",
        weights: { BCF: 3 },
      },
      {
        id: "q4-d",
        label: "Toolbox lengkap kunci momen, scanner diagnostik elektronik, dan alat ukur kelistrikan presisi",
        weights: { TO: 3 },
      },
      {
        id: "q4-e",
        label: "Mesin las inverter presisi, gerinda, jangka sorong digital, dan perlengkapan safety K3 lengkap",
        weights: { TPFL: 3 },
      },
    ],
  },
  {
    id: 5,
    question:
      "Saat deadline sudah dekat dan muncul kendala mendadak di tengah pengerjaan, pendekatan mana yang paling alami kamu lakukan?",
    options: [
      {
        id: "q5-a",
        label: "Memecah masalah besar menjadi bagian logika kecil lalu mengujinya satu per satu secara sistematis",
        weights: { PPLG: 3 },
      },
      {
        id: "q5-b",
        label: "Menyederhanakan detail aset visual agar tetap estetik dan selesai tepat waktu",
        weights: { Animasi: 3, BCF: 1 },
      },
      {
        id: "q5-c",
        label: "Mengubah rencana sudut pengambilan gambar atau transisi editing agar alur cerita tetap terjaga",
        weights: { BCF: 3, Animasi: 1 },
      },
      {
        id: "q5-d",
        label: "Mengecek alur kerja mesin dari sumber tenaga hingga komponen penggerak dengan checklist",
        weights: { TO: 3 },
      },
      {
        id: "q5-e",
        label: "Memastikan ulang ukuran, sudut potongan, dan kekuatan sambungan sesuai gambar kerja teknik",
        weights: { TPFL: 3 },
      },
    ],
  },
  {
    id: 6,
    question:
      "Jenis tantangan harian seperti apa yang tidak akan membuatmu cepat bosan jika dilakukan terus-menerus?",
    options: [
      {
        id: "q6-a",
        label: "Memecahkan teka-teki logika dan mempelajari teknologi bahasa pemrograman baru",
        weights: { PPLG: 3 },
      },
      {
        id: "q6-b",
        label: "Mengeksplorasi gaya ilustrasi, komposisi warna, dan gerakan karakter yang unik",
        weights: { Animasi: 3 },
      },
      {
        id: "q6-c",
        label: "Mencari sudut pandang bercerita yang menyentuh emosi penonton lewat visual dan suara",
        weights: { BCF: 3 },
      },
      {
        id: "q6-d",
        label: "Menganalisis gejala kerusakan mesin dan merawat sistem kendaraan modern",
        weights: { TO: 3 },
      },
      {
        id: "q6-e",
        label: "Mengubah lembaran dan pipa logam mentah menjadi konstruksi fungsional yang presisi",
        weights: { TPFL: 3 },
      },
    ],
  },
  {
    id: 7,
    question:
      "Bayangkan 5 tahun lagi kamu diwawancarai tentang karya terbaikmu. Kalimat mana yang paling ingin kamu ucapkan?",
    options: [
      {
        id: "q7-a",
        label: "Aplikasi yang saya bangun kini dipakai ribuan orang untuk mempermudah aktivitas harian.",
        weights: { PPLG: 3 },
      },
      {
        id: "q7-b",
        label: "Film animasi dan aset 3D buatan tim kami berhasil tayang di festival kreatif internasional.",
        weights: { Animasi: 3 },
      },
      {
        id: "q7-c",
        label: "Program dokumenter dan produksi video yang saya arahkan menginspirasi banyak penonton.",
        weights: { BCF: 3 },
      },
      {
        id: "q7-d",
        label: "Saya dipercaya menangani sistem mesin dan kelistrikan kendaraan berteknologi tinggi.",
        weights: { TO: 3 },
      },
      {
        id: "q7-e",
        label: "Konstruksi fabrikasi logam hasil rancangan tim kami berdiri kokoh di proyek industri nasional.",
        weights: { TPFL: 3 },
      },
    ],
  },
];

export const TOUR_CATEGORIES: TourCategory[] = [
  "Semua",
  "Teknologi",
  "Kreatif & Media",
  "Bengkel & TEFA",
  "Lingkungan Sekolah",
];

export const SCHOOL_AREAS: SchoolAreaItem[] = [
  {
    id: "tefa-pplg",
    title: "Laboratorium & TEFA PPLG",
    category: "Teknologi",
    location: "Lantai 2",
    description:
      "Ruang praktik pemrograman web, mobile, dan gim dengan workstation spesifikasi tinggi serta area produksi proyek Teaching Factory PPLG.",
    highlights: ["36 Unit PC Workstation", "Layar Proyektor Interaktif", "Unit TEFA PPLG"],
    accentColor: "ocean",
  },
  {
    id: "tefa-animasi",
    title: "Studio & TEFA Animasi",
    category: "Kreatif & Media",
    location: "Lantai 1",
    description:
      "Studio kreatif dilengkapi pen tablet grafis dan workstation render 3D untuk produksi film pendek dan proyek Teaching Factory Animasi.",
    highlights: ["Pen Tablet Grafis", "Workstation Render 3D", "Unit TEFA Animasi"],
    accentColor: "amber",
  },
  {
    id: "studio-bcf",
    title: "Studio BCF",
    category: "Kreatif & Media",
    location: "Lantai 2",
    description:
      "Studio Broadcasting dan Perfilman dengan dinding peredam suara, green screen, tata cahaya tiga titik, serta ruang kontrol siaran dan editing.",
    highlights: ["Green Screen Studio", "Ruang Kontrol Siaran", "Editing Audio-Visual"],
    accentColor: "ocean",
  },
  {
    id: "bengkel-to",
    title: "Bengkel Praktik TO",
    category: "Bengkel & TEFA",
    location: "Lantai 1",
    description:
      "Bengkel praktik Teknik Otomotif berstandar keselamatan industri untuk perawatan berkala, perbaikan mesin, dan diagnosa kelistrikan kendaraan.",
    highlights: ["Car Lift Hidrolik", "Scanner Diagnostik ECU", "Area Perawatan Mesin"],
    accentColor: "amber",
  },
  {
    id: "bengkel-tpfl",
    title: "Bengkel TPFL",
    category: "Bengkel & TEFA",
    location: "Area Bengkel",
    description:
      "Bengkel Teknik Pengelasan dan Fabrikasi Logam dengan bilik las individual, mesin SMAW/MIG/TIG, dan area pemotongan fabrikasi standar K3.",
    highlights: ["12 Bilik Las K3", "Mesin Las SMAW, MIG, TIG", "Area Fabrikasi Logam"],
    accentColor: "ocean",
  },
  {
    id: "perpustakaan",
    title: "Perpustakaan Sekolah",
    category: "Lingkungan Sekolah",
    location: "Area Utama Kampus",
    description:
      "Ruang literasi yang tenang dengan koleksi buku pelajaran, referensi kejuruan, serta akses komputer untuk mendukung riset tugas siswa.",
    highlights: ["Referensi Kejuruan", "Pojok Baca Nyaman", "Akses Literasi Digital"],
    accentColor: "amber",
  },
  {
    id: "area-lapangan",
    title: "Area Lapangan & Kegiatan Ekstrakurikuler",
    category: "Lingkungan Sekolah",
    location: "Area Lapangan Sekolah",
    description:
      "Lapangan serbaguna yang luas dan asri untuk upacara, kegiatan OSIS & MPK, latihan Paskibra, Pramuka, Voli, Basket, dan Futsal.",
    highlights: ["Lapangan Serbaguna", "Kegiatan OSIS & MPK", "Pusat 8 Ekstrakurikuler"],
    accentColor: "ocean",
  },
];

export const STUDENT_WORKS: StudentWorkItem[] = [
  {
    id: "work-1",
    title: "Aplikasi Layanan Akademik & Gim Edukasi",
    major: "PPLG",
    creator: "Tim TEFA PPLG",
    year: "2026",
    type: "Produk TEFA",
    description:
      "Pengembangan aplikasi web, mobile, dan gim edukasi interaktif karya siswa PPLG peraih prestasi nasional.",
  },
  {
    id: "work-2",
    title: "Film Animasi 3D: Penjaga Hutan Salak",
    major: "Animasi",
    creator: "Tim TEFA Animasi",
    year: "2026",
    type: "Produk TEFA",
    description:
      "Animasi 3D dengan desain karakter orisinal dan storyboarding profesional dari studio juara LKS Nasional.",
  },
  {
    id: "work-3",
    title: "Program Siaran & Dokumenter Profil Lokal",
    major: "BCF",
    creator: "Tim Produksi BCF",
    year: "2026",
    type: "Karya Siswa",
    description:
      "Liputan dokumenter dan siaran studio hasil kolaborasi tim sinematografi, tata suara, dan editing audio-visual.",
  },
  {
    id: "work-4",
    title: "Unit Layanan Perawatan & Diagnosa Kendaraan",
    major: "TO",
    creator: "Tim Bengkel Praktik TO",
    year: "2026",
    type: "Produk TEFA",
    description:
      "Layanan pengecekan kelistrikan dan perawatan berkala mesin kendaraan di bawah supervisi guru produktif.",
  },
  {
    id: "work-5",
    title: "Fabrikasi Rak Besi & Meja Kerja Industri",
    major: "TPFL",
    creator: "Tim Bengkel TPFL",
    year: "2026",
    type: "Produk TEFA",
    description:
      "Produk fabrikasi logam presisi hasil perancangan, pemotongan, dan pengelasan standar industri.",
  },
  {
    id: "work-6",
    title: "Portal Interaktif OSIS & MPK SKANIC",
    major: "PPLG",
    creator: "Kolaborasi PPLG & OSIS",
    year: "2025",
    type: "Karya Siswa",
    description:
      "Sistem informasi kegiatan siswa dan dokumentasi ekstrakurikuler SMKN 1 Ciomas.",
  },
];
