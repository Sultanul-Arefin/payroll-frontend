import axios from 'axios';
import dayjs from 'dayjs';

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

export const STATUS_META = {
  pending: { label: 'Pending', color: 'warning' },
  approved: { label: 'Approved', color: 'info' },
  rejected: { label: 'Rejected', color: 'error' },
  reimbursed: { label: 'Reimbursed', color: 'success' },
  cancelled: { label: 'Cancelled', color: 'default' },
};

export const PAYMENT_METHODS = [
  { value: 'cash', label: 'Cash' },
  { value: 'bank_transfer', label: 'Bank transfer' },
  { value: 'mobile_banking', label: 'Mobile banking' },
  { value: 'cheque', label: 'Cheque' },
  { value: 'other', label: 'Other' },
];

export const AUDIT_ACTIONS = {
  submitted: 'Submitted',
  resubmitted: 'Resubmitted',
  edited: 'Edited',
  cancelled: 'Cancelled',
  approved: 'Approved',
  rejected: 'Rejected',
  reimbursed: 'Paid',
};

export const ACTION_COLOR = {
  submitted: 'default', resubmitted: 'default', edited: 'info', cancelled: 'default',
  approved: 'success', rejected: 'error', reimbursed: 'success',
};

/** 1250 -> "1,250.00" */
export const money = (n) => Number(n || 0).toLocaleString(undefined, {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** Laravel validation errors -> one readable string */
export const apiErrorMessage = (err) => {
  const d = err?.response?.data;
  if (d?.errors) return Object.values(d.errors).flat().join(' ');
  return d?.message || err?.message || 'Something went wrong';
};

/** "Looks like the same expense again": returns the message when the user may confirm and go on, else null. */
export const duplicateWarning = (err) => err?.response?.data?.errors?.possible_duplicate?.[0] || null;

/** The category's limits as one short hint, or '' when it has none. */
export const limitHint = (category) => {
  if (!category) return '';
  const parts = [];
  if (category.max_per_claim != null) parts.push(`up to ${money(category.max_per_claim)} per claim`);
  if (category.monthly_limit != null) parts.push(`up to ${money(category.monthly_limit)} per month`);
  return parts.length ? `Limit: ${parts.join(', ')}` : '';
};

/** A file download comes back as a blob, so an error message has to be read out of the blob first. */
async function unwrapBlobError(err) {
  const data = err?.response?.data;
  if (data instanceof Blob) {
    try {
      err.response.data = JSON.parse(await data.text());
    } catch (e) { /* keep as is */ }
  }
  throw err;
}

export const expenseApi = {
  // what this user's role may do
  permissions: () => api.get('/expense-permissions').then((r) => r.data.data),

  // categories (read: everyone, change: users with the "manage" permission)
  categories: () => api.get('/expense-categories').then((r) => r.data.data || []),
  addCategory: (body) => api.post('/admin/expense-categories', body).then((r) => r.data),
  updateCategory: (id, body) => api.put(`/admin/expense-categories/${id}`, body).then((r) => r.data),
  deleteCategory: (id) => api.delete(`/admin/expense-categories/${id}`).then((r) => r.data),

  // my claims
  mineList: (params) => api.get('/my-expenses', { params }).then((r) => r.data), // { data, links, meta }
  mineSummary: () => api.get('/my-expenses/summary').then((r) => r.data.data),
  mineShow: (id) => api.get(`/my-expenses/${id}`).then((r) => r.data.data),
  mineSave: (id, formData) => api.post(id ? `/my-expenses/${id}` : '/my-expenses', formData).then((r) => r.data),
  mineCancel: (id) => api.post(`/my-expenses/${id}/cancel`).then((r) => r.data),

  // admin
  adminList: (params) => api.get('/admin/expenses', { params }).then((r) => r.data),
  adminSummary: () => api.get('/admin/expenses/summary').then((r) => r.data.data),
  adminShow: (id) => api.get(`/admin/expenses/${id}`).then((r) => r.data.data),
  approve: (id, body) => api.post(`/admin/expenses/${id}/approve`, body).then((r) => r.data),
  reject: (id, body) => api.post(`/admin/expenses/${id}/reject`, body).then((r) => r.data),
  reimburse: (id, body) => api.post(`/admin/expenses/${id}/reimburse`, body).then((r) => r.data),
  auditLog: (params) => api.get('/admin/expenses/audit-log', { params }).then((r) => r.data.data), // paginator

  /** Downloads the Excel / PDF report for the given filters. */
  exportReport: async (format, params) => {
    const res = await api
      .get('/admin/expenses/export', { params: { ...params, format }, responseType: 'blob' })
      .catch(unwrapBlobError);

    const match = /filename="?([^";]+)"?/i.exec(res.headers['content-disposition'] || '');
    const name = match ? match[1] : `expense-report-${dayjs().format('YYYYMMDD-HHmm')}.${format}`;

    const url = URL.createObjectURL(res.data);
    const link = document.createElement('a');
    link.href = url;
    link.download = name;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  },
};
