import { useCallback, useEffect, useState } from 'react';
import {
  Box, Button, Chip, CircularProgress, MenuItem, Pagination, Paper, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, TextField, Typography,
} from '@mui/material';
import { toast } from 'react-toastify';
import AssetAssignDialog from './AssetAssignDialog';
import AssetCategoriesDialog from './AssetCategoriesDialog';
import AssetFormDialog from './AssetFormDialog';
import AssetHistoryDialog from './AssetHistoryDialog';
import AssetReturnDialog from './AssetReturnDialog';
import { STATUS_META, apiErrorMessage, assetApi, isAssetAdmin } from './assetApi';

// Regular size table: 14px text, normal row height, clear header.
const tableSx = {
  '& th': { fontSize: 13, fontWeight: 700, py: 1.25, bgcolor: 'action.hover' },
  '& td': { fontSize: 14, py: 1.25 },
  '& .MuiButton-root': { fontSize: 13 },
};

export default function AdminAssets() {
  const [items, setItems] = useState([]);
  const [meta, setMeta] = useState({ last_page: 1 });
  const [summary, setSummary] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState('');

  const [page, setPage] = useState(1);
  const [status, setStatus] = useState('');
  const [warranty, setWarranty] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [search, setSearch] = useState('');
  const [query, setQuery] = useState('');

  const [form, setForm] = useState({ open: false, id: null });
  const [assignTo, setAssignTo] = useState(null);
  const [returnFrom, setReturnFrom] = useState(null);
  const [historyId, setHistoryId] = useState(null);
  const [catOpen, setCatOpen] = useState(false);
  const [employees, setEmployees] = useState([]);
  const [assignedTo, setAssignedTo] = useState('');

  const admin = isAssetAdmin();

  const loadList = useCallback(async () => {
    if (!admin) return;
    setLoading(true);
    setLoadError('');
    try {
      const res = await assetApi.list({
        page,
        status: status || undefined,
        warranty: warranty || undefined,
        category_id: categoryId || undefined,
        assigned_to: assignedTo || undefined,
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
  }, [admin, page, status, warranty, categoryId,assignedTo, query]);

  const loadSummary = useCallback(() => {
    if (admin) assetApi.summary().then(setSummary).catch(() => {});
  }, [admin]);

  const loadCategories = useCallback(() => {
    if (admin) assetApi.categories().then(setCategories).catch(() => {});
  }, [admin]);

   // Load employees
  const loadEmployees = useCallback(async () => {
  if (!admin) return;

  try {
    const res = await assetApi.users();
    setEmployees(res || []);
  } catch (e) {
    toast.error(apiErrorMessage(e));
  }
}, [admin]);

  useEffect(() => { loadList(); }, [loadList]);
  useEffect(() => { loadSummary(); loadCategories(); }, [loadSummary, loadCategories]);
  useEffect(() => {loadEmployees();}, [loadEmployees]);

  // Debounce the search box
  useEffect(() => {
    const t = setTimeout(() => { setPage(1); setQuery(search.trim()); }, 400);
    return () => clearTimeout(t);
  }, [search]);

  if (!admin) return <Typography className="p-24">You do not have access to this page.</Typography>;

  const refresh = () => { loadList(); loadSummary(); };

  const remove = async (a) => {
    if (!window.confirm(`Delete "${a.name}" (${a.asset_tag})?`)) return;
    try {
      const res = await assetApi.remove(a.id);
      toast.success(res.message);
      refresh();
    } catch (e) {
      toast.error(apiErrorMessage(e));
    }
  };

  const pick = (s, w = '') => { setStatus(s); setWarranty(w); setPage(1); };

  const cards = summary ? [
    { label: 'Total', value: summary.total, onClick: () => pick(''), active: !status && !warranty },
    ...Object.keys(STATUS_META).map((s) => ({
      label: STATUS_META[s].label, value: summary.by_status[s], onClick: () => pick(s), active: status === s,
    })),
    { label: 'Warranty ending soon', value: summary.warranty_expiring, onClick: () => pick('', 'expiring'), active: warranty === 'expiring' },
  ] : [];

  return (
    <Box className="p-24" sx={{ width: '100%', maxWidth: 1400, mx: 'auto' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1.5, mb: 2 }}>
        <Typography variant="h5" fontWeight={700}>Asset Management</Typography>
        <Box sx={{ display: 'flex', gap: 1.5 }}>
          <Button variant="outlined" onClick={() => setCatOpen(true)}>Categories</Button>
          <Button variant="contained" onClick={() => setForm({ open: true, id: null })}>Add asset</Button>
        </Box>
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(7, 1fr)' }, gap: 1.5, mb: 2 }}>
        {cards.map((c) => (
          <Paper
            key={c.label} variant="outlined" onClick={c.onClick}
            sx={{
              p: 1.5, cursor: 'pointer', borderColor: c.active ? 'primary.main' : 'divider',
              bgcolor: c.active ? 'rgba(55, 48, 163, 0.06)' : 'background.paper',
            }}
          >
            <Typography variant="h6" fontWeight={700}>{c.value}</Typography>
            <Typography variant="caption" color="text.secondary">{c.label}</Typography>
          </Paper>
        ))}
      </Box>

      <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', mb: 2 }}>
        <TextField size="small" placeholder="Search name, tag, serial, brand" value={search} onChange={(e) => setSearch(e.target.value)} sx={{ minWidth: 300 }} />
        <TextField select size="small" label="Category" value={categoryId} onChange={(e) => { setCategoryId(e.target.value); setPage(1); }} sx={{ minWidth: 170 }}>
          <MenuItem value="">All</MenuItem>
          {categories.map((c) => <MenuItem key={c.id} value={c.id}>{c.name}</MenuItem>)}
        </TextField>
     <TextField
      select
      size="small"
      label="Employee"
      value={assignedTo}
      onChange={(e) => {
        setAssignedTo(e.target.value);
        setPage(1);
      }}
      sx={{ minWidth: 200 }}
    >
      <MenuItem value="">All Employees</MenuItem>

      {employees.map((employee) => (
        <MenuItem key={employee.id} value={employee.id}>
          {employee.name}
        </MenuItem>
      ))}
    </TextField>
        <TextField select size="small" label="Status" value={status} onChange={(e) => pick(e.target.value)} sx={{ minWidth: 160 }}>
          <MenuItem value="">All</MenuItem>
          {Object.keys(STATUS_META).map((s) => <MenuItem key={s} value={s}>{STATUS_META[s].label}</MenuItem>)}
        </TextField>
      </Box>

      <TableContainer component={Paper} variant="outlined">
        <Table sx={tableSx}>
          <TableHead sx={{ bgcolor: 'action.hover', '& th': { fontWeight: 700 } }}>
            <TableRow>
              <TableCell>Tag</TableCell><TableCell>Asset</TableCell><TableCell>Serial No</TableCell><TableCell>Category</TableCell>
              <TableCell>Condition</TableCell><TableCell>Status</TableCell><TableCell>Assigned to</TableCell>
              <TableCell>Warranty</TableCell><TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading && (
              <TableRow><TableCell colSpan={9} align="center"><CircularProgress size={24} /></TableCell></TableRow>
            )}
            {!loading && items.map((a) => (
              <TableRow key={a.id} hover>
                <TableCell sx={{ fontWeight: 600 }}>{a.asset_tag}</TableCell>
                <TableCell>
                  {a.name}
                  {(a.brand || a.model) && (
                    <Typography variant="caption" display="block" color="text.secondary">{[a.brand, a.model].filter(Boolean).join(' ')}</Typography>
                  )}
                </TableCell>
                <TableCell>{a.serial_number || '-'}</TableCell>
                <TableCell>{a.category?.name || '-'}</TableCell>
                <TableCell sx={{ textTransform: 'capitalize' }}>{a.condition}</TableCell>
                <TableCell><Chip size="small" color={STATUS_META[a.status]?.color} label={STATUS_META[a.status]?.label || a.status} /></TableCell>
                <TableCell>
                  {a.current_assignment ? (
                    <>
                      {a.current_assignment.user?.name}
                      <Typography variant="caption" display="block" color="text.secondary">since {a.current_assignment.assigned_at}</Typography>
                    </>
                  ) : '-'}
                </TableCell>
                <TableCell>
                  {a.warranty_expires_at || '-'}
                  {a.warranty_status === 'expired' && <Chip size="small" color="error" label="Expired" sx={{ ml: 0.75 }} />}
                  {a.warranty_status === 'expiring' && <Chip size="small" color="warning" label="Ending soon" sx={{ ml: 0.75 }} />}
                </TableCell>
                <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                  {a.status === 'available' && <Button size="small" onClick={() => setAssignTo(a)}>Assign</Button>}
                  {a.status === 'assigned' && <Button size="small" onClick={() => setReturnFrom(a)}>Return</Button>}
                  <Button size="small" onClick={() => setHistoryId(a.id)}>History</Button>
                  <Button size="small" onClick={() => setForm({ open: true, id: a.id })}>Edit</Button>
                  <Button size="small" color="error" onClick={() => remove(a)}>Delete</Button>
                </TableCell>
              </TableRow>
            ))}
            {!loading && items.length === 0 && (
              <TableRow>
                <TableCell colSpan={9} align="center" sx={{ py: 6, color: loadError ? 'error.main' : 'text.secondary' }}>
                  {loadError ? `Could not load assets: ${loadError}` : 'No assets found.'}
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

      <AssetFormDialog
        open={form.open} assetId={form.id} categories={categories}
        onClose={() => setForm({ open: false, id: null })} onSaved={refresh}
      />
      <AssetAssignDialog asset={assignTo} onClose={() => setAssignTo(null)} onDone={refresh} />
      <AssetReturnDialog asset={returnFrom} onClose={() => setReturnFrom(null)} onDone={refresh} />
      <AssetHistoryDialog assetId={historyId} onClose={() => setHistoryId(null)} />
      <AssetCategoriesDialog open={catOpen} onClose={() => setCatOpen(false)} onChanged={() => { loadCategories(); loadList(); }} />
    </Box>
  );
}
