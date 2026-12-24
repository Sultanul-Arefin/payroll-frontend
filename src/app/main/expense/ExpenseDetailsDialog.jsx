import { useEffect, useState } from 'react';
import {
  Box, Button, Chip, CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle, Divider, Typography,
} from '@mui/material';
import { toast } from 'react-toastify';
import { ACTION_COLOR, PAYMENT_METHODS, STATUS_META, apiErrorMessage, expenseApi, money } from './expenseApi';

const Row = ({ label, children }) => (
  <Box sx={{ display: 'flex', gap: 2, py: 0.5 }}>
    <Typography variant="body2" color="text.secondary" sx={{ width: 150, flexShrink: 0 }}>{label}</Typography>
    <Typography variant="body2" component="div" sx={{ whiteSpace: 'pre-wrap' }}>{children || '-'}</Typography>
  </Box>
);

/**
 * Everything about one claim: amounts, receipts, review and payment, and its history
 * (the employee's "approval history", or the admin's audit trail with the raw changes and IP).
 */
export default function ExpenseDetailsDialog({ claimId, admin = false, onClose }) {
  const [claim, setClaim] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!claimId) return;
    setClaim(null);
    setLoading(true);
    (admin ? expenseApi.adminShow(claimId) : expenseApi.mineShow(claimId))
      .then(setClaim)
      .catch((e) => { toast.error(apiErrorMessage(e)); onClose(); })
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [claimId, admin]);

  const meta = claim && STATUS_META[claim.status];
  const method = claim && PAYMENT_METHODS.find((m) => m.value === claim.reimbursement.method)?.label;

  return (
    <Dialog open={Boolean(claimId)} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap' }}>
        {claim?.title || 'Expense claim'}
        {meta && <Chip size="small" color={meta.color} label={meta.label} />}
      </DialogTitle>
      <DialogContent dividers>
        {loading || !claim ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}><CircularProgress size={28} /></Box>
        ) : (
          <>
            {claim.user && <Row label="Employee">{claim.user.name} ({claim.user.email})</Row>}
            <Row label="Claim number">#{claim.id}</Row>
            <Row label="Category">{claim.category?.name}</Row>
            <Row label="Expense date">{claim.expense_date}</Row>
            <Row label="Claimed amount">{money(claim.amount)}</Row>
            {claim.approved_amount != null && <Row label="Approved amount">{money(claim.approved_amount)}</Row>}
            <Row label="Details">{claim.description}</Row>
            <Row label="Receipts">
              {claim.receipts.length ? claim.receipts.map((r) => (
                <div key={r.path}><a href={r.url} target="_blank" rel="noreferrer">{r.name}</a></div>
              )) : null}
            </Row>
            {claim.resubmitted_from_id && <Row label="Resubmitted from">Claim #{claim.resubmitted_from_id} (rejected)</Row>}
            {claim.resubmitted_as_id && <Row label="Resubmitted as">Claim #{claim.resubmitted_as_id}</Row>}

            {claim.reimbursement.at && (
              <>
                <Divider sx={{ my: 1.5 }} />
                <Row label="Paid on">{claim.reimbursement.at}</Row>
                <Row label="Paid by">{claim.reimbursement.by}</Row>
                <Row label="Method">{method}</Row>
                <Row label="Reference">{claim.reimbursement.reference}</Row>
              </>
            )}

            <Divider sx={{ my: 1.5 }} />
            <Typography variant="subtitle2" sx={{ mb: 1 }}>{admin ? 'Audit trail' : 'Approval history'}</Typography>
            {(claim.history || []).length === 0 && <Typography variant="body2" color="text.secondary">No history yet.</Typography>}
            {(claim.history || []).map((h) => (
              <Box key={h.id} sx={{ display: 'flex', gap: 1.5, py: 1, borderBottom: '1px solid', borderColor: 'divider' }}>
                <Box sx={{ width: 100, flexShrink: 0 }}>
                  <Chip size="small" color={ACTION_COLOR[h.action] || 'default'} label={h.label} />
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="body2">
                    {h.summary || h.label}{h.by ? <> by <b>{h.by}</b></> : null}
                  </Typography>
                  {h.note && <Typography variant="body2" color="text.secondary" sx={{ whiteSpace: 'pre-wrap' }}>{h.note}</Typography>}
                  <Typography variant="caption" color="text.secondary">
                    {h.at}{admin && h.ip_address ? `  ·  IP ${h.ip_address}` : ''}
                  </Typography>
                </Box>
              </Box>
            ))}
          </>
        )}
      </DialogContent>
      <DialogActions><Button onClick={onClose}>Close</Button></DialogActions>
    </Dialog>
  );
}
