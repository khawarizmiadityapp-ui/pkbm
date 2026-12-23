export type RegStatus = 'Menunggu' | 'Terverifikasi' | 'Ditolak';
export type ProgramCode = 'Paket A' | 'Paket B' | 'Paket C';

export interface RegistrationDocument {
  id: string;
  fileName: string;
  meta: string;
  status: 'Valid' | 'Menunggu' | 'Ditolak';
  previewUrl?: string;
}

export interface RegistrationHistoryItem {
  title: string;
  timestamp: string;
  note?: string;
}

export interface StudentRegistration {
  id: string;
  regCode: string;
  name: string;
  phone: string;
  program: ProgramCode;
  programLabel: string;
  dateLabel: string;
  status: RegStatus;
  nik?: string;
  birthPlaceDate?: string;
  gender?: string;
  email?: string;
  parentName?: string;
  parentPhone?: string;
  specialNeeds?: string;
  specialNeedsNote?: string;
  address?: string;
  major?: string;
  lastEducation?: string;
  previousSchool?: string;
  graduationYear?: string;
  reason?: string;
  registeredAt?: string;
  verifierNote?: string;
  documents?: RegistrationDocument[];
  history?: RegistrationHistoryItem[];
}

export const PROGRAM_LABELS: Record<ProgramCode, string> = {
  'Paket A': 'Paket A (Setara SD)',
  'Paket B': 'Paket B (Setara SMP)',
  'Paket C': 'Paket C (Setara SMA)',
};

export type GalSection = 'foto' | 'video' | 'suasana';

export interface GalleryMediaItem {
  id: string;
  section: GalSection;
  title: string;
  category: string;
  meta: string;
  dateLabel: string;
  description: string;
  imageUrl: string;
  photoCount?: number;
  videoUrl?: string;
}

export type AgendaStatusType = 'Terjadwal' | 'Pendaftaran' | 'Selesai';

export interface AdminAgendaItem {
  id: string;
  title: string;
  status: AgendaStatusType;
  dateIso: string;
  monthShort: string;
  dayNum: string;
  time: string;
  location: string;
  description: string;
  imageUrl?: string;
}

export type BlogCategoryType = 'Pendidikan' | 'Keterampilan' | 'Kegiatan PKBM' | 'Pengumuman';

export interface AdminBlogItem {
  id: string;
  title: string;
  category: BlogCategoryType;
  summary: string;
  content: string;
  dateLabel: string;
  views: number;
  imageUrl: string;
}

export interface AdminCommentItem {
  id: string;
  senderName: string;
  initials: string;
  senderRole: string;
  email: string;
  phone: string;
  subject: string;
  sourceLabel: string;
  sourceUrl: string;
  message: string;
  timeLabel: string;
  replied: boolean;
  replyId?: string;
  replyText?: string;
  replyTimeLabel?: string;
  hidden: boolean;
}

export type AccountRole = 'Admin' | 'Tutor' | 'Warga Belajar';
export type AccountStatus = 'Aktif' | 'Nonaktif';

export interface AdminUserAccount {
  id: string;
  name: string;
  initials: string;
  email: string;
  nik: string;
  role: AccountRole;
  joinedLabel: string;
  status: AccountStatus;
  isPrimary?: boolean;
}

export type ClassStatus = 'Aktif' | 'Penuh' | 'Nonaktif';

export interface AdminClassItem {
  id: string;
  name: string;
  code: string;
  program: ProgramCode;
  tutorName: string;
  tutorInitials: string;
  enrolled: number;
  quota: number;
  schedule: string;
  status: ClassStatus;
}

export interface AdminSliderItem {
  id: string;
  order: number;
  title: string;
  description: string;
  imageUrl: string;
  ctaLabel?: string;
  ctaUrl?: string;
  active: boolean;
}

export interface AdminQuizItem {
  id: string;
  title: string;
  questionMeta?: string;
  classLabel: string;
  startAt: string;
  endAt: string;
  scheduleLabel?: string;
  durationMinutes: number;
  submittedCount: number;
  totalParticipants: number;
  averageScore: number;
}

export interface AdminFacilitatorItem {
  id: string;
  name: string;
  email: string;
  moodleUsername: string;
  roleLms: string;
  classes: string[];
  active: boolean;
}

export interface AdminAssignmentItem {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  classLabel: string;
  deadline: string;
  deadlineLabel?: string;
  submittedCount: number;
  totalStudents: number;
}

export interface AdminGradeItem {
  id: string;
  studentName: string;
  nis: string;
  classLabel: string;
  tugasScore: number;
  quizScore: number;
  utsScore: number;
  uasScore: number;
  finalScore?: number;
  notes?: string;
}

export interface AdminCompletionItem {
  id: string;
  studentName: string;
  nis: string;
  classLabel: string;
  completionPercent: number;
  status?: 'Selesai' | 'Dalam Progres';
}

const KEYS = {
  registrations: 'pkbm_admin_registrations',
  gallery: 'pkbm_admin_gallery',
  agendas: 'pkbm_admin_agendas',
  blogs: 'pkbm_admin_blogs',
  comments: 'pkbm_admin_comments',
  accounts: 'pkbm_admin_accounts',
  classes: 'pkbm_admin_classes',
} as const;

function readList<T>(key: string): T[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

function writeList<T>(key: string, items: T[]): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors in frontend mockup mode
  }
}

export function loadRegistrations(): StudentRegistration[] {
  return readList<StudentRegistration>(KEYS.registrations);
}

export function saveRegistrations(items: StudentRegistration[]): void {
  writeList(KEYS.registrations, items);
}

export function loadGalleryItems(): GalleryMediaItem[] {
  return readList<GalleryMediaItem>(KEYS.gallery);
}

export function saveGalleryItems(items: GalleryMediaItem[]): void {
  writeList(KEYS.gallery, items);
}

export function loadAgendas(): AdminAgendaItem[] {
  return readList<AdminAgendaItem>(KEYS.agendas);
}

export function saveAgendas(items: AdminAgendaItem[]): void {
  writeList(KEYS.agendas, items);
}

export function loadBlogs(): AdminBlogItem[] {
  return readList<AdminBlogItem>(KEYS.blogs);
}

export function saveBlogs(items: AdminBlogItem[]): void {
  writeList(KEYS.blogs, items);
}

export function loadComments(): AdminCommentItem[] {
  return readList<AdminCommentItem>(KEYS.comments);
}

export function saveComments(items: AdminCommentItem[]): void {
  writeList(KEYS.comments, items);
}

export function loadAccounts(defaultAdmin?: AdminUserAccount): AdminUserAccount[] {
  const existing = readList<AdminUserAccount>(KEYS.accounts);
  if (existing.length > 0) return existing;
  return defaultAdmin ? [defaultAdmin] : [];
}

export function saveAccounts(items: AdminUserAccount[]): void {
  writeList(KEYS.accounts, items);
}

export function loadClasses(): AdminClassItem[] {
  return readList<AdminClassItem>(KEYS.classes);
}

export function saveClasses(items: AdminClassItem[]): void {
  writeList(KEYS.classes, items);
}

export function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}
