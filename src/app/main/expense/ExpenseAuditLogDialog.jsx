import { useEffect, useState } from 'react';
import {
  Box, Button, Chip, CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, Pagination,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography,
} from '@mui/material';
import { toast } from 'react-toastify';
import { ACTION_COLOR, AUDIT_ACTIONS, apiErrorMessage, expenseApi } from './expenseApi';

const tableSx = {
  '& th': { fontSize: 13, fontWeight: 700, py: 1.25, bgcolor: 'action.hover' },
  '& td': { fontSize: 13, py: 1.25, verticalAlign: 'top' },
};

/** Company-wide record of who changed an amount, approved, rejected, paid or cancelled a claim, and when. */
export default function ExpenseAuditLogDialog({ open, onClose }) {
  const [rows, setRows] = useState([]);
  const [lastPage, setLastPage] = useState(1);
  const [page, setPage] = useState(1);
  const [action, setAction] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => { if (open) { setPage(1); } }, [open]);

  useEffect(() => {
    if (!open) return;
    setLoading(true);
    expenseApi.auditLog({ page, action: action || undefined, from: from || undefined, to: to || undefined })
      .then((p) => { setRows(p.data); setLastPage(p.last_page || 1); })
      .catch((e) => toast.error(apiErrorMessage(e)))
      .finally(() => setLoading(false));
  }, [open, page, action, from, to]);

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="lg">
      <DialogTitle>Audit log</DialogTitle>
      <DialogContent dividers>
        <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', mb: 2 }}>
          <TextField select size="small" label="Action" value={action} onChange={(e) => { setAction(e.target.value); setPage(1); }} sx={{ minWidth: 170 }}>
            <MenuItem value="">All</MenuItem>
            {Object.keys(AUDIT_ACTIONS).map((a) => <MenuItem key={a} value={a}>{AUDIT_ACTIONS[a]}</MenuItem>)}
          </TextField>
          <TextField size="small" type="date" label="From" value={from} InputLabelProps={{ shrink: true }} onChange={(e) => { setFrom(e.target.value); setPage(1); }} />
          <TextField size="small" type="date" label="To" value={to} InputLabelProps={{ shrink: true }} onChange={(e) => { setTo(e.target.value); setPage(1); }} />
        </Box>

        <TableContainer>
          <Table sx={tableSx}>
            <TableHead>
              <TableRow>
                <TableCell>When</TableCell><TableCell>Claim</TableCell><TableCell>Employee</TableCell>
                <TableCell>Action</TableCell><TableCell>Done by</TableCell><TableCell>Details</TableCell><TableCell>IP</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading && (
                <TableRow><TableCell colSpan={7} align="center"><CircularProgress size={24} /></TableCell></TableRow>
              )}
              {!loading && rows.map((r) => (
                <TableRow key={r.id} hover>
                  <TableCell sx={{ whiteSpace: 'nowrap' }}>{r.at}</TableCell>
                  <TableCell>#{r.claim_id}<Typography variant="caption" display="block" color="text.secondary">{r.claim_title}</Typography></TableCell>
                  <TableCell>{r.employee || '-'}</TableCell>
                  <TableCell><Chip size="small" color={ACTION_COLOR[r.action] || 'default'} label={AUDIT_ACTIONS[r.action] || r.action} /></TableCell>
                  <TableCell>{r.by || '-'}</TableCell>
                  <TableCell sx={{ maxWidth: 320 }}>
                    {r.summary}
                    {r.note && <Typography variant="caption" display="block" color="text.secondary" sx={{ whiteSpace: 'pre-wrap' }}>{r.note}</Typography>}
                  </TableCell>
                  <TableCell>{r.ip_address || '-'}</TableCell>
                </TableRow>
              ))}
              {!loading && rows.length === 0 && (
                <TableRow><TableCell colSpan={7} align="center" sx={{ py: 5, color: 'text.secondary' }}>No records found.</TableCell></TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        {lastPage > 1 && (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
            <Pagination count={lastPage} page={page} onChange={(_, p) => setPage(p)} />
          </Box>
        )}
      </DialogContent>
      <DialogActions><Button onClick={onClose}>Close</Button></DialogActions>
    </Dialog>
  );
}
