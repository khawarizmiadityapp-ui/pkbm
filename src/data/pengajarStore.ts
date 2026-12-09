export type AttendanceStatus = 'Hadir' | 'Izin' | 'Sakit' | 'Alpha';

export interface TeacherAttendanceRecord {
  id: string;
  studentName: string;
  nis: string;
  classLabel: string;
  status: AttendanceStatus;
  dateIso: string;
  tugas1: number;
  kuisMoodle: number;
  uas: number;
  note?: string;
}

export interface TeacherGradeRecord {
  id: string;
  studentName: string;
  classLabel: string;
  assignmentTitle: string;
  subject: string;
  score: number;
  syncedAt: string;
}

export interface TeacherAnnouncement {
  id: string;
  subject: string;
  category?: string;
  classLabel?: string;
  title: string;
  body: string;
  timeLabel: string;
  readCount?: number;
  totalStudents?: number;
  attachmentLabel?: string;
  attachmentUrl?: string;
}

export interface TeacherMoodleModule {
  id: string;
  meetingNumber: number;
  title: string;
  weekBadge: string;
  pdfName: string;
  pdfMeta: string;
  quizTitle: string;
  quizMeta: string;
  quizAvg: number;
  taskTitle: string;
  taskSubmitted: number;
  taskTotal: number;
  taskPending: number;
}

const KEYS = {
  attendance: 'pkbm_teacher_attendance',
  grades: 'pkbm_teacher_grades',
  announcements: 'pkbm_teacher_announcements',
  moodleModules: 'pkbm_teacher_moodle_modules',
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

export function loadTeacherAttendance(): TeacherAttendanceRecord[] {
  return readList<TeacherAttendanceRecord>(KEYS.attendance);
}

export function saveTeacherAttendance(items: TeacherAttendanceRecord[]): void {
  writeList(KEYS.attendance, items);
}

export function loadTeacherGrades(): TeacherGradeRecord[] {
  return readList<TeacherGradeRecord>(KEYS.grades);
}

export function saveTeacherGrades(items: TeacherGradeRecord[]): void {
  writeList(KEYS.grades, items);
}

export function loadTeacherAnnouncements(): TeacherAnnouncement[] {
  return readList<TeacherAnnouncement>(KEYS.announcements);
}

export function saveTeacherAnnouncements(items: TeacherAnnouncement[]): void {
  writeList(KEYS.announcements, items);
}

export function loadTeacherMoodleModules(): TeacherMoodleModule[] {
  return readList<TeacherMoodleModule>(KEYS.moodleModules);
}

export function saveTeacherMoodleModules(items: TeacherMoodleModule[]): void {
  writeList(KEYS.moodleModules, items);
}
