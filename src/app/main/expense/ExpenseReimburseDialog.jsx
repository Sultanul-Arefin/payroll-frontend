import { useEffect, useState } from 'react';
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, TextField, Typography } from '@mui/material';
import dayjs from 'dayjs';
import { toast } from 'react-toastify';
import { PAYMENT_METHODS, apiErrorMessage, expenseApi, money } from './expenseApi';

/** Record that an approved claim has been paid back to the employee. */
export default function ExpenseReimburseDialog({ claim, onClose, onDone }) {
  const [date, setDate] = useState(dayjs().format('YYYY-MM-DD'));
  const [method, setMethod] = useState('bank_transfer');
  const [reference, setReference] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (claim) { setDate(dayjs().format('YYYY-MM-DD')); setMethod('bank_transfer'); setReference(''); }
  }, [claim]);

  const submit = async () => {
    setSaving(true);
    try {
      const res = await expenseApi.reimburse(claim.id, {
        reimbursed_at: date, payment_method: method, payment_reference: reference.trim() || null,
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
    <Dialog open={Boolean(claim)} onClose={saving ? undefined : onClose} fullWidth maxWidth="xs">
      <DialogTitle>
        Mark as reimbursed
        {claim && (
          <Typography variant="body2" color="text.secondary">
            {claim.user?.name}: {claim.title}, paid amount {money(claim.payable_amount)}
          </Typography>
        )}
      </DialogTitle>
      <DialogContent dividers>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
          <TextField
            size="small" type="date" label="Paid on" value={date} InputLabelProps={{ shrink: true }}
            inputProps={{ max: dayjs().format('YYYY-MM-DD') }} onChange={(e) => setDate(e.target.value)}
          />
          <TextField select size="small" label="Payment method" value={method} onChange={(e) => setMethod(e.target.value)}>
            {PAYMENT_METHODS.map((m) => <MenuItem key={m.value} value={m.value}>{m.label}</MenuItem>)}
          </TextField>
          <TextField size="small" label="Reference / transaction no. (optional)" value={reference} onChange={(e) => setReference(e.target.value)} />
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={saving}>Cancel</Button>
        <Button variant="contained" onClick={submit} disabled={saving}>{saving ? 'Saving…' : 'Mark as paid'}</Button>
      </DialogActions>
    </Dialog>
  );
}
