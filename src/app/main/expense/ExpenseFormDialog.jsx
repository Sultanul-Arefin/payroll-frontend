import { useEffect, useState } from 'react';
import {
  Alert, Box, Button, Chip, CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, TextField, Typography,
} from '@mui/material';
import dayjs from 'dayjs';
import { toast } from 'react-toastify';
import { apiErrorMessage, duplicateWarning, expenseApi, limitHint } from './expenseApi';

const EMPTY = { title: '', category_id: '', expense_date: '', amount: '', description: '' };

/**
 * New claim (claimId = null), edit of a pending claim (claimId),
 * or "Edit & resubmit" of a rejected claim (resubmitFrom = the rejected claim): it is sent as a NEW claim,
 * the rejected one stays as it is.
 */
export default function ExpenseFormDialog({ open, claimId, resubmitFrom, categories, onClose, onSaved }) {
  const [form, setForm] = useState(EMPTY);
  const [files, setFiles] = useState([]);
  const [existing, setExisting] = useState([]);
  const [removed, setRemoved] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const isEdit = Boolean(claimId);
  const isResubmit = Boolean(resubmitFrom);
  const today = dayjs().format('YYYY-MM-DD');
  const set = (patch) => setForm((f) => ({ ...f, ...patch }));

  const fill = (c) => {
    setExisting(c.receipts || []);
    setForm({
      title: c.title, category_id: c.category_id || '', expense_date: c.expense_date,
      amount: c.amount, description: c.description || '',
    });
  };

  useEffect(() => {
    if (!open) return;
    setFiles([]); setRemoved([]); setExisting([]);
    setForm({ ...EMPTY, expense_date: today });
    if (isResubmit) { fill(resubmitFrom); return; }
    if (!claimId) return;
    setLoading(true);
    expenseApi.mineShow(claimId)
      .then(fill)
      .catch((e) => { toast.error(apiErrorMessage(e)); onClose(); })
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, claimId, resubmitFrom]);

  const submit = async (confirmDuplicate = false) => {
    if (!form.title.trim()) return toast.error('Please enter a title.');
    if (!form.expense_date) return toast.error('Please choose the expense date.');
    if (!(Number(form.amount) > 0)) return toast.error('Please enter an amount greater than zero.');

    const fd = new FormData();
    fd.append('title', form.title.trim());
    if (form.category_id) fd.append('category_id', form.category_id);
    fd.append('expense_date', form.expense_date);
    fd.append('amount', form.amount);
    if (form.description.trim()) fd.append('description', form.description.trim());
    if (removed.length) fd.append('remove_receipts', JSON.stringify(removed));
    if (isResubmit) fd.append('resubmit_from_id', resubmitFrom.id);
    if (confirmDuplicate) fd.append('confirm_duplicate', '1');
    files.forEach((f) => fd.append('receipts[]', f));

    setSaving(true);
    try {
      const res = await expenseApi.mineSave(isResubmit ? null : claimId, fd);
      toast.success(res.message);
      onSaved();
      onClose();
    } catch (e) {
      const warning = duplicateWarning(e);
      if (warning) {
        setSaving(false);
        // Same day, same amount, same category as another claim: let the employee decide.
        if (window.confirm(`${warning}\n\nSubmit anyway?`)) submit(true);
        return;
      }
      toast.error(apiErrorMessage(e));
    } finally {
      setSaving(false);
    }
  };

  const selected = categories.find((c) => c.id === form.category_id);
  const hint = limitHint(selected);

  return (
    <Dialog open={open} onClose={saving ? undefined : onClose} fullWidth maxWidth="sm">
      <DialogTitle>
        {isResubmit ? `Edit & resubmit claim #${resubmitFrom.id}` : isEdit ? 'Edit expense claim' : 'New expense claim'}
      </DialogTitle>
      <DialogContent dividers>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}><CircularProgress /></Box>
        ) : (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
            {isResubmit && (
              <Alert severity="warning">
                This claim was rejected{resubmitFrom.review?.note ? `: ${resubmitFrom.review.note}` : '.'}
                {' '}Fix the problem and submit it again. It will be sent as a <b>new</b> claim, and the rejected one stays in your history.
              </Alert>
            )}
            <TextField size="small" label="What was it for? (title)" value={form.title} onChange={(e) => set({ title: e.target.value })} inputProps={{ maxLength: 150 }} fullWidth />
            <Box sx={{ display: 'flex', gap: 2 }}>
              <TextField
                select size="small" label="Category" value={form.category_id} onChange={(e) => set({ category_id: e.target.value })}
                fullWidth helperText={hint || ' '}
              >
                <MenuItem value="">None</MenuItem>
                {categories.map((c) => <MenuItem key={c.id} value={c.id}>{c.name}</MenuItem>)}
              </TextField>
              <TextField
                size="small" type="date" label="Expense date" value={form.expense_date} fullWidth
                InputLabelProps={{ shrink: true }} inputProps={{ max: today }}
                onChange={(e) => set({ expense_date: e.target.value })}
              />
            </Box>
            <TextField
              size="small" type="number" label="Amount" value={form.amount} fullWidth
              inputProps={{ min: 0, step: '0.01' }} onChange={(e) => set({ amount: e.target.value })}
            />
            <TextField size="small" label="Details (optional)" value={form.description} onChange={(e) => set({ description: e.target.value })} multiline minRows={2} fullWidth />

            <Box>
              <Typography variant="subtitle2" gutterBottom>Receipts (PDF, JPG, PNG; up to 5 files, 5 MB each)</Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 1 }}>
                {existing.filter((r) => !removed.includes(r.path)).map((r) => (
                  <Chip key={r.path} label={r.name} onDelete={() => setRemoved((x) => [...x, r.path])} />
                ))}
                {files.map((f, i) => (
                  <Chip key={`${f.name}-${i}`} color="primary" variant="outlined" label={f.name} onDelete={() => setFiles((fs) => fs.filter((_, j) => j !== i))} />
                ))}
              </Box>
              <Button component="label" size="small" variant="outlined">
                Add receipts
                <input hidden type="file" multiple accept=".pdf,.jpg,.jpeg,.png" onChange={(e) => { setFiles((fs) => [...fs, ...Array.from(e.target.files)]); e.target.value = ''; }} />
              </Button>
              <Typography variant="caption" display="block" color="text.secondary" sx={{ mt: 0.5 }}>
                The same receipt cannot be used for two claims.
              </Typography>
            </Box>
          </Box>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={saving}>Cancel</Button>
        <Button variant="contained" onClick={() => submit(false)} disabled={saving || loading}>
          {saving ? 'Saving…' : isResubmit ? 'Resubmit as new claim' : isEdit ? 'Save changes' : 'Submit claim'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
