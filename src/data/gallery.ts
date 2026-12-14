export interface AlbumPhotoItem {
  id: string;
  src: string;
  alt: string;
  title?: string;
  category?: string;
  caption?: string;
  date?: string;
  location?: string;
  team?: string;
}

export interface GalleryMockupItem {
  id: string;
  type: 'photo' | 'video';
  badge: string;
  title: string;
  description: string;
  thumbnail: string;
  thumbnailAlt: string;
  href?: string;
  photoCount?: string;
  photos?: AlbumPhotoItem[];
  duration?: string;
}

export const PHOTO_GALLERY_ITEMS: GalleryMockupItem[] = [
  {
    id: 'foto-1',
    type: 'photo',
    badge: 'Lorem ipsum',
    title: 'Foto Album Kegiatan Belajar',
    description:
      'Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor Lorem',
    thumbnail:
      'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=900&q=80',
    thumbnailAlt: 'Kegiatan belajar warga belajar Paket A di ruang kelas PKBM',
    href: '/galeri/foto/foto-1',
    photoCount: '4 Foto',
    photos: [
      {
        id: 'p1-1',
        src: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1000&q=80',
        alt: 'Suasana kegiatan belajar di ruang kelas PKBM',
        category: 'KEGIATAN BELAJAR',
        title: 'Pembelajaran Tatap Muka',
        caption: 'Sesi pembelajaran tatap muka warga belajar di ruang kelas.',
        date: '15-09-2026',
        location: 'PKBM Kampus Desa',
        team: 'Tim Akademik PKBM',
      },
      {
        id: 'p1-2',
        src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=80',
        alt: 'Warga belajar menyimak materi bersama tutor',
        category: 'KEGIATAN BELAJAR',
        title: 'Pendampingan Tutor',
        caption: 'Pendampingan dan diskusi materi kelas secara intensif.',
        date: '18-09-2026',
        location: 'Ruang Kelas Paket B',
        team: 'Tutor Pendamping',
      },
      {
        id: 'p1-3',
        src: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1000&q=80',
        alt: 'Kegiatan seminar dan evaluasi pembelajaran',
        category: 'KEGIATAN BELAJAR',
        title: 'Evaluasi Pembelajaran',
        caption: 'Evaluasi perkembangan belajar bersama warga belajar.',
        date: '22-09-2026',
        location: 'Aula PKBM Kampus Desa',
        team: 'Tim Kurikulum',
      },
      {
        id: 'p1-4',
        src: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80',
        alt: 'Warga belajar mengerjakan latihan berbasis komputer',
        category: 'LITERASI DIGITAL',
        title: 'Praktik Literasi Digital',
        caption: 'Latihan modul digital dan asesmen berbasis komputer.',
        date: '25-09-2026',
        location: 'Lab Komputer PKBM',
        team: 'Tim IT & LMS',
      },
    ],
  },
  {
    id: 'foto-2',
    type: 'photo',
    badge: 'Lorem ipsum',
    title: 'Foto Album Diskusi Kelompok',
    description:
      'Lorem ipsum dolor sit amet consectetur elit sed do eiusmod tempor incididunt ut Lore',
    thumbnail:
      'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=900&q=80',
    thumbnailAlt: 'Diskusi kelompok warga belajar Paket B SMP di ruang kelas PKBM',
    href: '/galeri/foto/foto-2',
    photoCount: '4 Foto',
    photos: [
      {
        id: 'p2-1',
        src: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1000&q=80',
        alt: 'Diskusi kelompok warga belajar Paket B',
        category: 'DISKUSI KELOMPOK',
        title: 'Pemaparan Materi Tutor',
        caption: 'Pemaparan materi kolaboratif oleh tutor PKBM.',
        date: '04-10-2026',
        location: 'PKBM Kampus Desa',
        team: 'Tim Tutor Paket B',
      },
      {
        id: 'p2-2',
        src: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80',
        alt: 'Kolaborasi tugas kelompok warga belajar',
        category: 'DISKUSI KELOMPOK',
        title: 'Kolaborasi Tugas Proyek',
        caption: 'Kerja kelompok dan diskusi aktif antar warga belajar.',
        date: '06-10-2026',
        location: 'Ruang Diskusi PKBM',
        team: 'Warga Belajar Paket B',
      },
      {
        id: 'p2-3',
        src: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1000&q=80',
        alt: 'Suasana belajar di kelas kesetaraan',
        category: 'DISKUSI KELOMPOK',
        title: 'Kelas Interaktif',
        caption: 'Pembelajaran interaktif di ruang kelas kesetaraan.',
        date: '09-10-2026',
        location: 'Ruang Kelas 02',
        team: 'Tim Akademik PKBM',
      },
      {
        id: 'p2-4',
        src: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80',
        alt: 'Penggunaan perangkat komputer untuk modul belajar',
        category: 'MODUL DIGITAL',
        title: 'Akses Modul Mandiri',
        caption: 'Pemanfaatan modul digital untuk belajar fleksibel.',
        date: '12-10-2026',
        location: 'Lab Komputer PKBM',
        team: 'Tim IT & LMS',
      },
    ],
  },
  {
    id: 'foto-3',
    type: 'photo',
    badge: 'Lorem ipsum',
    title: 'Foto Album Ujian & Asesmen',
    description:
      'Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore',
    thumbnail:
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80',
    thumbnailAlt: 'Pendampingan pembelajaran Paket C SMA bersama tutor PKBM',
    href: '/galeri/foto/foto-3',
    photoCount: '4 Foto',
    photos: [
      {
        id: 'p3-1',
        src: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80',
        alt: 'Persiapan ujian kesetaraan Paket C',
        category: 'UJIAN & ASESMEN',
        title: 'Pembekalan Ujian Paket C',
        caption: 'Pembekalan peserta sebelum pelaksanaan ujian dimulai.',
        date: '02-11-2026',
        location: 'Aula PKBM Kampus Desa',
        team: 'Panitia UPK',
      },
      {
        id: 'p3-2',
        src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=80',
        alt: 'Pelaksanaan ujian tertulis di ruang ujian',
        category: 'UJIAN & ASESMEN',
        title: 'Ujian Tertulis Kesetaraan',
        caption: 'Pelaksanaan ujian tertulis warga belajar Paket C.',
        date: '03-11-2026',
        location: 'Ruang Ujian 01',
        team: 'Pengawas Ujian',
      },
      {
        id: 'p3-3',
        src: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1000&q=80',
        alt: 'Sesi pengawasan dan arahan pengawas ujian',
        category: 'UJIAN & ASESMEN',
        title: 'Arahan Tata Tertib',
        caption: 'Briefing dan arahan tata tertib ujian kesetaraan.',
        date: '04-11-2026',
        location: 'Ruang Ujian 02',
        team: 'Panitia UPK',
      },
      {
        id: 'p3-4',
        src: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80',
        alt: 'Pelaksanaan asesmen berbasis komputer PKBM',
        category: 'UJIAN & ASESMEN',
        title: 'Asesmen Berbasis Komputer',
        caption: 'Pelaksanaan asesmen berbasis komputer (ANBK) PKBM.',
        date: '05-11-2026',
        location: 'Lab Komputer PKBM',
        team: 'Tim Proktor & Teknisi',
      },
    ],
  },
];

export const VIDEO_GALLERY_ITEMS: GalleryMockupItem[] = [
  {
    id: 'video-1',
    type: 'video',
    badge: 'Lorem ipsum',
    title: 'Lorem',
    description:
      'Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor Lorem',
    thumbnail:
      'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=900&q=80',
    thumbnailAlt: 'Dokumentasi video kegiatan belajar Paket A PKBM',
    duration: '03:24',
  },
  {
    id: 'video-2',
    type: 'video',
    badge: 'Lorem ipsum',
    title: 'Lorem',
    description:
      'Lorem ipsum dolor sit amet consectetur elit sed do eiusmod tempor incididunt ut Lore',
    thumbnail:
      'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=900&q=80',
    thumbnailAlt: 'Dokumentasi video kegiatan pembelajaran Paket B PKBM',
    duration: '04:15',
  },
  {
    id: 'video-3',
    type: 'video',
    badge: 'Lorem ipsum',
    title: 'Lorem',
    description:
      'Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore',
    thumbnail:
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80',
    thumbnailAlt: 'Dokumentasi video pembelajaran dan diskusi Paket C PKBM',
    duration: '05:10',
  },
];
