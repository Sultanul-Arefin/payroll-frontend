import { useCallback, useEffect, useState } from 'react';
import {
  Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, List, ListItem, TextField, Typography,
} from '@mui/material';
import { toast } from 'react-toastify';
import { apiErrorMessage, expenseApi, limitHint } from './expenseApi';

const EMPTY = { name: '', max_per_claim: '', monthly_limit: '' };

/** Categories (Travel, Food...) and their optional limits: largest single claim, and most per employee per month. */
export default function ExpenseCategoriesDialog({ open, onClose, onChanged }) {
  const [items, setItems] = useState([]);
  const [draft, setDraft] = useState(EMPTY);
  const [editing, setEditing] = useState(null); // { id, name, max_per_claim, monthly_limit }

  const load = useCallback(() => {
    expenseApi.categories().then(setItems).catch((e) => toast.error(apiErrorMessage(e)));
  }, []);

  useEffect(() => { if (open) { setDraft(EMPTY); setEditing(null); load(); } }, [open, load]);

  /** '' -> null so a limit can be removed */
  const body = (v) => ({
    name: v.name.trim(),
    max_per_claim: v.max_per_claim === '' || v.max_per_claim == null ? null : v.max_per_claim,
    monthly_limit: v.monthly_limit === '' || v.monthly_limit == null ? null : v.monthly_limit,
  });

  const run = async (fn) => {
    try {
      const res = await fn();
      toast.success(res.message);
      load();
      onChanged();
      return true;
    } catch (e) {
      toast.error(apiErrorMessage(e));
      return false;
    }
  };

  const add = async () => {
    if (!draft.name.trim()) return;
    if (await run(() => expenseApi.addCategory(body(draft)))) setDraft(EMPTY);
  };

  const saveEdit = async () => {
    if (!editing?.name.trim()) return;
    if (await run(() => expenseApi.updateCategory(editing.id, body(editing)))) setEditing(null);
  };

  const limitFields = (v, set) => (
    <Box sx={{ display: 'flex', gap: 1, width: '100%' }}>
      <TextField
        size="small" type="number" label="Max per claim" value={v.max_per_claim ?? ''} fullWidth
        inputProps={{ min: 0, step: '0.01' }} onChange={(e) => set({ ...v, max_per_claim: e.target.value })}
      />
      <TextField
        size="small" type="number" label="Max per month (per employee)" value={v.monthly_limit ?? ''} fullWidth
        inputProps={{ min: 0, step: '0.01' }} onChange={(e) => set({ ...v, monthly_limit: e.target.value })}
      />
    </Box>
  );

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Expense categories and limits</DialogTitle>
      <DialogContent dividers>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 2 }}>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <TextField
              size="small" placeholder="New category (e.g. Travel)" value={draft.name} fullWidth
              onChange={(e) => setDraft({ ...draft, name: e.target.value })} onKeyDown={(e) => e.key === 'Enter' && add()}
            />
            <Button variant="contained" onClick={add}>Add</Button>
          </Box>
          {limitFields(draft, setDraft)}
          <Typography variant="caption" color="text.secondary">
            Limits are optional. Leave them empty for no limit. A claim above a limit is refused when it is submitted.
          </Typography>
        </Box>

        <List dense disablePadding>
          {items.map((c) => (
            <ListItem key={c.id} disableGutters sx={{ gap: 1, alignItems: 'flex-start', borderTop: '1px solid', borderColor: 'divider', py: 1 }}>
              {editing?.id === c.id ? (
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, width: '100%' }}>
                  <TextField size="small" autoFocus value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} fullWidth />
                  {limitFields(editing, setEditing)}
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button size="small" variant="contained" onClick={saveEdit}>Save</Button>
                    <Button size="small" onClick={() => setEditing(null)}>Cancel</Button>
                  </Box>
                </Box>
              ) : (
                <>
                  <Box sx={{ flex: 1 }}>
                    <Typography>
                      {c.name} <Typography component="span" variant="caption" color="text.secondary">({c.claims_count} claims)</Typography>
                    </Typography>
                    <Typography variant="caption" color="text.secondary">{limitHint(c) || 'No limit'}</Typography>
                  </Box>
                  <Button size="small" onClick={() => setEditing({ id: c.id, name: c.name, max_per_claim: c.max_per_claim ?? '', monthly_limit: c.monthly_limit ?? '' })}>
                    Edit
                  </Button>
                  <Button
                    size="small" color="error"
                    onClick={() => window.confirm(`Delete category "${c.name}"?`) && run(() => expenseApi.deleteCategory(c.id))}
                  >
                    Delete
                  </Button>
                </>
              )}
            </ListItem>
          ))}
          {items.length === 0 && <Typography color="text.secondary">No categories yet.</Typography>}
        </List>
      </DialogContent>
      <DialogActions><Button onClick={onClose}>Close</Button></DialogActions>
    </Dialog>
  );
}
