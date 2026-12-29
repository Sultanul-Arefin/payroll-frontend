import { useCallback, useEffect, useState } from 'react';
import {
  Box, Button, Chip, CircularProgress, Menu, MenuItem, Pagination, Paper, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, TextField, Typography,
} from '@mui/material';
import { toast } from 'react-toastify';
import ExpenseAuditLogDialog from './ExpenseAuditLogDialog';
import ExpenseCategoriesDialog from './ExpenseCategoriesDialog';
import ExpenseDetailsDialog from './ExpenseDetailsDialog';
import ExpenseReimburseDialog from './ExpenseReimburseDialog';
import ExpenseReviewDialog from './ExpenseReviewDialog';
import { STATUS_META, apiErrorMessage, expenseApi, money } from './expenseApi';
import useExpensePermissions from './useExpensePermissions';

const tableSx = {
  '& th': { fontSize: 13, fontWeight: 700, py: 1.25, bgcolor: 'action.hover' },
  '& td': { fontSize: 14, py: 1.25 },
  '& .MuiButton-root': { fontSize: 13 },
};

/** Admin: review everyone's claims (approve / reject) and record the reimbursement. */
export default function AdminExpenses() {
  const [items, setItems] = useState([]);
  const [meta, setMeta] = useState({ last_page: 1 });
  const [summary, setSummary] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState('');

  const [page, setPage] = useState(1);
  const [status, setStatus] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [search, setSearch] = useState('');
  const [query, setQuery] = useState('');

  const [viewId, setViewId] = useState(null);
  const [review, setReview] = useState({ claim: null, mode: null });
  const [reimburse, setReimburse] = useState(null);
  const [catOpen, setCatOpen] = useState(false);
  const [auditOpen, setAuditOpen] = useState(false);
  const [exportAnchor, setExportAnchor] = useState(null);
  const [exporting, setExporting] = useState(false);

  // What this user's role may do is decided on the server (Modules/Expense/Config/config.php).
  const can = useExpensePermissions();
  const admin = Boolean(can?.view);

  const loadList = useCallback(async () => {
    if (!admin) return;
    setLoading(true);
    setLoadError('');
    try {
      const res = await expenseApi.adminList({
        page,
        status: status || undefined,
        category_id: categoryId || undefined,
        from: from || undefined,
        to: to || undefined,
        search: query || undefined,
      });
      setItems(res.data);
      setMeta(res.meta);
    } catch (e) {
      setItems([]);
      setLoadError(apiErrorMessage(e));
      toast.error(apiErrorMessage(e));
    } finally {
      setLoading(false);
    }
  }, [admin, page, status, categoryId, from, to, query]);

  const loadSummary = useCallback(() => {
    if (admin) expenseApi.adminSummary().then(setSummary).catch(() => {});
  }, [admin]);

  const loadCategories = useCallback(() => {
    if (admin) expenseApi.categories().then(setCategories).catch(() => {});
  }, [admin]);

  useEffect(() => { loadList(); }, [loadList]);
  useEffect(() => { loadSummary(); loadCategories(); }, [loadSummary, loadCategories]);

  // Debounce the search box
  useEffect(() => {
    const t = setTimeout(() => { setPage(1); setQuery(search.trim()); }, 400);
    return () => clearTimeout(t);
  }, [search]);

  if (can === null) return <Box sx={{ display: 'flex', justifyContent: 'center', p: 6 }}><CircularProgress /></Box>;
  if (!admin) return <Typography className="p-24">You do not have access to this page.</Typography>;

  const refresh = () => { loadList(); loadSummary(); };

  // Same filters as the list, so the report matches what is on the screen.
  const filterParams = {
    status: status || undefined, category_id: categoryId || undefined, from: from || undefined,
    to: to || undefined, search: query || undefined,
  };

  const download = async (format) => {
    setExportAnchor(null);
    setExporting(true);
    try {
      await expenseApi.exportReport(format, filterParams);
    } catch (e) {
      toast.error(apiErrorMessage(e));
    } finally {
      setExporting(false);
    }
  };
  const pick = (s) => { setStatus(s); setPage(1); };

  const cards = summary ? [
    { label: 'Pending review', value: summary.pending.count, sub: money(summary.pending.amount), key: 'pending' },
    { label: 'Approved, to be paid', value: money(summary.awaiting_payment.amount), sub: `${summary.awaiting_payment.count} claim(s)`, key: 'approved' },
    { label: 'Reimbursed this month', value: money(summary.reimbursed_this_month), sub: `${summary.reimbursed.count} claim(s) in total`, key: 'reimbursed' },
    { label: 'Rejected', value: summary.rejected.count, sub: 'claim(s)', key: 'rejected' },
  ] : [];

  return (
    <Box className="p-24" sx={{ width: '100%', maxWidth: 1400, mx: 'auto' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1.5, mb: 2 }}>
        <Typography variant="h5" fontWeight={700}>Expense Management</Typography>
        <Box sx={{ display: 'flex', gap: 1.5 }}>
          <Button variant="outlined" onClick={() => setAuditOpen(true)}>Audit log</Button>
          {can.export && (
            <Button variant="outlined" disabled={exporting} onClick={(e) => setExportAnchor(e.currentTarget)}>
              {exporting ? 'Preparing…' : 'Export'}
            </Button>
          )}
          {can.manage && <Button variant="outlined" onClick={() => setCatOpen(true)}>Categories &amp; limits</Button>}
        </Box>
        <Menu anchorEl={exportAnchor} open={Boolean(exportAnchor)} onClose={() => setExportAnchor(null)}>
          <MenuItem onClick={() => download('xlsx')}>Excel (.xlsx)</MenuItem>
          <MenuItem onClick={() => download('pdf')}>PDF</MenuItem>
        </Menu>
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }, gap: 1.5, mb: 2 }}>
        {cards.map((c) => (
          <Paper
            key={c.key} variant="outlined" onClick={() => pick(status === c.key ? '' : c.key)}
            sx={{ p: 1.5, cursor: 'pointer', borderColor: status === c.key ? 'primary.main' : 'divider', bgcolor: status === c.key ? 'rgba(55, 48, 163, 0.06)' : 'background.paper' }}
          >
            <Typography variant="h6" fontWeight={700}>{c.value}</Typography>
            <Typography variant="caption" color="text.secondary" display="block">{c.label}</Typography>
            <Typography variant="caption" color="text.secondary">{c.sub}</Typography>
          </Paper>
        ))}
      </Box>

      <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', mb: 2 }}>
        <TextField size="small" placeholder="Search title, employee name or email" value={search} onChange={(e) => setSearch(e.target.value)} sx={{ minWidth: 290 }} />
        <TextField select size="small" label="Status" value={status} onChange={(e) => pick(e.target.value)} sx={{ minWidth: 150 }}>
          <MenuItem value="">All</MenuItem>
          {Object.keys(STATUS_META).map((s) => <MenuItem key={s} value={s}>{STATUS_META[s].label}</MenuItem>)}
        </TextField>
        <TextField select size="small" label="Category" value={categoryId} onChange={(e) => { setCategoryId(e.target.value); setPage(1); }} sx={{ minWidth: 160 }}>
          <MenuItem value="">All</MenuItem>
          {categories.map((c) => <MenuItem key={c.id} value={c.id}>{c.name}</MenuItem>)}
        </TextField>
        <TextField size="small" type="date" label="Expense from" value={from} InputLabelProps={{ shrink: true }} onChange={(e) => { setFrom(e.target.value); setPage(1); }} />
        <TextField size="small" type="date" label="Expense to" value={to} InputLabelProps={{ shrink: true }} onChange={(e) => { setTo(e.target.value); setPage(1); }} />
      </Box>

      <TableContainer component={Paper} variant="outlined">
        <Table sx={tableSx}>
          <TableHead>
            <TableRow>
              <TableCell>Employee</TableCell><TableCell>Date</TableCell><TableCell>Title</TableCell>
              <TableCell>Category</TableCell><TableCell align="right">Claimed</TableCell>
              <TableCell align="right">To pay</TableCell><TableCell>Status</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading && (
              <TableRow><TableCell colSpan={8} align="center"><CircularProgress size={24} /></TableCell></TableRow>
            )}
            {!loading && items.map((c) => (
              <TableRow key={c.id} hover>
                <TableCell>
                  <b>{c.user?.name}</b>
                  <Typography variant="caption" display="block" color="text.secondary">{c.user?.email}</Typography>
                </TableCell>
                <TableCell>{c.expense_date}</TableCell>
                <TableCell>{c.title}</TableCell>
                <TableCell>{c.category?.name || '-'}</TableCell>
                <TableCell align="right">{money(c.amount)}</TableCell>
                <TableCell align="right" sx={{ fontWeight: 600 }}>
                  {['approved', 'reimbursed'].includes(c.status) ? money(c.payable_amount) : '-'}
                </TableCell>
                <TableCell><Chip size="small" color={STATUS_META[c.status]?.color} label={STATUS_META[c.status]?.label || c.status} /></TableCell>
                <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                  <Button size="small" onClick={() => setViewId(c.id)}>View</Button>
                  {can.approve && c.status === 'pending' && <Button size="small" onClick={() => setReview({ claim: c, mode: 'approve' })}>Approve</Button>}
                  {can.approve && c.status === 'pending' && <Button size="small" color="error" onClick={() => setReview({ claim: c, mode: 'reject' })}>Reject</Button>}
                  {can.pay && c.status === 'approved' && <Button size="small" onClick={() => setReimburse(c)}>Mark paid</Button>}
                </TableCell>
              </TableRow>
            ))}
            {!loading && items.length === 0 && (
              <TableRow>
                <TableCell colSpan={8} align="center" sx={{ py: 6, color: loadError ? 'error.main' : 'text.secondary' }}>
                  {loadError ? `Could not load claims: ${loadError}` : 'No expense claims found.'}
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

      <ExpenseDetailsDialog claimId={viewId} admin onClose={() => setViewId(null)} />
      <ExpenseReviewDialog claim={review.claim} mode={review.mode} onClose={() => setReview({ claim: null, mode: null })} onDone={refresh} />
      <ExpenseReimburseDialog claim={reimburse} onClose={() => setReimburse(null)} onDone={refresh} />
      <ExpenseAuditLogDialog open={auditOpen} onClose={() => setAuditOpen(false)} />
      <ExpenseCategoriesDialog open={catOpen} onClose={() => setCatOpen(false)} onChanged={() => { loadCategories(); loadList(); }} />
    </Box>
  );
}
