import { useEffect, useState } from 'react';
import {
  Box, Button, CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, TextField,
} from '@mui/material';
import { toast } from 'react-toastify';
import { CONDITIONS, STATUS_META, apiErrorMessage, assetApi, clean } from './assetApi';

const EMPTY = {
  name: '', asset_tag: '', category_id: '', serial_number: '', brand: '', model: '',
  purchase_date: '', purchase_cost: '', warranty_expires_at: '', condition: 'new', status: 'available', notes: '',
};

const MANUAL_STATUSES = ['available', 'maintenance', 'retired', 'lost'];

/** Add (assetId = null) or edit an asset. */
export default function AssetFormDialog({ open, assetId, categories, onClose, onSaved }) {
  const [form, setForm] = useState(EMPTY);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const isEdit = Boolean(assetId);
  const set = (patch) => setForm((f) => ({ ...f, ...patch }));

  useEffect(() => {
    if (!open) return;
    setForm(EMPTY);
    if (!assetId) return;
    setLoading(true);
    assetApi.show(assetId)
      .then((a) => setForm({
        name: a.name || '', asset_tag: a.asset_tag || '', category_id: a.category_id || '',
        serial_number: a.serial_number || '', brand: a.brand || '', model: a.model || '',
        purchase_date: a.purchase_date || '', purchase_cost: a.purchase_cost ?? '',
        warranty_expires_at: a.warranty_expires_at || '', condition: a.condition, status: a.status, notes: a.notes || '',
      }))
      .catch((e) => { toast.error(apiErrorMessage(e)); onClose(); })
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, assetId]);

  const assigned = form.status === 'assigned';

  const submit = async () => {
    if (!form.name.trim() || !form.asset_tag.trim()) return toast.error('Name and asset tag are required.');
    const body = clean({ ...form, name: form.name.trim(), asset_tag: form.asset_tag.trim() });
    if (assigned) delete body.status; // assigned assets change status only by being returned
    setSaving(true);
    try {
      const res = await assetApi.save(assetId, body);
      toast.success(res.message);
      onSaved();
      onClose();
    } catch (e) {
      toast.error(apiErrorMessage(e));
    } finally {
      setSaving(false);
    }
  };

  const field = (label, key, props = {}) => (
    <TextField size="small" label={label} value={form[key]} onChange={(e) => set({ [key]: e.target.value })} fullWidth {...props} />
  );

  return (
    <Dialog open={open} onClose={saving ? undefined : onClose} fullWidth maxWidth="md">
      <DialogTitle>{isEdit ? 'Edit asset' : 'Add asset'}</DialogTitle>
      <DialogContent dividers>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}><CircularProgress /></Box>
        ) : (
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2, pt: 1 }}>
            {field('Asset name', 'name', { inputProps: { maxLength: 255 } })}
            {field('Asset tag (your own code, e.g. LAP-0001)', 'asset_tag', { inputProps: { maxLength: 60 } })}
            <TextField select size="small" label="Category" value={form.category_id} onChange={(e) => set({ category_id: e.target.value })} fullWidth>
              <MenuItem value="">None</MenuItem>
              {categories.map((c) => <MenuItem key={c.id} value={c.id}>{c.name}</MenuItem>)}
            </TextField>
            {field('Serial number', 'serial_number')}
            {field('Brand', 'brand')}
            {field('Model', 'model')}
            {field('Purchase date', 'purchase_date', { type: 'date', InputLabelProps: { shrink: true } })}
            {field('Purchase cost', 'purchase_cost', { type: 'number', inputProps: { min: 0, step: '0.01' } })}
            {field('Warranty ends', 'warranty_expires_at', { type: 'date', InputLabelProps: { shrink: true } })}
            <TextField select size="small" label="Condition" value={form.condition} onChange={(e) => set({ condition: e.target.value })} fullWidth sx={{ textTransform: 'capitalize' }}>
              {CONDITIONS.map((c) => <MenuItem key={c} value={c} sx={{ textTransform: 'capitalize' }}>{c}</MenuItem>)}
            </TextField>
            {assigned ? (
              <TextField size="small" label="Status" value="Assigned (return it to change)" disabled fullWidth />
            ) : (
              <TextField select size="small" label="Status" value={form.status} onChange={(e) => set({ status: e.target.value })} fullWidth>
                {MANUAL_STATUSES.map((s) => <MenuItem key={s} value={s}>{STATUS_META[s].label}</MenuItem>)}
              </TextField>
            )}
            <Box sx={{ gridColumn: { sm: '1 / -1' } }}>
              {field('Notes', 'notes', { multiline: true, minRows: 2 })}
            </Box>
          </Box>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={saving}>Cancel</Button>
        <Button variant="contained" onClick={submit} disabled={saving || loading}>
          {saving ? 'Saving…' : isEdit ? 'Save changes' : 'Add asset'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
