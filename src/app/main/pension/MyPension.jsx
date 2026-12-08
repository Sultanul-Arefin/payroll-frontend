import { useEffect, useState } from 'react';
import { Box, Button, CircularProgress, MenuItem, Paper, TextField, Typography } from '@mui/material';
import { toast } from 'react-toastify';
import PensionDetailsDialog from './PensionDetailsDialog';
import { apiErrorMessage, money, pensionApi } from './pensionApi';

/** Employee: my pension total (mine + company's). "Details" shows it month by month. */
export default function MyPension() {
  const [year, setYear] = useState('');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setLoading(true);
    pensionApi.mine({ year: year || undefined })
      .then(setData)
      .catch((e) => toast.error(apiErrorMessage(e)))
      .finally(() => setLoading(false));
  }, [year]);

  const totals = data?.totals;
  const cards = totals ? [
    { label: 'My contribution', value: money(totals.employee_total) },
    { label: 'Company contribution', value: money(totals.company_total) },
    { label: 'Total pension', value: money(totals.total), highlight: true },
  ] : [];

  return (
    <Box className="p-24" sx={{ width: '100%', maxWidth: 1000, mx: 'auto' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1.5, mb: 2 }}>
        <Typography variant="h5" fontWeight={700}>My Pension</Typography>
        <TextField select size="small" label="Year" value={year} onChange={(e) => setYear(e.target.value)} sx={{ minWidth: 140 }}>
          <MenuItem value="">All years</MenuItem>
          {(data?.years || []).map((y) => <MenuItem key={y} value={y}>{y}</MenuItem>)}
        </TextField>
      </Box>

      {loading && !data ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', p: 6 }}><CircularProgress /></Box>
      ) : (
        <>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' }, gap: 1.5, mb: 2, opacity: loading ? 0.5 : 1 }}>
            {cards.map((c) => (
              <Paper
                key={c.label} variant="outlined"
                sx={{ p: 2, borderColor: c.highlight ? 'primary.main' : 'divider', bgcolor: c.highlight ? 'rgba(55, 48, 163, 0.06)' : 'background.paper' }}
              >
                <Typography variant="h5" fontWeight={700}>{c.value}</Typography>
                <Typography variant="body2" color="text.secondary">{c.label}</Typography>
              </Paper>
            ))}
          </Box>

          {totals && totals.months === 0 ? (
            <Typography color="text.secondary">{year ? `No pension contributions in ${year}.` : 'No pension contributions have been recorded for you yet.'}</Typography>
          ) : (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
              <Button variant="contained" onClick={() => setOpen(true)}>View month-wise details</Button>
              {totals && (
                <Typography variant="body2" color="text.secondary">
                  {totals.months} {totals.months === 1 ? 'month' : 'months'} of contributions
                </Typography>
              )}
            </Box>
          )}
        </>
      )}

      <PensionDetailsDialog open={open} employeeId={null} onClose={() => setOpen(false)} />
    </Box>
  );
}
