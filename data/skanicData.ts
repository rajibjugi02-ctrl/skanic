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
  established: "2008",
  accreditation: "A (Unggul)",
  studentOrgs: "OSIS & MPK",
  address:
    "Jl. Raya Laladon, Desa Laladon, Kec. Ciomas, Kab. Bogor, Jawa Barat",
  tagline: "SMK Pusat Keunggulan Berbasis Industri, Kreatif, dan Berkarakter",
  description:
    "SMK Negeri 1 Ciomas (SKANIC) berdiri sejak tahun 2008 sebagai sekolah vokasi negeri berstatus SMK Pusat Keunggulan (SMK PK) di Kabupaten Bogor. Memadukan pembelajaran Teaching Factory (TEFA), kemitraan industri aktif, serta pembinaan karakter melalui organisasi siswa OSIS & MPK.",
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
    value: "2008",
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
    schedule: "Rabu & Sabtu",
    focus: "Tata Upacara & LKBB Daerah",
    iconKey: "paskibra",
  },
  {
    id: "pramuka",
    name: "Pramuka",
    category: "Kepemimpinan",
    description:
      "Melatih kemandirian, kerja sama tim, kepramukaan, dan kepedulian sosial di lingkungan sekolah dan masyarakat.",
    schedule: "Jumat Sore",
    focus: "Kepemimpinan & Kemandirian",
    iconKey: "pramuka",
  },
  {
    id: "rohis",
    name: "Rohis",
    category: "Akademik & Sosial",
    description:
      "Wadah pembinaan rohani Islam, kajian keagamaan, akhlak mulia, dan kegiatan sosial keagamaan siswa SKANIC.",
    schedule: "Jumat Siang",
    focus: "Kajian & Bakti Sosial",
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
    iconKey: "voli",
  },
  {
    id: "basket",
    name: "Basket",
    category: "Olahraga",
    description:
      "Mengembangkan ketangkasan, koordinasi tim, dan sportivitas melalui latihan serta kompetisi bola basket pelajar.",
    schedule: "Selasa & Jumat",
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
    question: "Kapan jadwal pelaksanaan SKANIC Open House 2027?",
    answer:
      "SKANIC Open House 2027 diselenggarakan menjelang masa pendaftaran peserta didik baru sebagai ajang pengenalan 5 program keahlian, tur lab/bengkel, dan konsultasi langsung bersama guru produktif.",
  },
  {
    question:
      "Apakah calon siswa SMP/MTs boleh mencoba fasilitas praktik saat Open House?",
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
    question: "Aktivitas apa yang paling membuatmu bersemangat saat waktu luang?",
    options: [
      {
        id: "q1-a",
        label: "Membuat website, aplikasi mobile, atau mencoba logika gim",
        weights: { PPLG: 3 },
      },
      {
        id: "q1-b",
        label: "Menggambar ilustrasi digital, desain karakter, atau membuat model 3D",
        weights: { Animasi: 3 },
      },
      {
        id: "q1-c",
        label: "Merekam video, mengedit film pendek, atau membuat konten siaran",
        weights: { BCF: 3 },
      },
      {
        id: "q1-d",
        label: "Membongkar-pasang mesin, motor, atau mengecek kelistrikan kendaraan",
        weights: { TO: 3 },
      },
      {
        id: "q1-e",
        label: "Merancang konstruksi, memotong material, dan merakit produk logam",
        weights: { TPFL: 3 },
      },
    ],
  },
  {
    id: 2,
    question: "Proyek tugas sekolah seperti apa yang paling kamu nikmati?",
    options: [
      {
        id: "q2-a",
        label: "Membangun prototipe aplikasi atau gim edukasi interaktif",
        weights: { PPLG: 3, Animasi: 1 },
      },
      {
        id: "q2-b",
        label: "Membuat storyboard, komik, atau video gerak animasi",
        weights: { Animasi: 3, BCF: 1 },
      },
      {
        id: "q2-c",
        label: "Menjadi kameramen, sutradara, atau editor video dokumentasi acara",
        weights: { BCF: 3 },
      },
      {
        id: "q2-d",
        label: "Mendiagnosa kerusakan mesin mekanis lalu memperbaikinya",
        weights: { TO: 3, TPFL: 1 },
      },
      {
        id: "q2-e",
        label: "Mengukur bahan dengan presisi dan mengelas rangka agar kokoh",
        weights: { TPFL: 3, TO: 1 },
      },
    ],
  },
  {
    id: 3,
    question: "Lingkungan kerja masa depan mana yang paling sesuai dengan dirimu?",
    options: [
      {
        id: "q3-a",
        label: "Perusahaan teknologi, startup digital, atau studio gim",
        weights: { PPLG: 3 },
      },
      {
        id: "q3-b",
        label: "Studio animasi kreatif, rumah produksi CGI, atau agensi visual",
        weights: { Animasi: 3 },
      },
      {
        id: "q3-c",
        label: "Stasiun TV, rumah produksi film, atau tim media broadcasting",
        weights: { BCF: 3 },
      },
      {
        id: "q3-d",
        label: "Bengkel resmi otomotif modern atau industri perakitan kendaraan",
        weights: { TO: 3 },
      },
      {
        id: "q3-e",
        label: "Industri fabrikasi logam, konstruksi baja, atau rekayasa teknik",
        weights: { TPFL: 3 },
      },
    ],
  },
  {
    id: 4,
    question: "Keahlian apa yang paling ingin kamu kuasai dalam 3 tahun ke depan?",
    options: [
      {
        id: "q4-a",
        label: "Membangun aplikasi web/mobile dan gim dari nol hingga rilis",
        weights: { PPLG: 3 },
      },
      {
        id: "q4-b",
        label: "Menguasai animasi 2D/3D, desain karakter, dan storyboarding",
        weights: { Animasi: 3 },
      },
      {
        id: "q4-c",
        label: "Mengoperasikan kamera cinema, tata cahaya studio, dan editing audio-visual",
        weights: { BCF: 3 },
      },
      {
        id: "q4-d",
        label: "Mendiagnosa kelistrikan & sistem injeksi mesin kendaraan modern",
        weights: { TO: 3 },
      },
      {
        id: "q4-e",
        label: "Menguasai teknik pengelasan dan fabrikasi logam standar industri",
        weights: { TPFL: 3 },
      },
    ],
  },
  {
    id: 5,
    question: "Saat menghadapi masalah teknis, bagaimana caramu menyelesaikannya?",
    options: [
      {
        id: "q5-a",
        label: "Menelusuri alur logika kode langkah demi langkah hingga tuntas",
        weights: { PPLG: 3 },
      },
      {
        id: "q5-b",
        label: "Menyempurnakan detail visual dan gerakan agar cerita lebih hidup",
        weights: { Animasi: 2, BCF: 1 },
      },
      {
        id: "q5-c",
        label: "Menyesuaikan sudut kamera, pencahayaan, dan alur editing",
        weights: { BCF: 3 },
      },
      {
        id: "q5-d",
        label: "Memeriksa komponen mesin dan kelistrikan secara sistematis",
        weights: { TO: 3 },
      },
      {
        id: "q5-e",
        label: "Menguji ketepatan ukuran, potongan, dan kekuatan sambungan las",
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
