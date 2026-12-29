import { useCallback, useEffect, useState } from 'react';
import {
  Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, List, ListItem, TextField, Typography,
} from '@mui/material';
import { toast } from 'react-toastify';
import { apiErrorMessage, assetApi } from './assetApi';

/** Add, rename and delete asset categories (Laptop, Phone, Furniture...). */
export default function AssetCategoriesDialog({ open, onClose, onChanged }) {
  const [items, setItems] = useState([]);
  const [name, setName] = useState('');
  const [editing, setEditing] = useState(null); // { id, name }

  const load = useCallback(() => {
    assetApi.categories().then(setItems).catch((e) => toast.error(apiErrorMessage(e)));
  }, []);

  useEffect(() => { if (open) { setName(''); setEditing(null); load(); } }, [open, load]);

  const run = async (fn) => {
    try {
      const res = await fn();
      toast.success(res.message);
      load();
      onChanged();
    } catch (e) {
      toast.error(apiErrorMessage(e));
    }
  };

  const add = () => {
    if (!name.trim()) return;
    run(() => assetApi.addCategory(name.trim())).then(() => setName(''));
  };

  const saveEdit = () => {
    if (!editing?.name.trim()) return;
    run(() => assetApi.renameCategory(editing.id, editing.name.trim())).then(() => setEditing(null));
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle>Asset categories</DialogTitle>
      <DialogContent dividers>
        <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
          <TextField
            size="small" placeholder="New category (e.g. Laptop)" value={name} fullWidth
            onChange={(e) => setName(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && add()}
          />
          <Button variant="contained" onClick={add}>Add</Button>
        </Box>
        <List dense disablePadding>
          {items.map((c) => (
            <ListItem key={c.id} disableGutters sx={{ gap: 1 }}>
              {editing?.id === c.id ? (
                <>
                  <TextField
                    size="small" autoFocus value={editing.name} fullWidth
                    onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                    onKeyDown={(e) => e.key === 'Enter' && saveEdit()}
                  />
                  <Button size="small" onClick={saveEdit}>Save</Button>
                  <Button size="small" onClick={() => setEditing(null)}>Cancel</Button>
                </>
              ) : (
                <>
                  <Typography sx={{ flex: 1 }}>
                    {c.name} <Typography component="span" variant="caption" color="text.secondary">({c.assets_count})</Typography>
                  </Typography>
                  <Button size="small" onClick={() => setEditing({ id: c.id, name: c.name })}>Rename</Button>
                  <Button
                    size="small" color="error"
                    onClick={() => window.confirm(`Delete category "${c.name}"?`) && run(() => assetApi.deleteCategory(c.id))}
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
