import axios from 'axios';

// TODO: replace with the base-URL constant/env your project already uses.
const API_BASE = 'https://api.omada-clasico.com/api/v1';

const api = axios.create({ baseURL: API_BASE, headers: { Accept: 'application/json' } });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const isNoticeAdmin = () => {
  try {
    return JSON.parse(localStorage.getItem('userInfo'))?.user_role === 'ADMIN';
  } catch (e) {
    return false;
  }
};

/** "2026-12-01T09:00" (datetime-local) -> "2026-12-01 09:00:00" (API format) */
export const toApiDate = (v) => (v ? `${v.replace('T', ' ')}${v.length === 16 ? ':00' : ''}` : '');
/** "2026-12-01 09:00:00" -> "2026-12-01T09:00" */
export const toInputDate = (v) => (v ? v.slice(0, 16).replace(' ', 'T') : '');

/** Laravel validation errors -> one readable string */
export const apiErrorMessage = (err) => {
  const d = err?.response?.data;
  if (d?.errors) return Object.values(d.errors).flat().join(' ');
  return d?.message || err?.message || 'Something went wrong';
};

export const noticeApi = {
  // employee
  list: (params) => api.get('/notices', { params }).then((r) => r.data), // { data, links, meta }
  unreadCount: () => api.get('/notices/unread-count').then((r) => r.data.data.unread),
  show: (id) => api.get(`/notices/${id}`).then((r) => r.data.data),
  markRead: (id) => api.post(`/notices/${id}/read`).then((r) => r.data),

  // admin
  adminList: (params) => api.get('/admin/notices', { params }).then((r) => r.data),
  adminShow: (id) => api.get(`/admin/notices/${id}`).then((r) => r.data.data),
  adminSave: (id, formData) =>
    api.post(id ? `/admin/notices/${id}` : '/admin/notices', formData).then((r) => r.data),
  adminPublish: (id) => api.post(`/admin/notices/${id}/publish`).then((r) => r.data),
  adminDelete: (id) => api.delete(`/admin/notices/${id}`).then((r) => r.data),
  adminReaders: (id, params) =>
    api.get(`/admin/notices/${id}/readers`, { params }).then((r) => r.data.data),

  // target pickers (existing endpoints)
  departments: () => api.get('/all-departments', { params: { rows: 500 } }).then((r) => r.data.data || []),
  designations: () => api.get('/designation').then((r) => r.data.data || []),
  users: () => api.get('/user', { params: { rows: 500 } }).then((r) => r.data.data || []),
};
