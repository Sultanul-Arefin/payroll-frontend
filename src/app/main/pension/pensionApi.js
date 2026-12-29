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

export const isPensionAdmin = () => {
  try {
    return JSON.parse(localStorage.getItem('userInfo'))?.user_role === 'ADMIN';
  } catch (e) {
    return false;
  }
};

/** 17548 -> "17,548.00" */
export const money = (n) => Number(n || 0).toLocaleString(undefined, {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export const apiErrorMessage = (err) => {
  const d = err?.response?.data;
  if (d?.errors) return Object.values(d.errors).flat().join(' ');
  return d?.message || err?.message || 'Something went wrong';
};

export const pensionApi = {
  // admin: totals + one row per employee
  summary: (params) => api.get('/admin/pension/summary', { params }).then((r) => r.data.data),
  // admin: one employee, month-wise
  employee: (userId, params) => api.get(`/admin/pension/employee/${userId}`, { params }).then((r) => r.data.data),
  // any logged-in user: my own, month-wise
  mine: (params) => api.get('/my-pension', { params }).then((r) => r.data.data),
};
