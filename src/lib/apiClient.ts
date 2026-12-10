import {
  ADMIN_SESSION_KEY,
  SUPERVISOR_SESSION_KEY,
  TEACHER_SESSION_KEY,
} from '../data/adminAuth';
import {
  loadComments,
  saveComments,
  type AdminAgendaItem,
  type AdminBlogItem,
  type AdminClassItem,
  type AdminCommentItem,
  type AdminUserAccount,
  type GalleryMediaItem,
  type RegStatus,
  type StudentRegistration,
} from '../data/adminStore';
import type {
  AttendanceStatus,
  TeacherAnnouncement,
  TeacherAttendanceRecord,
  TeacherGradeRecord,
  TeacherMoodleModule,
} from '../data/pengajarStore';

export const AUTH_TOKEN_KEY = 'pkbm_auth_token';

export const API_BASE_URL = (
  import.meta.env.PUBLIC_API_BASE_URL || 'https://pkbm-api.rafliaditya.my.id/api'
).replace(/\/+$/, '');

export const API_TIMEOUT_MS = Number(import.meta.env.PUBLIC_API_TIMEOUT_MS || 15000);

export const MOODLE_BASE_URL = (
  import.meta.env.PUBLIC_MOODLE_URL || 'http://localhost/moodle'
).replace(/\/+$/, '');

export type QueryParams = Record<string, string | number | boolean | null | undefined>;

export interface ApiRequestOptions extends Omit<RequestInit, 'body'> {
  params?: QueryParams;
  body?: unknown;
  timeoutMs?: number;
  skipAuth?: boolean;
  redirectOnUnauthorized?: boolean;
}

export interface ApiEnvelope<T> {
  success?: boolean;
  message?: string;
  data: T;
  meta?: {
    page?: number;
    perPage?: number;
    total?: number;
    totalPages?: number;
  };
}

export class ApiError extends Error {
  public readonly status: number;
  public readonly data: unknown;
  public readonly errors?: Record<string, string[]>;

  constructor(
    message: string,
    status: number,
    data?: unknown,
    errors?: Record<string, string[]>,
  ) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
    this.errors = errors;
  }
}

function isBrowser(): boolean {
  return typeof window !== 'undefined';
}

export function getAuthToken(): string | null {
  if (!isBrowser()) return null;

  const directToken =
    window.localStorage.getItem(AUTH_TOKEN_KEY) ??
    window.sessionStorage.getItem(AUTH_TOKEN_KEY);
  if (directToken) return directToken;

  const sessionKeys = [ADMIN_SESSION_KEY, TEACHER_SESSION_KEY, SUPERVISOR_SESSION_KEY];
  for (const key of sessionKeys) {
    const raw = window.localStorage.getItem(key) ?? window.sessionStorage.getItem(key);
    if (!raw) continue;
    try {
      const parsed = JSON.parse(raw) as { token?: string; accessToken?: string };
      if (parsed.token) return parsed.token;
      if (parsed.accessToken) return parsed.accessToken;
    } catch {
      // Ignore malformed session entry
    }
  }

  return null;
}

export function setAuthToken(token: string, persist = true): void {
  if (!isBrowser()) return;
  window.localStorage.removeItem(AUTH_TOKEN_KEY);
  window.sessionStorage.removeItem(AUTH_TOKEN_KEY);
  if (persist) {
    window.localStorage.setItem(AUTH_TOKEN_KEY, token);
  } else {
    window.sessionStorage.setItem(AUTH_TOKEN_KEY, token);
  }
}

export function clearAuthToken(): void {
  if (!isBrowser()) return;
  window.localStorage.removeItem(AUTH_TOKEN_KEY);
  window.sessionStorage.removeItem(AUTH_TOKEN_KEY);
}

function buildUrl(endpoint: string, params?: QueryParams): string {
  const isAbsolute = /^https?:\/\//i.test(endpoint);
  const normalizedPath = isAbsolute
    ? endpoint
    : `${API_BASE_URL}/${endpoint.replace(/^\/+/, '')}`;

  if (!params) return normalizedPath;

  const searchParams = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.append(key, String(value));
    }
  }

  const queryString = searchParams.toString();
  if (!queryString) return normalizedPath;
  return `${normalizedPath}${normalizedPath.includes('?') ? '&' : '?'}${queryString}`;
}

async function request<T>(endpoint: string, options: ApiRequestOptions = {}): Promise<T> {
  const {
    params,
    body,
    headers: customHeaders,
    timeoutMs = API_TIMEOUT_MS,
    skipAuth = false,
    redirectOnUnauthorized = true,
    ...fetchInit
  } = options;

  const url = buildUrl(endpoint, params);
  const headers = new Headers(customHeaders);
  headers.set('Accept', 'application/json');

  const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;
  if (body !== undefined && !isFormData && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  if (!skipAuth && !headers.has('Authorization')) {
    const token = getAuthToken();
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  let serializedBody: BodyInit | undefined;
  if (body !== undefined) {
    serializedBody = isFormData
      ? body
      : typeof body === 'string'
        ? body
        : JSON.stringify(body);
  }

  try {
    const response = await fetch(url, {
      ...fetchInit,
      headers,
      body: serializedBody,
      signal: fetchInit.signal ?? controller.signal,
    });

    const contentType = response.headers.get('content-type') || '';
    const isJson = contentType.includes('application/json');
    const payload =
      response.status === 204
        ? null
        : isJson
          ? await response.json().catch(() => null)
          : await response.text().catch(() => null);

    if (!response.ok) {
      if (response.status === 401 && isBrowser() && redirectOnUnauthorized) {
        clearAuthToken();
        if (!window.location.pathname.startsWith('/login')) {
          window.location.replace('/login?auth=required');
        }
      }

      const errorObj = (payload && typeof payload === 'object' ? payload : {}) as {
        message?: string | string[];
        error?: string;
        errors?: Record<string, string[]>;
      };

      const normalizedMsg = Array.isArray(errorObj.message)
        ? errorObj.message.join(', ')
        : errorObj.message;

      const message =
        normalizedMsg ||
        errorObj.error ||
        `Permintaan gagal dengan status HTTP ${response.status}`;

      throw new ApiError(message, response.status, payload, errorObj.errors);
    }

    return payload as T;
  } catch (err) {
    if (err instanceof ApiError) throw err;
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new ApiError('Koneksi ke server melebihi batas waktu (timeout).', 408);
    }
    throw new ApiError(
      err instanceof Error ? err.message : 'Gagal terhubung ke server API.',
      0,
    );
  } finally {
    clearTimeout(timer);
  }
}

export const apiClient = {
  get: <T>(endpoint: string, options?: Omit<ApiRequestOptions, 'method' | 'body'>) =>
    request<T>(endpoint, { ...options, method: 'GET' }),

  post: <T>(endpoint: string, body?: unknown, options?: Omit<ApiRequestOptions, 'method' | 'body'>) =>
    request<T>(endpoint, { ...options, method: 'POST', body }),

  put: <T>(endpoint: string, body?: unknown, options?: Omit<ApiRequestOptions, 'method' | 'body'>) =>
    request<T>(endpoint, { ...options, method: 'PUT', body }),

  patch: <T>(endpoint: string, body?: unknown, options?: Omit<ApiRequestOptions, 'method' | 'body'>) =>
    request<T>(endpoint, { ...options, method: 'PATCH', body }),

  delete: <T>(endpoint: string, options?: Omit<ApiRequestOptions, 'method'>) =>
    request<T>(endpoint, { ...options, method: 'DELETE' }),

  upload: <T>(
    endpoint: string,
    formData: FormData,
    options?: Omit<ApiRequestOptions, 'method' | 'body'>,
  ) => request<T>(endpoint, { ...options, method: 'POST', body: formData }),
};

/**
 * Tipe DTO & Response resmi sesuai OpenAPI Backend (`https://pkbm-api.rafliaditya.my.id/api/docs`)
 */
export interface CreatePesanDto {
  namaPengirim: string;
  subjek?: string;
  isiPesan: string;
  emailPengirim?: string;
  noHPPengirim: string;
}

export interface CreateBalasanDto {
  isiBalasan: string;
}

export interface ContactBalasanItem {
  id?: number | string;
  namaAdmin?: string;
  namaPengirim?: string;
  author?: string;
  isiBalasan?: string;
  isiPesan?: string;
  pesan?: string;
  body?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ContactPesanItem {
  id: number;
  namaPengirim: string;
  isiPesan: string;
  subjek?: string | null;
  emailPengirim?: string | null;
  noHPPengirim?: string | null;
  createdAt: string;
  updatedAt?: string;
  balasan?: ContactBalasanItem[];
}

export interface ContactListResponse {
  data: ContactPesanItem[];
  nextCursorId?: number | null;
  limit?: number;
}

export function formatRelativeTimeId(isoDate?: string | null): string {
  if (!isoDate) return 'Baru saja';
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return 'Baru saja';

  const diffMs = Date.now() - parsed.getTime();
  if (diffMs < 60_000) return 'Baru saja';

  const diffMin = Math.floor(diffMs / 60_000);
  if (diffMin < 60) return `${diffMin} menit lalu`;

  const diffHours = Math.floor(diffMin / 60);
  if (diffHours < 24) return `${diffHours} jam lalu`;

  const diffDays = Math.floor(diffHours / 24);
  if (diffDays === 1) return 'Kemarin';
  if (diffDays < 7) return `${diffDays} hari lalu`;

  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(parsed);
}

export function getInitialsFromName(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'WB';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

export function extractBalasanText(reply: ContactBalasanItem): string {
  return (
    reply.isiBalasan ||
    reply.isiPesan ||
    reply.pesan ||
    reply.body ||
    ''
  ).trim();
}

const DELETED_API_COMMENTS_KEY = 'pkbm_admin_deleted_api_comments';

export function markApiCommentDeletedLocally(id: string): void {
  if (!isBrowser()) return;
  try {
    const raw = window.localStorage.getItem(DELETED_API_COMMENTS_KEY);
    const list: string[] = raw ? JSON.parse(raw) : [];
    if (!list.includes(id)) {
      list.push(id);
      window.localStorage.setItem(DELETED_API_COMMENTS_KEY, JSON.stringify(list));
    }
  } catch {
    // Ignore storage error
  }
}

function getDeletedApiCommentIds(): Set<string> {
  if (!isBrowser()) return new Set();
  try {
    const raw = window.localStorage.getItem(DELETED_API_COMMENTS_KEY);
    const list = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(list) ? (list as string[]) : []);
  } catch {
    return new Set();
  }
}

/**
 * Mengambil pesan kontak live dari `GET /api/contact?withBalasan=true` lalu menggabungkannya
 * dengan state balasan/simulasi lokal di Panel Admin.
 */
export async function syncAdminCommentsWithApi(): Promise<AdminCommentItem[]> {
  const localItems = loadComments();
  try {
    const response = await pkbmApi.contact.findAll({ withBalasan: true, limit: 50 });
    const apiData = Array.isArray(response?.data) ? response.data : [];
    const deletedIds = getDeletedApiCommentIds();
    const localMap = new Map(localItems.map((item) => [item.id, item]));

    const mappedApiItems: AdminCommentItem[] = [];
    for (const msg of apiData) {
      const itemId = `api-${msg.id}`;
      if (deletedIds.has(itemId)) continue;

      const existingLocal = localMap.get(itemId);
      const replies = Array.isArray(msg.balasan) ? msg.balasan : [];
      const latestApiReply = replies.length > 0 ? replies[replies.length - 1] : undefined;
      const apiReplyText = latestApiReply ? extractBalasanText(latestApiReply) : '';
      const hasApiReply = Boolean(apiReplyText);

      const senderName = (msg.namaPengirim || 'Pengunjung').trim();
      mappedApiItems.push({
        id: itemId,
        senderName,
        initials: getInitialsFromName(senderName),
        senderRole: existingLocal?.senderRole || 'Pengunjung Halaman Kontak',
        email: msg.emailPengirim || existingLocal?.email || '-',
        phone: msg.noHPPengirim || existingLocal?.phone || '-',
        subject: msg.subjek || existingLocal?.subject || 'Pertanyaan Umum',
        sourceLabel: 'Halaman Kontak PKBM Kampus Desa',
        sourceUrl: '/kontak',
        message: msg.isiPesan || '',
        timeLabel: formatRelativeTimeId(msg.createdAt),
        replied: hasApiReply || Boolean(existingLocal?.replied),
        replyText: apiReplyText || existingLocal?.replyText,
        replyTimeLabel: hasApiReply
          ? formatRelativeTimeId(latestApiReply?.createdAt)
          : existingLocal?.replyTimeLabel,
        hidden: Boolean(existingLocal?.hidden),
      });
    }

    const purelyLocalItems = localItems.filter((item) => !item.id.startsWith('api-'));
    const merged = [...mappedApiItems, ...purelyLocalItems];
    saveComments(merged);
    return merged;
  } catch {
    return localItems;
  }
}

/**
 * Kumpulan endpoint siap pakai untuk modul-modul PKBM Kampus Desa.
 * Modul `contact` sudah terhubung langsung ke live backend `https://pkbm-api.rafliaditya.my.id/api`.
 */
export const pkbmApi = {
  contact: {
    findAll: (params?: { withBalasan?: boolean; cursorId?: number; limit?: number }) =>
      apiClient.get<ContactListResponse>('/contact', {
        params,
        skipAuth: true,
        redirectOnUnauthorized: false,
      }),

    findOne: (id: number | string, params?: { withBalasan?: boolean }) =>
      apiClient.get<Partial<ContactPesanItem>>(`/contact/${encodeURIComponent(String(id))}`, {
        params,
        skipAuth: true,
        redirectOnUnauthorized: false,
      }),

    createPesan: (dto: CreatePesanDto) =>
      apiClient.post<ContactPesanItem | { message?: string; data?: ContactPesanItem }>(
        '/contact/pesan',
        dto,
        {
          skipAuth: true,
          redirectOnUnauthorized: false,
        },
      ),

    createBalasan: (pesanId: number | string, dto: CreateBalasanDto) =>
      apiClient.post<ContactBalasanItem | { message?: string; data?: ContactBalasanItem }>(
        `/contact/${encodeURIComponent(String(pesanId))}/balasan`,
        dto,
        {
          skipAuth: true,
          redirectOnUnauthorized: false,
        },
      ),
  },
  auth: {
    login: (credentials: { email: string; password: string }) =>
      apiClient.post<{
        token: string;
        user: {
          id: string;
          name: string;
          email: string;
          role: string;
          initials?: string;
          subtitle?: string;
        };
      }>('/auth/login', credentials, { skipAuth: true, redirectOnUnauthorized: false }),

    logout: () => apiClient.post<{ message?: string }>('/auth/logout'),

    me: () =>
      apiClient.get<{
        id: string;
        name: string;
        email: string;
        role: string;
      }>('/auth/me'),
  },

  registrations: {
    list: (params?: { program?: string; status?: string; search?: string; page?: number }) =>
      apiClient.get<ApiEnvelope<StudentRegistration[]>>('/admin/registrations', { params }),

    detail: (id: string) =>
      apiClient.get<ApiEnvelope<StudentRegistration>>(`/admin/registrations/${encodeURIComponent(id)}`),

    create: (payload: FormData | Partial<StudentRegistration>) =>
      payload instanceof FormData
        ? apiClient.upload<ApiEnvelope<StudentRegistration>>('/admin/registrations', payload)
        : apiClient.post<ApiEnvelope<StudentRegistration>>('/admin/registrations', payload),

    updateStatus: (id: string, body: { status: RegStatus; verifierNote?: string }) =>
      apiClient.patch<ApiEnvelope<StudentRegistration>>(
        `/admin/registrations/${encodeURIComponent(id)}/status`,
        body,
      ),

    remove: (id: string) =>
      apiClient.delete<{ message?: string }>(`/admin/registrations/${encodeURIComponent(id)}`),
  },

  classes: {
    list: (params?: { program?: string; status?: string; search?: string; page?: number }) =>
      apiClient.get<ApiEnvelope<AdminClassItem[]>>('/admin/classes', { params }),

    create: (body: Omit<AdminClassItem, 'id'>) =>
      apiClient.post<ApiEnvelope<AdminClassItem>>('/admin/classes', body),

    update: (id: string, body: Partial<AdminClassItem>) =>
      apiClient.put<ApiEnvelope<AdminClassItem>>(`/admin/classes/${encodeURIComponent(id)}`, body),

    remove: (id: string) =>
      apiClient.delete<{ message?: string }>(`/admin/classes/${encodeURIComponent(id)}`),
  },

  gallery: {
    list: (params?: { section?: string; category?: string; search?: string; page?: number }) =>
      apiClient.get<ApiEnvelope<GalleryMediaItem[]>>('/admin/gallery', { params }),

    createFolder: (body: { name: string; category: string; description?: string }) =>
      apiClient.post<ApiEnvelope<GalleryMediaItem>>('/admin/gallery/folders', body),

    uploadPhotos: (formData: FormData) =>
      apiClient.upload<ApiEnvelope<GalleryMediaItem>>('/admin/gallery/photos', formData),

    linkYoutube: (body: { title: string; url: string; category: string }) =>
      apiClient.post<ApiEnvelope<GalleryMediaItem>>('/admin/gallery/videos', body),

    remove: (id: string) =>
      apiClient.delete<{ message?: string }>(`/admin/gallery/${encodeURIComponent(id)}`),
  },

  agendas: {
    list: (params?: { status?: string; search?: string }) =>
      apiClient.get<ApiEnvelope<AdminAgendaItem[]>>('/admin/agendas', { params }),

    create: (payload: FormData | Partial<AdminAgendaItem>) =>
      payload instanceof FormData
        ? apiClient.upload<ApiEnvelope<AdminAgendaItem>>('/admin/agendas', payload)
        : apiClient.post<ApiEnvelope<AdminAgendaItem>>('/admin/agendas', payload),

    update: (id: string, payload: FormData | Partial<AdminAgendaItem>) =>
      payload instanceof FormData
        ? apiClient.upload<ApiEnvelope<AdminAgendaItem>>(
            `/admin/agendas/${encodeURIComponent(id)}`,
            payload,
          )
        : apiClient.put<ApiEnvelope<AdminAgendaItem>>(
            `/admin/agendas/${encodeURIComponent(id)}`,
            payload,
          ),

    remove: (id: string) =>
      apiClient.delete<{ message?: string }>(`/admin/agendas/${encodeURIComponent(id)}`),
  },

  blogs: {
    list: (params?: { category?: string; search?: string }) =>
      apiClient.get<ApiEnvelope<AdminBlogItem[]>>('/blogs', { params }),

    create: (payload: FormData | Partial<AdminBlogItem>) =>
      payload instanceof FormData
        ? apiClient.upload<ApiEnvelope<AdminBlogItem>>('/blogs', payload)
        : apiClient.post<ApiEnvelope<AdminBlogItem>>('/blogs', payload),

    update: (id: string, payload: FormData | Partial<AdminBlogItem>) =>
      payload instanceof FormData
        ? apiClient.upload<ApiEnvelope<AdminBlogItem>>(`/blogs/${encodeURIComponent(id)}`, payload)
        : apiClient.put<ApiEnvelope<AdminBlogItem>>(`/blogs/${encodeURIComponent(id)}`, payload),

    remove: (id: string) =>
      apiClient.delete<{ message?: string }>(`/blogs/${encodeURIComponent(id)}`),
  },

  comments: {
    list: (params?: { replied?: boolean; search?: string }) =>
      apiClient.get<ApiEnvelope<AdminCommentItem[]>>('/admin/comments', { params }),

    reply: (id: string, replyText: string) =>
      apiClient.post<ApiEnvelope<AdminCommentItem>>(
        `/admin/comments/${encodeURIComponent(id)}/reply`,
        { replyText },
      ),

    toggleVisibility: (id: string, hidden: boolean) =>
      apiClient.patch<ApiEnvelope<AdminCommentItem>>(
        `/admin/comments/${encodeURIComponent(id)}/visibility`,
        { hidden },
      ),

    remove: (id: string) =>
      apiClient.delete<{ message?: string }>(`/admin/comments/${encodeURIComponent(id)}`),
  },

  accounts: {
    list: (params?: { role?: string; status?: string; search?: string; page?: number }) =>
      apiClient.get<ApiEnvelope<AdminUserAccount[]>>('/admin/accounts', { params }),

    create: (body: {
      name: string;
      email: string;
      nik: string;
      role: AdminUserAccount['role'];
      password: string;
    }) => apiClient.post<ApiEnvelope<AdminUserAccount>>('/admin/accounts', body),

    updateRole: (id: string, role: AdminUserAccount['role']) =>
      apiClient.patch<ApiEnvelope<AdminUserAccount>>(
        `/admin/accounts/${encodeURIComponent(id)}/role`,
        { role },
      ),

    toggleStatus: (id: string, status: AdminUserAccount['status']) =>
      apiClient.patch<ApiEnvelope<AdminUserAccount>>(
        `/admin/accounts/${encodeURIComponent(id)}/status`,
        { status },
      ),

    resetPassword: (id: string) =>
      apiClient.post<{ message?: string }>(
        `/admin/accounts/${encodeURIComponent(id)}/reset-password`,
      ),

    remove: (id: string) =>
      apiClient.delete<{ message?: string }>(`/admin/accounts/${encodeURIComponent(id)}`),
  },

  teacher: {
    listAttendance: (params?: { classLabel?: string; date?: string; meeting?: string; search?: string }) =>
      apiClient.get<ApiEnvelope<TeacherAttendanceRecord[]>>('/teacher/attendance', { params }),

    updateAttendanceStatus: (id: string, status: AttendanceStatus) =>
      apiClient.patch<ApiEnvelope<TeacherAttendanceRecord>>(
        `/teacher/attendance/${encodeURIComponent(id)}`,
        { status },
      ),

    syncMoodleGrades: (params?: { classLabel?: string }) =>
      apiClient.get<ApiEnvelope<TeacherGradeRecord[]>>('/teacher/moodle/grades', { params }),

    listMoodleModules: () =>
      apiClient.get<ApiEnvelope<TeacherMoodleModule[]>>('/teacher/moodle/modules'),

    listAnnouncements: (params?: { classLabel?: string; category?: string }) =>
      apiClient.get<ApiEnvelope<TeacherAnnouncement[]>>('/teacher/announcements', { params }),
  },
};
