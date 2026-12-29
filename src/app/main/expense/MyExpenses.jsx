import { useCallback, useEffect, useState } from 'react';
import {
  Box, Button, Chip, CircularProgress, MenuItem, Pagination, Paper, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, TextField, Typography,
} from '@mui/material';
import dayjs from 'dayjs';
import { toast } from 'react-toastify';
import ExpenseDetailsDialog from './ExpenseDetailsDialog';
import ExpenseFormDialog from './ExpenseFormDialog';
import { STATUS_META, apiErrorMessage, expenseApi, money } from './expenseApi';

const tableSx = {
  '& th': { fontSize: 13, fontWeight: 700, py: 1.25, bgcolor: 'action.hover' },
  '& td': { fontSize: 14, py: 1.25 },
  '& .MuiButton-root': { fontSize: 13 },
};

const YEARS = Array.from({ length: 5 }, (_, i) => dayjs().year() - i);

/** Employee: submit expense claims, follow their status, edit or cancel while still pending. */
export default function MyExpenses() {
  const [items, setItems] = useState([]);
  const [meta, setMeta] = useState({ last_page: 1 });
  const [summary, setSummary] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState('');
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState('');
  const [year, setYear] = useState('');
  const [form, setForm] = useState({ open: false, id: null, resubmit: null });
  const [viewId, setViewId] = useState(null);

  const loadList = useCallback(async () => {
    setLoading(true);
    setLoadError('');
    try {
      const res = await expenseApi.mineList({ page, status: status || undefined, year: year || undefined });
      setItems(res.data);
      setMeta(res.meta);
    } catch (e) {
      setItems([]);
      setLoadError(apiErrorMessage(e));
      toast.error(apiErrorMessage(e));
    } finally {
      setLoading(false);
    }
  }, [page, status, year]);

  const loadSummary = useCallback(() => {
    expenseApi.mineSummary().then(setSummary).catch(() => {});
  }, []);

  useEffect(() => { loadList(); }, [loadList]);
  useEffect(() => { loadSummary(); expenseApi.categories().then(setCategories).catch(() => {}); }, [loadSummary]);

  const refresh = () => { loadList(); loadSummary(); };

  const cancel = async (c) => {
    if (!window.confirm(`Cancel the claim "${c.title}"?`)) return;
    try {
      const res = await expenseApi.mineCancel(c.id);
      toast.success(res.message);
      refresh();
    } catch (e) {
      toast.error(apiErrorMessage(e));
    }
  };

  const cards = summary ? [
    { label: 'Pending review', value: money(summary.pending.amount), sub: `${summary.pending.count} claim(s)`, key: 'pending' },
    { label: 'Approved, awaiting payment', value: money(summary.awaiting_payment.amount), sub: `${summary.awaiting_payment.count} claim(s)`, key: 'approved' },
    { label: 'Reimbursed', value: money(summary.reimbursed.amount), sub: `${summary.reimbursed.count} claim(s)`, key: 'reimbursed' },
    { label: 'Rejected', value: summary.rejected.count, sub: 'claim(s)', key: 'rejected' },
  ] : [];

  return (
    <Box className="p-24" sx={{ width: '100%', maxWidth: 1300, mx: 'auto' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1.5, mb: 2 }}>
        <Typography variant="h5" fontWeight={700}>My Expenses</Typography>
        <Button variant="contained" onClick={() => setForm({ open: true, id: null, resubmit: null })}>New claim</Button>
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }, gap: 1.5, mb: 2 }}>
        {cards.map((c) => (
          <Paper
            key={c.key} variant="outlined" onClick={() => { setStatus(c.key); setPage(1); }}
            sx={{ p: 1.5, cursor: 'pointer', borderColor: status === c.key ? 'primary.main' : 'divider', bgcolor: status === c.key ? 'rgba(55, 48, 163, 0.06)' : 'background.paper' }}
          >
            <Typography variant="h6" fontWeight={700}>{c.value}</Typography>
            <Typography variant="caption" color="text.secondary" display="block">{c.label}</Typography>
            <Typography variant="caption" color="text.secondary">{c.sub}</Typography>
          </Paper>
        ))}
      </Box>

      <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', mb: 2 }}>
        <TextField select size="small" label="Status" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} sx={{ minWidth: 170 }}>
          <MenuItem value="">All</MenuItem>
          {Object.keys(STATUS_META).map((s) => <MenuItem key={s} value={s}>{STATUS_META[s].label}</MenuItem>)}
        </TextField>
        <TextField select size="small" label="Year" value={year} onChange={(e) => { setYear(e.target.value); setPage(1); }} sx={{ minWidth: 130 }}>
          <MenuItem value="">All years</MenuItem>
          {YEARS.map((y) => <MenuItem key={y} value={y}>{y}</MenuItem>)}
        </TextField>
      </Box>

      <TableContainer component={Paper} variant="outlined">
        <Table sx={tableSx}>
          <TableHead>
            <TableRow>
              <TableCell>Date</TableCell><TableCell>Title</TableCell><TableCell>Category</TableCell>
              <TableCell align="right">Claimed</TableCell><TableCell align="right">Approved</TableCell>
              <TableCell>Status</TableCell><TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading && (
              <TableRow><TableCell colSpan={7} align="center"><CircularProgress size={24} /></TableCell></TableRow>
            )}
            {!loading && items.map((c) => (
              <TableRow key={c.id} hover>
                <TableCell>{c.expense_date}</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>
                  {c.title}
                  {c.status === 'rejected' && c.review.note && (
                    <Typography variant="caption" display="block" color="error">Reason: {c.review.note}</Typography>
                  )}
                  {c.resubmitted_as_id && (
                    <Typography variant="caption" display="block" color="text.secondary">Resubmitted as claim #{c.resubmitted_as_id}</Typography>
                  )}
                  {c.resubmitted_from_id && (
                    <Typography variant="caption" display="block" color="text.secondary">Resubmitted from claim #{c.resubmitted_from_id}</Typography>
                  )}
                </TableCell>
                <TableCell>{c.category?.name || '-'}</TableCell>
                <TableCell align="right">{money(c.amount)}</TableCell>
                <TableCell align="right">{c.approved_amount != null ? money(c.approved_amount) : '-'}</TableCell>
                <TableCell><Chip size="small" color={STATUS_META[c.status]?.color} label={STATUS_META[c.status]?.label || c.status} /></TableCell>
                <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                  <Button size="small" onClick={() => setViewId(c.id)}>View</Button>
                  {c.can_edit && <Button size="small" onClick={() => setForm({ open: true, id: c.id, resubmit: null })}>Edit</Button>}
                  {c.can_cancel && <Button size="small" color="error" onClick={() => cancel(c)}>Cancel</Button>}
                  {c.can_resubmit && (
                    <Button size="small" onClick={() => setForm({ open: true, id: null, resubmit: c })}>Edit &amp; resubmit</Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
            {!loading && items.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ py: 6, color: loadError ? 'error.main' : 'text.secondary' }}>
                  {loadError ? `Could not load claims: ${loadError}` : 'No expense claims yet.'}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {meta.last_page > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
          <Pagination count={meta.last_page} page={page} onChange={(_, p) => setPage(p)} />
        </Box>
      )}

      <ExpenseFormDialog
        open={form.open} claimId={form.id} resubmitFrom={form.resubmit} categories={categories}
        onClose={() => setForm({ open: false, id: null, resubmit: null })} onSaved={refresh}
      />
      <ExpenseDetailsDialog claimId={viewId} onClose={() => setViewId(null)} />
    </Box>
  );
}
