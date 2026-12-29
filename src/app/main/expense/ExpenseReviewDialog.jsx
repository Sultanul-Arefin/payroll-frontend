import { useEffect, useState } from 'react';
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField, Typography } from '@mui/material';
import { toast } from 'react-toastify';
import { apiErrorMessage, expenseApi, money } from './expenseApi';

/** Approve (optionally for a lower amount) or reject (reason required) a pending claim. */
export default function ExpenseReviewDialog({ claim, mode, onClose, onDone }) {
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [saving, setSaving] = useState(false);
  const approve = mode === 'approve';

  useEffect(() => {
    if (claim) { setAmount(claim.amount); setNote(''); }
  }, [claim, mode]);

  const submit = async () => {
    if (!approve && note.trim().length < 3) return toast.error('Please write the reason for rejecting.');
    setSaving(true);
    try {
      const res = approve
        ? await expenseApi.approve(claim.id, {
          approved_amount: Number(amount) === Number(claim.amount) ? null : amount, note: note.trim() || null,
        })
        : await expenseApi.reject(claim.id, { note: note.trim() });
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
    <Dialog open={Boolean(claim && mode)} onClose={saving ? undefined : onClose} fullWidth maxWidth="xs">
      <DialogTitle>
        {approve ? 'Approve claim' : 'Reject claim'}
        {claim && (
          <Typography variant="body2" color="text.secondary">
            {claim.user?.name}: {claim.title} ({money(claim.amount)})
          </Typography>
        )}
      </DialogTitle>
      <DialogContent dividers>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
          {approve && (
            <TextField
              size="small" type="number" label="Amount to approve" value={amount}
              helperText={`Claimed: ${money(claim?.amount)}. Lower it to approve only part of the claim.`}
              inputProps={{ min: 0.01, max: claim?.amount, step: '0.01' }} onChange={(e) => setAmount(e.target.value)}
            />
          )}
          <TextField
            size="small" multiline minRows={2} value={note} onChange={(e) => setNote(e.target.value)}
            label={approve ? 'Note (optional)' : 'Reason (the employee will see this)'}
          />
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={saving}>Cancel</Button>
        <Button variant="contained" color={approve ? 'primary' : 'error'} onClick={submit} disabled={saving}>
          {saving ? 'Saving…' : approve ? 'Approve' : 'Reject'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
