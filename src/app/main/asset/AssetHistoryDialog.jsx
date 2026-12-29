import { useEffect, useState } from 'react';
import {
  Box, Button, Chip, CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle,
  Table, TableBody, TableCell, TableHead, TableRow, Typography,
} from '@mui/material';
import { toast } from 'react-toastify';
import { apiErrorMessage, assetApi } from './assetApi';

const cap = { textTransform: 'capitalize' };

/** Who has had this asset, and in what condition it went out and came back. */
export default function AssetHistoryDialog({ assetId, onClose }) {
  const [asset, setAsset] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!assetId) return;
    setAsset(null);
    setLoading(true);
    assetApi.show(assetId)
      .then(setAsset)
      .catch((e) => { toast.error(apiErrorMessage(e)); onClose(); })
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [assetId]);

  const rows = asset?.history || [];

  return (
    <Dialog open={Boolean(assetId)} onClose={onClose} fullWidth maxWidth="lg">
      <DialogTitle>
        Assignment history
        {asset && <Typography variant="body2" color="text.secondary">{asset.name} ({asset.asset_tag})</Typography>}
      </DialogTitle>
      <DialogContent dividers>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}><CircularProgress size={28} /></Box>
        ) : (
          <Box sx={{ overflowX: 'auto' }}>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Employee</TableCell><TableCell>Assigned</TableCell><TableCell>Given by</TableCell>
                  <TableCell>Condition out</TableCell><TableCell>Returned</TableCell><TableCell>Received by</TableCell>
                  <TableCell>Condition back</TableCell><TableCell>Notes</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {rows.map((r) => (
                  <TableRow key={r.id}>
                    <TableCell>{r.user?.name}<Typography variant="caption" display="block" color="text.secondary">{r.user?.email}</Typography></TableCell>
                    <TableCell>{r.assigned_at}</TableCell>
                    <TableCell>{r.assigned_by || '-'}</TableCell>
                    <TableCell sx={cap}>{r.condition_on_assign || '-'}</TableCell>
                    <TableCell>{r.is_active ? <Chip size="small" color="info" label="With employee" /> : r.returned_at}</TableCell>
                    <TableCell>{r.received_by || '-'}</TableCell>
                    <TableCell sx={cap}>{r.condition_on_return || '-'}</TableCell>
                    <TableCell sx={{ maxWidth: 220 }}>{[r.assign_note, r.return_note].filter(Boolean).join(' / ') || '-'}</TableCell>
                  </TableRow>
                ))}
                {rows.length === 0 && (
                  <TableRow><TableCell colSpan={8} align="center">This asset has never been assigned.</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </Box>
        )}
      </DialogContent>
      <DialogActions><Button onClick={onClose}>Close</Button></DialogActions>
    </Dialog>
  );
}
