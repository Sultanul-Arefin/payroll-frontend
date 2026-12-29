import { useEffect, useState } from 'react';
import {
  Box, Chip, CircularProgress, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography,
} from '@mui/material';
import { toast } from 'react-toastify';
import { apiErrorMessage, assetApi } from './assetApi';

const cap = { textTransform: 'capitalize' };

// Regular size table: 14px text, normal row height, clear header.
const tableSx = {
  '& th': { fontSize: 13, fontWeight: 700, py: 1.25, bgcolor: 'action.hover' },
  '& td': { fontSize: 14, py: 1.25 },
};

/** Employee page: the company assets currently assigned to me, and what I handed back before. */
export default function MyAssets() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    assetApi.mine()
      .then(setData)
      .catch((e) => toast.error(apiErrorMessage(e)))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', p: 6 }}><CircularProgress /></Box>;

  const current = data?.current || [];
  const history = data?.history || [];

  return (
    <Box className="p-24" sx={{ width: '100%', maxWidth: 1100, mx: 'auto' }}>
      <Typography variant="h5" fontWeight={700} gutterBottom>My Assets</Typography>

      <Typography variant="subtitle1" fontWeight={600} sx={{ mt: 2, mb: 1 }}>
        With me now <Chip size="small" label={current.length} sx={{ ml: 0.5 }} />
      </Typography>
      <TableContainer component={Paper} variant="outlined">
        <Table sx={tableSx}>
          <TableHead>
            <TableRow>
              <TableCell>Tag</TableCell><TableCell>Asset</TableCell><TableCell>Serial No</TableCell><TableCell>Category</TableCell>
              <TableCell>Assigned on</TableCell><TableCell>Condition</TableCell><TableCell>Note</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {current.map((r) => (
              <TableRow key={r.id}>
                <TableCell sx={{ fontWeight: 600 }}>{r.asset?.asset_tag}</TableCell>
                <TableCell>{r.asset?.name}</TableCell>
                <TableCell>{r.asset?.serial_number || '-'}</TableCell>
                <TableCell>{r.asset?.category || '-'}</TableCell>
                <TableCell>{r.assigned_at}</TableCell>
                <TableCell sx={cap}>{r.condition_on_assign || '-'}</TableCell>
                <TableCell>{r.assign_note || '-'}</TableCell>
              </TableRow>
            ))}
            {current.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ py: 6, color: 'text.secondary' }}>
                  No company assets are assigned to you.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {history.length > 0 && (
        <>
          <Typography variant="subtitle1" fontWeight={600} sx={{ mt: 4, mb: 1 }}>Returned</Typography>
          <TableContainer component={Paper} variant="outlined">
            <Table sx={tableSx}>
              <TableHead>
                <TableRow>
                  <TableCell>Tag</TableCell><TableCell>Asset</TableCell><TableCell>Serial No</TableCell><TableCell>Assigned on</TableCell>
                  <TableCell>Returned on</TableCell><TableCell>Condition back</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {history.map((r) => (
                  <TableRow key={r.id}>
                    <TableCell sx={{ fontWeight: 600 }}>{r.asset?.asset_tag}</TableCell>
                    <TableCell>{r.asset?.name}</TableCell>
                    <TableCell>{r.asset?.serial_number || '-'}</TableCell>
                    <TableCell>{r.assigned_at}</TableCell>
                    <TableCell>{r.returned_at}</TableCell>
                    <TableCell sx={cap}>{r.condition_on_return || '-'}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </>
      )}
    </Box>
  );
}
