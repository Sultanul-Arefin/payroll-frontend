import { useEffect, useState } from 'react';
import {
  Autocomplete, Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, TextField, Typography,
} from '@mui/material';
import dayjs from 'dayjs';
import { toast } from 'react-toastify';
import { CONDITIONS, apiErrorMessage, assetApi } from './assetApi';

/** Give an available asset to an employee. */
export default function AssetAssignDialog({ asset, onClose, onDone }) {
  const [users, setUsers] = useState([]);
  const [employee, setEmployee] = useState(null);
  const [date, setDate] = useState(dayjs().format('YYYY-MM-DD'));
  const [condition, setCondition] = useState('good');
  const [note, setNote] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!asset) return;
    setEmployee(null); setNote(''); setDate(dayjs().format('YYYY-MM-DD')); setCondition(asset.condition || 'good');
    assetApi.users().then(setUsers).catch((e) => toast.error(apiErrorMessage(e)));
  }, [asset]);

  const submit = async () => {
    if (!employee) return toast.error('Choose an employee.');
    setSaving(true);
    try {
      const res = await assetApi.assign(asset.id, {
        user_id: employee.id, assigned_at: date, condition_on_assign: condition, assign_note: note || null,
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
        Assign asset
        {asset && <Typography variant="body2" color="text.secondary">{asset.name} ({asset.asset_tag})</Typography>}
      </DialogTitle>
      <DialogContent dividers>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
          <Autocomplete
            size="small" options={users} value={employee}
            getOptionLabel={(u) => (u.email ? `${u.name} (${u.email})` : u.name || '')}
            isOptionEqualToValue={(a, b) => a.id === b.id}
            onChange={(_, v) => setEmployee(v)}
            renderInput={(p) => <TextField {...p} label="Employee" />}
          />
          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextField
              size="small" type="date" label="Assigned on" value={date} fullWidth
              InputLabelProps={{ shrink: true }} inputProps={{ max: dayjs().format('YYYY-MM-DD') }}
              onChange={(e) => setDate(e.target.value)}
            />
            <TextField select size="small" label="Condition" value={condition} onChange={(e) => setCondition(e.target.value)} fullWidth>
              {CONDITIONS.map((c) => <MenuItem key={c} value={c} sx={{ textTransform: 'capitalize' }}>{c}</MenuItem>)}
            </TextField>
          </Box>
          <TextField size="small" label="Note (optional)" value={note} onChange={(e) => setNote(e.target.value)} multiline minRows={2} />
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={saving}>Cancel</Button>
        <Button variant="contained" onClick={submit} disabled={saving}>{saving ? 'Assigning…' : 'Assign'}</Button>
      </DialogActions>
    </Dialog>
  );
}
