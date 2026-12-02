import { useEffect, useState } from 'react';
import {
  Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, TextField, Typography,
} from '@mui/material';
import dayjs from 'dayjs';
import { toast } from 'react-toastify';
import { CONDITIONS, apiErrorMessage, assetApi } from './assetApi';

const AFTER = [
  { value: 'available', label: 'Back in stock (available)' },
  { value: 'maintenance', label: 'Needs repair (maintenance)' },
  { value: 'retired', label: 'Retired / scrapped' },
  { value: 'lost', label: 'Lost' },
];

/** Take an asset back from the employee holding it. */
export default function AssetReturnDialog({ asset, onClose, onDone }) {
  const [date, setDate] = useState(dayjs().format('YYYY-MM-DD'));
  const [condition, setCondition] = useState('good');
  const [after, setAfter] = useState('available');
  const [note, setNote] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!asset) return;
    setDate(dayjs().format('YYYY-MM-DD')); setCondition(asset.condition || 'good'); setAfter('available'); setNote('');
  }, [asset]);

  const holder = asset?.current_assignment?.user?.name;

  const submit = async () => {
    setSaving(true);
    try {
      const res = await assetApi.giveBack(asset.id, {
        returned_at: date, condition_on_return: condition, status_after: after, return_note: note || null,
      });
      toast.success(res.message);
      onDone();
      onClose();
    } catch (e) {
      toast.error(apiErrorMessage(e));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={Boolean(asset)} onClose={saving ? undefined : onClose} fullWidth maxWidth="sm">
      <DialogTitle>
        Return asset
        {asset && (
          <Typography variant="body2" color="text.secondary">
            {asset.name} ({asset.asset_tag}){holder ? `, held by ${holder}` : ''}
          </Typography>
        )}
      </DialogTitle>
      <DialogContent dividers>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextField
              size="small" type="date" label="Returned on" value={date} fullWidth
              InputLabelProps={{ shrink: true }} inputProps={{ max: dayjs().format('YYYY-MM-DD') }}
              onChange={(e) => setDate(e.target.value)}
            />
            <TextField select size="small" label="Condition now" value={condition} onChange={(e) => setCondition(e.target.value)} fullWidth>
              {CONDITIONS.map((c) => <MenuItem key={c} value={c} sx={{ textTransform: 'capitalize' }}>{c}</MenuItem>)}
            </TextField>
          </Box>
          <TextField select size="small" label="What happens next" value={after} onChange={(e) => setAfter(e.target.value)}>
            {AFTER.map((a) => <MenuItem key={a.value} value={a.value}>{a.label}</MenuItem>)}
          </TextField>
          <TextField size="small" label="Note (optional)" value={note} onChange={(e) => setNote(e.target.value)} multiline minRows={2} />
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={saving}>Cancel</Button>
        <Button variant="contained" onClick={submit} disabled={saving}>{saving ? 'Saving…' : 'Mark as returned'}</Button>
      </DialogActions>
    </Dialog>
  );
}
