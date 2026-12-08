export interface AdminAccount {
  id: string;
  username: string;
  email: string;
  password: string;
  name: string;
  role: string;
  initials: string;
}

export const ADMIN_SESSION_KEY = 'pkbm_admin_session';

export const DUMMY_ADMIN_ACCOUNT: AdminAccount = {
  id: 'admin-1',
  username: 'admin',
  email: 'admin@pkbm.id',
  password: 'admin123',
  name: 'Admin PKBM',
  role: 'Koordinator Utama',
  initials: 'AP',
};
