import { useEffect, useState } from 'react';
import axios from 'axios';
import {
  Paper, TextField, Typography, Table, TableHead, TableBody,
  TableRow, TableCell, TableContainer, CircularProgress, Alert, Button, MenuItem,
} from '@mui/material';

const money = (v) => Number(v || 0).toLocaleString('en-US', { maximumFractionDigits: 2 });
const thisMonth = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
};

export default function MonthlySummary() {
  const [month, setMonth] = useState(thisMonth());
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [page, setPage] = useState(0);
  const [perPage, setPerPage] = useState(15);

  useEffect(() => {
    if (!month) return undefined;
    let active = true;
    setData(null);
    setPage(0);
    setError('');
    const token = localStorage.getItem('accessToken');
    axios
      .get(`${process.env.REACT_APP_API_ROOT}/payslips-monthly-summary`, {
        params: { month },
        headers: {
          Accept: 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      })
      .then((res) => {
        if (!active) return;
        if (Array.isArray(res.data?.rows)) setData(res.data);
        else setError('API theke thik data asheni. URL check korun.');
      })
      .catch((err) => {
        if (active) setError(err.response?.data?.message || 'Failed to load the summary. Please try again.');
      });
    return () => {
      active = false;
    };
  }, [month]);

  const a = data?.allowance_titles || [];
  const d = data?.deduction_titles || [];
  const columns = [
    { label: 'Base Pay', get: (r) => r.base },
    ...a.map((t) => ({ label: t, get: (r) => r.allowances[t] })),
    { label: 'Gross Pay', get: (r) => r.gross },
    ...d.map((t) => ({ label: t, get: (r) => r.deductions[t] })),
    { label: 'Total Deduction', get: (r) => r.total_deduction },
    { label: 'Net Pay', get: (r) => r.net },
  ];
  const total = (col) => data.rows.reduce((s, r) => s + Number(col.get(r) || 0), 0);

  const border = { border: '1px solid', borderColor: 'divider', px: 2, py: 1.5 };
  const head = { ...border, fontWeight: 700, textAlign: 'center' };
  const sticky = { position: 'sticky', left: 0, zIndex: 1, bgcolor: 'background.paper' };
  const single = (label, extra) => (
    <TableCell rowSpan={a.length || d.length ? 2 : 1} sx={{ ...head, ...extra }}>{label}</TableCell>
  );
  const group = (label, titles, color) =>
    titles.length > 0 && (
      <TableCell colSpan={titles.length} sx={{ ...head, color: `${color}.dark`, bgcolor: `${color}.light` }}>
        {label}
      </TableCell>
    );

  // full month (all pages) -> print / save as PDF
  const printReport = () => {
    const esc = (v) => String(v ?? '').replace(/[&<>"]/g, (ch) => `&#${ch.charCodeAt(0)};`);
    const th = (label, extra = '') => `<th ${extra}>${esc(label)}</th>`;
    const span = a.length || d.length ? 'rowspan="2"' : '';
    const groupTh = (label, titles, cls) =>
      titles.length ? th(label, `colspan="${titles.length}" class="${cls}"`) : '';
    const line = (name, values) =>
      `<tr><td>${esc(name)}</td>${values.map((v) => `<td class="num">${money(v)}</td>`).join('')}</tr>`;

    const win = window.open('', '_blank');
    if (!win) {
      window.alert('Please allow pop-ups to print the report.');
      return;
    }
    win.document.write(`<!DOCTYPE html><html><head><title>Payroll Summary ${esc(month)}</title>
      <style>
        @page { size: A4 landscape; margin: 8mm; }
        body { font-family: Arial, sans-serif; font-size: 10px;
          -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        table { width: 100%; border-collapse: collapse; }
        th, td { border: 1px solid #999; padding: 4px; }
        .num { text-align: right; white-space: nowrap; }
        .allow { background: #dcf2dc; }
        .deduct { background: #fbe0e0; }
        tr { page-break-inside: avoid; }
        .total { font-weight: bold; }
      </style></head><body>
      <h2>Monthly Payroll Summary - ${esc(month)}</h2>
      <table>
        <thead>
          <tr>${th('Employee', span)}${th('Base Pay', span)}${groupTh('Allowances', a, 'allow')}${th('Gross Pay', span)}${groupTh('Deductions', d, 'deduct')}${th('Total Deduction', span)}${th('Net Pay', span)}</tr>
          <tr>${[...a, ...d].map((t) => th(t)).join('')}</tr>
        </thead>
        <tbody>
          ${data.rows.map((r) => line(r.name, columns.map((c) => c.get(r)))).join('')}
          ${line('Total', columns.map(total)).replace('<tr>', '<tr class="total">')}
        </tbody>
      </table>
    </body></html>`);
    win.document.close();
    win.focus();
    win.print();
  };

  return (
    <div className="w-full p-24">
      <div className="flex flex-wrap items-center justify-between gap-16 mb-16">
        <Typography variant="h6">Monthly Payroll Summary</Typography>
        <div className="flex items-center gap-12">
        <TextField type="month" size="small" label="Month" value={month}
          onChange={(e) => setMonth(e.target.value)} InputLabelProps={{ shrink: true }} />
          <Button variant="contained" className="bg-navy text-white hover:text-blue"
            disabled={!data?.rows.length} onClick={printReport}>
            Print / PDF
          </Button>
        </div>
      </div>

      {error && <Alert severity="error">{error}</Alert>}
      {!data && !error && <CircularProgress />}
      {data && data.rows.length === 0 && (
        <Alert severity="info">No payslip has been created this month.</Alert>
      )}

      {data && data.rows.length > 0 && (
        <TableContainer component={Paper}>
          <Table size="small" sx={{ whiteSpace: 'nowrap' }}>
            <TableHead>
              <TableRow>
                {single('Employee', sticky)}
                {single('Base Pay')}
                {group('Allowances', a, 'success')}
                {single('Gross Pay')}
                {group('Deductions', d, 'error')}
                {single('Total Deduction')}
                {single('Net Pay')}
              </TableRow>
              <TableRow>
                {[...a, ...d].map((t, i) => (
                  <TableCell key={i} sx={head}>{t}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {data.rows.slice(page * perPage, page * perPage + perPage).map((r) => (
                <TableRow key={r.id} hover>
                  <TableCell sx={{ ...border, ...sticky }}>{r.name}</TableCell>
                  {columns.map((c, i) => (
                    <TableCell key={i} align="right" sx={border}>{money(c.get(r))}</TableCell>
                  ))}
                </TableRow>
              ))}
              <TableRow>
                <TableCell sx={{ ...border, ...sticky, fontWeight: 700 }}>Total</TableCell>
                {columns.map((c, i) => (
                  <TableCell key={i} align="right" sx={{ ...border, fontWeight: 700 }}>{money(total(c))}</TableCell>
                ))}
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      )}
      {data && data.rows.length > 0 && (
        <div style={{ marginTop: '20px' }} className="flex justify-center gap-5 items-center">
          <Button disabled={page === 0} onClick={() => setPage(page - 1)}
            variant="contained" className="bg-navy text-white hover:text-blue">
            Prev
          </Button>
          <Button disabled={(page + 1) * perPage >= data.rows.length} onClick={() => setPage(page + 1)}
            variant="contained" className="bg-navy text-white hover:text-blue">
            Next
          </Button>
          <TextField select size="small" label="Per Page" value={perPage} sx={{ m: 1, minWidth: 120 }}
            onChange={(e) => {
              setPerPage(Number(e.target.value));
              setPage(0);
            }}>
            {[5, 10, 15,30].map((n) => (
              <MenuItem key={n} value={n}>{n}</MenuItem>
            ))}
          </TextField>
        </div>
      )}
    </div>
  );
}