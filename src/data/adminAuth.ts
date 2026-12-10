export interface AdminAccount {
  id: string;
  username: string;
  email: string;
  password: string;
  name: string;
  role: string;
  subtitle?: string;
  initials: string;
}

export const ADMIN_SESSION_KEY = 'pkbm_admin_session';
export const TEACHER_SESSION_KEY = 'pkbm_teacher_session';
export const SUPERVISOR_SESSION_KEY = 'pkbm_supervisor_session';

export const DUMMY_ADMIN_ACCOUNT: AdminAccount = {
  id: 'admin-1',
  username: 'admin',
  email: 'admin@pkbm.id',
  password: 'admin123',
  name: 'Admin PKBM',
  role: 'Koordinator Utama',
  initials: 'AP',
};

export const DUMMY_TEACHER_ACCOUNT: AdminAccount = {
  id: 'teacher-1',
  username: 'pengajar',
  email: 'pengajar@pkbmkampusdesa.id',
  password: 'pengajar123',
  name: 'Ratna Dewi',
  role: 'Tutor Paket C',
  subtitle: 'Tutor Paket C - Bahasa Indonesia & IPS',
  initials: 'RD',
};

export const DUMMY_SUPERVISOR_ACCOUNT: AdminAccount = {
  id: 'supervisor-1',
  username: 'supervisor',
  email: 'supervisor@pkbmkampusdesa.id',
  password: 'supervisor123',
  name: 'Koordinator Utama (Supervisor)',
  role: 'PKBM Kampus Desa',
  initials: 'KU',
};
