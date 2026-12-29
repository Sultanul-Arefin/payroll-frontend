import { useCallback, useEffect, useState } from 'react';
import {
  Box, Button, CircularProgress, MenuItem, Pagination, Paper, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, TextField, Typography,
} from '@mui/material';
import { toast } from 'react-toastify';
import PensionDetailsDialog from './PensionDetailsDialog';
import { apiErrorMessage, isPensionAdmin, money, pensionApi } from './pensionApi';

const tableSx = {
  '& th': { fontSize: 13, fontWeight: 700, py: 1.25, bgcolor: 'action.hover' },
  '& td': { fontSize: 14, py: 1.25 },
  '& .MuiButton-root': { fontSize: 13 },
};

/** Admin: pension total of the whole company and of each employee. "Details" shows month by month. */
export default function AdminPension() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState('');
  const [page, setPage] = useState(1);
  const [year, setYear] = useState('');
  const [search, setSearch] = useState('');
  const [query, setQuery] = useState('');
  const [details, setDetails] = useState(null); // employee id

  const admin = isPensionAdmin();

  const load = useCallback(async () => {
    if (!admin) return;
    setLoading(true);
    setLoadError('');
    try {
      setData(await pensionApi.summary({ page, year: year || undefined, search: query || undefined }));
    } catch (e) {
      setLoadError(apiErrorMessage(e));
      toast.error(apiErrorMessage(e));
    } finally {
      setLoading(false);
    }
  }, [admin, page, year, query]);

  useEffect(() => { load(); }, [load]);

  // Debounce the search box
  useEffect(() => {
    const t = setTimeout(() => { setPage(1); setQuery(search.trim()); }, 400);
    return () => clearTimeout(t);
  }, [search]);

  if (!admin) return <Typography className="p-24">You do not have access to this page.</Typography>;

  const totals = data?.totals;
  const rows = data?.employees?.data || [];
  const lastPage = data?.employees?.last_page || 1;

  const cards = totals ? [
    { label: 'Employee contribution', value: money(totals.employee_total) },
    { label: 'Company contribution', value: money(totals.company_total) },
    { label: 'Total pension', value: money(totals.total), highlight: true },
    { label: 'Employees', value: totals.employees },
  ] : [];

  return (
    <Box className="p-24" sx={{ width: '100%', maxWidth: 1400, mx: 'auto' }}>
      <Typography variant="h5" fontWeight={700} sx={{ mb: 2 }}>Pension Scheme</Typography>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }, gap: 1.5, mb: 2 }}>
        {cards.map((c) => (
          <Paper
            key={c.label} variant="outlined"
            sx={{ p: 1.5, borderColor: c.highlight ? 'primary.main' : 'divider', bgcolor: c.highlight ? 'rgba(55, 48, 163, 0.06)' : 'background.paper' }}
          >
            <Typography variant="h6" fontWeight={700}>{c.value}</Typography>
            <Typography variant="caption" color="text.secondary">{c.label}</Typography>
          </Paper>
        ))}
      </Box>

      <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', mb: 2 }}>
        <TextField size="small" placeholder="Search employee name or email" value={search} onChange={(e) => setSearch(e.target.value)} sx={{ minWidth: 300 }} />
        <TextField select size="small" label="Year" value={year} onChange={(e) => { setYear(e.target.value); setPage(1); }} sx={{ minWidth: 140 }}>
          <MenuItem value="">All years</MenuItem>
          {(data?.years || []).map((y) => <MenuItem key={y} value={y}>{y}</MenuItem>)}
        </TextField>
      </Box>

      <TableContainer component={Paper} variant="outlined">
        <Table sx={tableSx}>
          <TableHead>
            <TableRow>
              <TableCell>Employee</TableCell>
              <TableCell>Department</TableCell>
              <TableCell align="right">Employee contribution</TableCell>
              <TableCell align="right">Company contribution</TableCell>
              <TableCell align="right">Total</TableCell>
              <TableCell align="right">Payslips</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading && (
              <TableRow><TableCell colSpan={7} align="center"><CircularProgress size={24} /></TableCell></TableRow>
            )}
            {!loading && rows.map((r) => (
              <TableRow key={r.employee_id} hover>
                <TableCell>
                  <b>{r.name}</b>
                  <Typography variant="caption" display="block" color="text.secondary">{r.email}</Typography>
                </TableCell>
                <TableCell>{r.department || '-'}</TableCell>
                <TableCell align="right">{money(r.employee_total)}</TableCell>
                <TableCell align="right">{money(r.company_total)}</TableCell>
                <TableCell align="right" sx={{ fontWeight: 600 }}>{money(r.total)}</TableCell>
                <TableCell align="right">{r.payslips_count}</TableCell>
                <TableCell align="right">
                  <Button size="small" onClick={() => setDetails(r.employee_id)}>Details</Button>
                </TableCell>
              </TableRow>
            ))}
            {!loading && rows.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ py: 6, color: loadError ? 'error.main' : 'text.secondary' }}>
                  {loadError ? `Could not load pension data: ${loadError}` : 'No pension contributions found.'}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {lastPage > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
          <Pagination count={lastPage} page={page} onChange={(_, p) => setPage(p)} />
        </Box>
      )}

      <PensionDetailsDialog open={Boolean(details)} employeeId={details} onClose={() => setDetails(null)} />
    </Box>
  );
}
