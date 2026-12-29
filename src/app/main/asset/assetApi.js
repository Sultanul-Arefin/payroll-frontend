import axios from 'axios';

// Same API root the rest of the app uses (REACT_APP_API_ROOT already ends with /api/v1).
const api = axios.create({
  baseURL: process.env.REACT_APP_API_ROOT,
  headers: { Accept: 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const isAssetAdmin = () => {
  try {
    return JSON.parse(localStorage.getItem('userInfo'))?.user_role === 'ADMIN';
  } catch (e) {
    return false;
  }
};

export const STATUS_META = {
  available: { label: 'Available', color: 'success' },
  assigned: { label: 'Assigned', color: 'info' },
  maintenance: { label: 'Maintenance', color: 'warning' },
  retired: { label: 'Retired', color: 'default' },
  lost: { label: 'Lost', color: 'error' },
};

export const CONDITIONS = ['new', 'good', 'fair', 'poor', 'damaged'];

/** Laravel validation errors -> one readable string */
export const apiErrorMessage = (err) => {
  const d = err?.response?.data;
  if (d?.errors) return Object.values(d.errors).flat().join(' ');
  return d?.message || err?.message || 'Something went wrong';
};

/** '' -> null so optional fields are really cleared */
export const clean = (obj) => Object.fromEntries(
  Object.entries(obj).map(([k, v]) => [k, v === '' ? null : v]),
);

export const assetApi = {
  // admin
  summary: () => api.get('/admin/assets/summary').then((r) => r.data.data),
  list: (params) => api.get('/admin/assets', { params }).then((r) => r.data), // { data, links, meta }
  show: (id) => api.get(`/admin/assets/${id}`).then((r) => r.data.data),
  save: (id, body) => (id
    ? api.put(`/admin/assets/${id}`, body)
    : api.post('/admin/assets', body)).then((r) => r.data),
  remove: (id) => api.delete(`/admin/assets/${id}`).then((r) => r.data),
  assign: (id, body) => api.post(`/admin/assets/${id}/assign`, body).then((r) => r.data),
  giveBack: (id, body) => api.post(`/admin/assets/${id}/return`, body).then((r) => r.data),
  employeeAssets: (userId) => api.get(`/admin/assets/employee/${userId}`).then((r) => r.data.data),

  categories: () => api.get('/admin/asset-categories').then((r) => r.data.data || []),
  addCategory: (name) => api.post('/admin/asset-categories', { name }).then((r) => r.data),
  renameCategory: (id, name) => api.put(`/admin/asset-categories/${id}`, { name }).then((r) => r.data),
  deleteCategory: (id) => api.delete(`/admin/asset-categories/${id}`).then((r) => r.data),

  // any logged-in user
  mine: () => api.get('/my-assets').then((r) => r.data.data),

  // existing endpoint, used by the "assign to" picker
  users: () => api.get('/user', { params: { rows: 500 } })
    .then((r) => (r.data.data || []).filter((u) => Number(u.status) !== 0)), // skip disabled users
};
