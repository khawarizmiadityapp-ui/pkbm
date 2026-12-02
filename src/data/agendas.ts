export type AgendaCategory = 'Webinar' | 'Edukasi' | 'Olahraga' | 'Lainnya';

export type AgendaStatus = 'upcoming' | 'completed';

export interface AgendaItem {
  id: string;
  slug: string;
  category: AgendaCategory;
  badgeLabel?: string;
  status: AgendaStatus;
  isFree?: boolean;
  title: string;
  description: string;
  dateLabel: string;
  timeLabel: string;
  modeLabel: 'Offline' | 'Online' | 'Hybrid';
  location: string;
  organizer: string;
  feeLabel: string;
  statusNote: string;
  actionLabel: string;
  poster: string;
  posterAlt: string;
  detailPoster?: string;
  documentationImage?: string;
  documentationCaption?: string;
  heroBadge?: string;
  heroTitle?: string;
  breadcrumbLabel?: string;
  infoScheduleLabel?: string;
  infoLocationLabel?: string;
  contentHeading?: string;
  paragraphs?: string[];
  highlights?: string[];
}

export interface AgendaFilterOption {
  value: 'ALL' | AgendaCategory;
  label: string;
}

export const AGENDA_FILTERS: AgendaFilterOption[] = [
  { value: 'ALL', label: 'Semua' },
  { value: 'Webinar', label: 'Webinar' },
  { value: 'Edukasi', label: 'Edukasi' },
  { value: 'Olahraga', label: 'Olahraga' },
  { value: 'Lainnya', label: 'Lainnya' },
];

export const AGENDA_CATEGORY_BADGES: Record<AgendaCategory, string> = {
  Edukasi: 'bg-[#F97316] text-white',
  Olahraga: 'bg-[#10B981] text-white',
  Webinar: 'bg-[#0284C7] text-white',
  Lainnya: 'bg-[#E9A820] text-white',
};

export const AGENDAS: AgendaItem[] = [
  {
    id: 'agenda-1',
    slug: 'tka-2026-paket-c',
    category: 'Edukasi',
    badgeLabel: 'ASESMEN',
    status: 'completed',
    title: 'Tes Kemampuan Akademik (TKA) 2026 Paket C',
    description:
      'Pelaksanaan Tes Kemampuan Akademik bagi warga belajar Paket C sebagai persiapan evaluasi akhir pendidikan.',
    dateLabel: '31 Okt 2026',
    timeLabel: '07:00 - 12:00 WIB',
    modeLabel: 'Offline',
    location: 'SMP Negeri 17 Kota Bandung (Jl. Pacuan Kuda, Sukamiskin, Kec. Arcamanik, Kota Bandung)',
    organizer: 'PKBM',
    feeLabel: 'Gratis untuk Warga Belajar',
    statusNote: 'Status: Selesai diuji',
    actionLabel: 'Rincian Informasi',
    poster: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1200&q=80',
    detailPoster: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1400&q=80',
    posterAlt: 'Suasana pelaksanaan Tes Kemampuan Akademik (TKA) 2026 Paket C PKBM',
    documentationImage: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80',
    documentationCaption: 'Pendampingan warga belajar Paket C sebelum memasuki sesi ujian asesmen akademik.',
    contentHeading: 'Persiapan & Pelaksanaan Tes Kemampuan Akademik (TKA) 2026',
    paragraphs: [
      'PKBM menyelenggarakan Tes Kemampuan Akademik (TKA) 2026 bagi seluruh warga belajar Program Paket C sebagai bagian dari pemetaan capaian kompetensi akademik dan persiapan evaluasi akhir.',
      'Kegiatan berlangsung tertib di ruang ujian terstandar dengan pendampingan langsung oleh panitia dan tenaga pendidik PKBM. Materi asesmen mencakup literasi membaca, penalaran matematika, serta pemahaman lintas mata pelajaran sesuai peminatan masing-masing peserta.',
      'Hasil TKA digunakan sebagai bahan evaluasi belajar mandiri dan pembekalan intensif agar setiap warga belajar siap menghadapi ujian akhir maupun seleksi masuk perguruan tinggi.',
    ],
    highlights: [
      'Peserta wajib membawa kartu ujian dan alat tulis pribadi minimal 30 menit sebelum sesi dimulai.',
      'Tersedia sesi konsultasi hasil tryout dan pemetaan nilai bersama tenaga pendidik PKBM.',
      'Gratis untuk seluruh warga belajar aktif Program Paket C PKBM.',
    ],
  },
  {
    id: 'agenda-2',
    slug: 'mabar-fun-sport-badminton',
    category: 'Olahraga',
    badgeLabel: 'OLAHRAGA',
    status: 'completed',
    isFree: true,
    title: 'MABAR FUN SPORT BADMINTON PKBM',
    description:
      'Kegiatan olahraga bersama warga belajar dan tenaga pendidik PKBM untuk mempererat kebersamaan serta menjaga kebugaran.',
    dateLabel: '08 Agu 2026',
    timeLabel: '13:00 - 16:00 WIB',
    modeLabel: 'Offline',
    location: 'Progresif Sport Center (Jl. Soekarno Hatta No. 785A - Kota Bandung)',
    organizer: 'PKBM',
    feeLabel: 'Gratis untuk Warga',
    statusNote: 'Gratis untuk Warga',
    actionLabel: 'Dokumentasi',
    poster: 'https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&w=1200&q=80',
    detailPoster: 'https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&w=1400&q=80',
    posterAlt: 'Kegiatan Mabar Fun Sport Badminton warga belajar PKBM',
    documentationImage: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
    documentationCaption: 'Kebersamaan warga belajar PKBM lintas Paket A, B, dan C usai sesi pertandingan persahabatan.',
    contentHeading: 'Bangun Kebersamaan Lewat Fun Sport Badminton PKBM',
    paragraphs: [
      'Selain fokus pada kegiatan pembelajaran akademik, PKBM rutin menghadirkan aktivitas olahraga bersama untuk menjaga kebugaran jasmani sekaligus mempererat silaturahmi antara warga belajar dan tenaga pendidik.',
      'Pada agenda Mabar Fun Sport Badminton ini, peserta dibagi ke dalam beberapa kelompok ganda campuran dan ganda putra-putri secara santai sehingga peserta pemula maupun yang sudah terbiasa bermain dapat ikut berpartisipasi.',
      'Seluruh fasilitas lapangan dan perlengkapan dasar disediakan oleh panitia secara gratis bagi warga belajar PKBM.',
    ],
    highlights: [
      'Terbuka untuk seluruh warga belajar aktif Paket A, B, C dan alumni PKBM.',
      'Tersedia air mineral, shuttlecock, serta sesi pemanasan bersama sebelum pertandingan.',
      'Menjadi ajang temu akrab komunitas warga belajar Bandung Raya dan sekitarnya.',
    ],
  },
  {
    id: 'agenda-3',
    slug: 'funsport-25-jul-2026',
    category: 'Olahraga',
    badgeLabel: 'OLAHRAGA',
    status: 'completed',
    isFree: true,
    title: 'FunSport 25 Jul 2026 : Badminton Time!',
    description:
      'Sesi latihan dan pertandingan persahabatan badminton warga belajar PKBM bersama komunitas.',
    dateLabel: '25 Jul 2026',
    timeLabel: '13:00 - 15:30 WIB',
    modeLabel: 'Offline',
    location: 'GOR Badminton Cinambo (Jl. Soekarno Hatta No.785A, Babakan Penghulu, Kota Bandung)',
    organizer: 'PKBM',
    feeLabel: 'Gratis',
    statusNote: 'Kegiatan Terlaksana',
    actionLabel: 'Dokumentasi',
    poster: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80',
    detailPoster: 'https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&w=1400&q=80',
    posterAlt: 'Dokumentasi FunSport 25 Jul 2026 Badminton Time PKBM',
    documentationImage: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1200&q=80',
    documentationCaption: 'Briefing dan sesi peregangan bersama sebelum rangkaian FunSport Badminton dimulai.',
    contentHeading: 'Rangkaian Kegiatan FunSport Badminton Edisi Juli 2026',
    paragraphs: [
      'Edisi perdana FunSport Badminton Time diselenggarakan untuk menumbuhkan gaya hidup sehat dan semangat sportivitas di lingkungan PKBM.',
      'Para peserta mengikuti sesi latihan teknik dasar servis dan pengembalian bola sebelum memasuki mini-turnamen persahabatan. Suasana hangat dan suportif membuat kegiatan ini mendapat antusiasme tinggi dari warga belajar.',
    ],
    highlights: [
      'Latihan teknik dasar bersama pembina ekstrakurikuler olahraga PKBM.',
      'Mini games beregu untuk mempererat komunikasi antar angkatan.',
    ],
  },
  {
    id: 'agenda-4',
    slug: 'webinar-sosialisasi-persiapan-snpmb-2026',
    category: 'Webinar',
    badgeLabel: 'WEBINAR',
    status: 'upcoming',
    isFree: true,
    title: 'Webinar Sosialisasi & Persiapan SNPMB 2026',
    description:
      'Pembekalan jalur masuk perguruan tinggi negeri dan strategi pemilihan jurusan bagi warga belajar Paket C.',
    dateLabel: '14 Nov 2026',
    timeLabel: '09:00 - 11:30 WIB',
    modeLabel: 'Online',
    location: 'Zoom Meeting & Live YouTube PKBM',
    organizer: 'Tim Bimbingan Akademik PKBM',
    feeLabel: 'Gratis untuk Warga',
    statusNote: 'Pendaftaran Dibuka',
    actionLabel: 'Rincian Informasi',
    poster: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80',
    detailPoster: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1400&q=80',
    posterAlt: 'Webinar Sosialisasi dan Persiapan SNPMB 2026 PKBM',
    documentationImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
    documentationCaption: 'Sesi pemaparan strategi pemilihan jurusan dan simulasi pendaftaran akun SNPMB secara daring.',
    contentHeading: 'Panduan Strategis Lolos PTN Bagi Warga Belajar Paket C',
    paragraphs: [
      'Warga belajar Program Paket C memiliki hak dan kesempatan yang setara untuk melanjutkan pendidikan ke Perguruan Tinggi Negeri (PTN) maupun Perguruan Tinggi Swasta melalui jalur SNBP, SNBT-UTBK, dan Seleksi Mandiri.',
      'Dalam webinar ini, Tim Bimbingan Akademik PKBM memaparkan jadwal resmi registrasi akun SNPMB, ketentuan verifikasi NISN/NPSN, tips analisis keketatan program studi, serta strategi manajemen waktu belajar menghadapi tes UTBK.',
      'Peserta juga berkesempatan mengikuti sesi tanya jawab interaktif dan mendapatkan akses modul latihan soal UTBK secara gratis.',
    ],
    highlights: [
      'Gratis untuk seluruh warga belajar Paket C dan calon pendaftar PKBM.',
      'Mendapatkan e-materi panduan SNPMB 2026 serta akses tryout berkala.',
      'Dilaksanakan secara online via Zoom sehingga dapat diikuti dari mana saja.',
    ],
  },
  {
    id: 'agenda-5',
    slug: 'in-depth-learning-scam-ready-asean',
    category: 'Webinar',
    badgeLabel: 'WEBINAR',
    status: 'completed',
    title: 'In-Depth Learning Scam Ready ASEAN Foundation',
    description:
      'Edukasi literasi keamanan digital dan pencegahan penipuan daring untuk warga belajar dan masyarakat umum.',
    dateLabel: '19 Sep 2026',
    timeLabel: '10:00 - 12:00 WIB',
    modeLabel: 'Online',
    location: 'Zoom Meeting PKBM',
    organizer: 'PKBM x ASEAN Foundation',
    feeLabel: 'Gratis',
    statusNote: 'Kegiatan Terlaksana',
    actionLabel: 'Dokumentasi',
    poster: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
    detailPoster: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1400&q=80',
    posterAlt: 'Webinar In-Depth Learning Scam Ready ASEAN Foundation PKBM',
    documentationImage: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80',
    documentationCaption: 'Diskusi interaktif studi kasus keamanan transaksi digital dan identifikasi tautan phishing.',
    contentHeading: 'Tingkatkan Kewaspadaan & Literasi Keamanan Digital',
    paragraphs: [
      'Di tengah pesatnya aktivitas pembelajaran daring dan transaksi digital, pemahaman mengenai keamanan siber menjadi keterampilan penting bagi setiap warga belajar. PKBM berkolaborasi menghadirkan kelas In-Depth Learning Scam Ready bersama ASEAN Foundation.',
      'Materi difokuskan pada cara mengenali modus penipuan online seperti phishing, tautan APK palsu, rekayasa sosial di media sosial, serta langkah pengamanan akun belajar dan perbankan pribadi.',
    ],
    highlights: [
      'Studi kasus nyata modus penipuan digital dan cara memverifikasi keaslian informasi.',
      'Checklist perlindungan data pribadi bagi pelajar dan keluarga.',
    ],
  },
  {
    id: 'agenda-6',
    slug: 'kelas-barista-batch-5',
    category: 'Lainnya',
    badgeLabel: 'VOKASI',
    status: 'completed',
    title: 'Ekstrakurikuler Kelas Barista & Kewirausahaan Batch 5',
    description:
      'Pelatihan keterampilan meracik kopi dan manajemen usaha kafe bagi warga belajar PKBM.',
    dateLabel: '22 Agu 2026',
    timeLabel: '09:30 - 14:00 WIB',
    modeLabel: 'Offline',
    location: 'Workshop Kewirausahaan PKBM, Kota Bandung',
    organizer: 'Divisi Keterampilan PKBM',
    feeLabel: 'Subsidi Lembaga',
    statusNote: 'Kegiatan Terlaksana',
    actionLabel: 'Dokumentasi',
    poster: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80',
    detailPoster: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1400&q=80',
    posterAlt: 'Pelatihan Ekstrakurikuler Kelas Barista Batch 5 PKBM',
    documentationImage: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80',
    documentationCaption: 'Praktik langsung penyeduhan manual (manual brew) dan peracikan minuman bersama instruktur.',
    contentHeading: 'Bekal Keterampilan Kerja & Wirausaha Kuliner Mandiri',
    paragraphs: [
      'Program vokasi dan kewirausahaan merupakan salah satu keunggulan PKBM dalam mempersiapkan warga belajar agar siap kerja maupun merintis usaha mandiri. Kelas Barista Batch 5 hadir dengan porsi praktik 80% di ruang workshop.',
      'Peserta mempelajari pengenalan karakter biji kopi Nusantara, kalibrasi gilingan, teknik seduh manual V60 dan espresso dasar, hingga perhitungan HPP (Harga Pokok Penjualan) untuk merintis kedai kopi skala rumahan.',
    ],
    highlights: [
      'Praktik langsung menggunakan peralatan seduh dan mesin espresso.',
      'Pembekalan manajemen usaha kafe, branding produk, dan pelayanan pelanggan.',
      'Peserta memperoleh sertifikat keterampilan vokasi PKBM.',
    ],
  },
];

export const PROGRAM_AGENDA_ITEM: AgendaItem = {
  id: 'program-agenda',
  slug: 'program-agenda',
  category: 'Edukasi',
  badgeLabel: 'ASESMEN',
  status: 'upcoming',
  title: 'Tes Kemampuan Akademik (TKA) 2026 Paket C',
  description:
    'Pelaksanaan Tes Kemampuan Akademik bagi warga belajar Paket C sebagai persiapan evaluasi akhir pendidikan.',
  dateLabel: '31 Okt 2026',
  timeLabel: '07:00 - 12:00 WIB',
  modeLabel: 'Offline',
  location:
    'SMP Negeri 17 Kota Bandung (Jl. Pacuan Kuda, Sukamiskin, Kec. Arcamanik, Kota Bandung)',
  organizer: 'PKBM',
  feeLabel: 'Gratis untuk Warga Belajar',
  statusNote: 'Status: Akan Datang',
  actionLabel: 'Rincian Informasi',
  poster: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1200&q=80',
  detailPoster: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1400&q=80',
  posterAlt: 'Poster Pelaksanaan Tes Kemampuan Akademik Paket C PKBM',
  documentationImage: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80',
  documentationCaption: 'Sesi pendalaman materi dan simulasi TKA bersama tenaga pendidik PKBM.',
  heroBadge: 'Agenda Akademik',
  heroTitle: 'Tes Kemampuan Akademik (TKA) 2026 Paket C',
  breadcrumbLabel: 'Program Agenda',
  infoScheduleLabel: 'Sabtu, 31 Oktober 2026 • 07.00 - 12.00 WIB',
  infoLocationLabel:
    'Offline, SMP Negeri 17 Kota Bandung (Jl. Pacuan Kuda, Sukamiskin, Kec. Arcamanik, Kota Bandung)',
  contentHeading: 'Informasi & Ketentuan Pelaksanaan TKA 2026',
  paragraphs: [
    'Tes Kemampuan Akademik (TKA) diselenggarakan sebagai evaluasi kesiapan belajar warga belajar Paket C menjelang ujian kelulusan dan seleksi perguruan tinggi.',
    'Seluruh peserta diharapkan hadir tepat waktu sesuai jadwal sesi yang telah ditetapkan serta membawa identitas diri dan perlengkapan ujian.',
    'Bagi warga belajar yang berhalangan hadir karena domisili luar daerah, tim akademik PKBM menyediakan koordinasi jadwal dan pendampingan teknis sebelum hari pelaksanaan.',
  ],
  highlights: [
    'Gratis untuk seluruh warga belajar aktif PKBM.',
    'Pendampingan penuh oleh panitia dan tenaga pendidik PKBM.',
  ],
};
