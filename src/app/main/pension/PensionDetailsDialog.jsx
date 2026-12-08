import { useEffect, useState } from 'react';
import {
  Box, Button, Chip, CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography,
} from '@mui/material';
import { toast } from 'react-toastify';
import { apiErrorMessage, money, pensionApi } from './pensionApi';

const tableSx = {
  '& th': { fontSize: 13, fontWeight: 700, py: 1.25, bgcolor: 'action.hover' },
  '& td': { fontSize: 14, py: 1.25 },
};

/**
 * Month-wise pension: what the employee paid and what the company paid, month by month.
 * employeeId = a user id (admin) or null for "me".
 */
export default function PensionDetailsDialog({ open, employeeId, onClose }) {
  const [year, setYear] = useState('');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => { if (open) { setYear(''); setData(null); } }, [open, employeeId]);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    setLoading(true);
    const params = { year: year || undefined };
    (employeeId ? pensionApi.employee(employeeId, params) : pensionApi.mine(params))
      .then((d) => { if (!cancelled) setData(d); })
      .catch((e) => { toast.error(apiErrorMessage(e)); onClose(); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, employeeId, year]);

  const months = data?.months || [];
  const totals = data?.totals;

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="lg">
      <DialogTitle sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap' }}>
        <Box>
          Pension scheme: month-wise details
          {data?.employee && (
            <Typography variant="body2" color="text.secondary">
              {data.employee.name} ({data.employee.email}){data.employee.department ? `, ${data.employee.department}` : ''}
            </Typography>
          )}
        </Box>
        <TextField select size="small" label="Year" value={year} onChange={(e) => setYear(e.target.value)} sx={{ minWidth: 140 }}>
          <MenuItem value="">All years</MenuItem>
          {(data?.years || []).map((y) => <MenuItem key={y} value={y}>{y}</MenuItem>)}
        </TextField>
      </DialogTitle>

      <DialogContent dividers>
        {totals && (
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}>
            <Chip label={`Employee contribution: ${money(totals.employee_total)}`} />
            <Chip label={`Company contribution: ${money(totals.company_total)}`} />
            <Chip color="primary" label={`Total: ${money(totals.total)}`} />
          </Box>
        )}

        {loading && !data ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}><CircularProgress size={28} /></Box>
        ) : (
          <TableContainer sx={{ opacity: loading ? 0.5 : 1 }}>
            <Table sx={tableSx}>
              <TableHead>
                <TableRow>
                  <TableCell>Month</TableCell>
                  <TableCell align="right">Base (gross pay)</TableCell>
                  <TableCell align="right">Employee rate</TableCell>
                  <TableCell align="right">Employee contribution</TableCell>
                  <TableCell align="right">Company rate</TableCell>
                  <TableCell align="right">Company contribution</TableCell>
                  <TableCell align="right">Total</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {months.map((m) => (
                  <TableRow key={m.month} hover>
                    <TableCell sx={{ fontWeight: 600 }}>
                      {m.label}
                      {m.items.length > 1 && (
                        <Typography variant="caption" display="block" color="text.secondary">
                          {m.items.map((i) => i.name).join(' + ')}
                        </Typography>
                      )}
                    </TableCell>
                    <TableCell align="right">{money(m.base)}</TableCell>
                    <TableCell align="right">{m.items.map((i) => i.employee_rate).join(' + ')}</TableCell>
                    <TableCell align="right">{money(m.employee_amount)}</TableCell>
                    <TableCell align="right">{m.items.map((i) => i.company_rate).join(' + ')}</TableCell>
                    <TableCell align="right">{money(m.company_amount)}</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 600 }}>{money(m.total)}</TableCell>
                  </TableRow>
                ))}
                {months.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={7} align="center" sx={{ py: 5, color: 'text.secondary' }}>
                      No pension contributions found.
                    </TableCell>
                  </TableRow>
                )}
                {months.length > 0 && totals && (
                  <TableRow sx={{ '& td': { fontWeight: 700, bgcolor: 'action.hover' } }}>
                    <TableCell>Total ({totals.months} {totals.months === 1 ? 'month' : 'months'})</TableCell>
                    <TableCell />
                    <TableCell />
                    <TableCell align="right">{money(totals.employee_total)}</TableCell>
                    <TableCell />
                    <TableCell align="right">{money(totals.company_total)}</TableCell>
                    <TableCell align="right">{money(totals.total)}</TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </DialogContent>
      <DialogActions><Button onClick={onClose}>Close</Button></DialogActions>
    </Dialog>
  );
}
