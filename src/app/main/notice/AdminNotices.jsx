import { useCallback, useEffect, useState } from 'react';
import {
  Box, Button, Chip, CircularProgress, MenuItem, Pagination, Paper, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, TextField, Typography,
} from '@mui/material';
import { toast } from 'react-toastify';
import NoticeFormDialog from './NoticeFormDialog';
import NoticeReadersDialog from './NoticeReadersDialog';
import { apiErrorMessage, isNoticeAdmin, noticeApi } from './noticeApi';

const STATUS_COLOR = { draft: 'default', scheduled: 'info', published: 'success' };

export default function AdminNotices() {
  const [items, setItems] = useState([]);
  const [meta, setMeta] = useState({ last_page: 1 });
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ open: false, id: null });
  const [readers, setReaders] = useState({ id: null, title: '' });

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await noticeApi.adminList({ page, status: status || undefined });
      setItems(res.data);
      setMeta(res.meta);
    } catch (e) {
      toast.error(apiErrorMessage(e));
    } finally {
      setLoading(false);
    }
  }, [page, status]);

  useEffect(() => { load(); }, [load]);

  if (!isNoticeAdmin()) {
    return <Typography className="p-24">You do not have access to this page.</Typography>;
  }

  const publish = async (n) => {
    if (!window.confirm(`Publish "${n.title}" now and notify the recipients?`)) return;
    try {
      const res = await noticeApi.adminPublish(n.id);
      toast.success(res.message);
      load();
    } catch (e) { toast.error(apiErrorMessage(e)); }
  };

  const remove = async (n) => {
    if (!window.confirm(`Delete "${n.title}"?`)) return;
    try {
      const res = await noticeApi.adminDelete(n.id);
      toast.success(res.message);
      load();
    } catch (e) { toast.error(apiErrorMessage(e)); }
  };

  const audience = (n) => (n.targets?.some((t) => t.type === 'all')
    ? 'Everyone'
    : `${n.targets?.length || 0} target(s)`);

  return (
    <Box className="p-24">
      <Box className="flex items-center justify-between mb-16 flex-wrap gap-12">
        <Typography variant="h5" fontWeight={700}>Manage Notices</Typography>
        <Box className="flex gap-12">
          <TextField select size="small" label="Status" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} sx={{ minWidth: 140 }}>
            <MenuItem value="">All</MenuItem>
            <MenuItem value="draft">Draft</MenuItem>
            <MenuItem value="scheduled">Scheduled</MenuItem>
            <MenuItem value="published">Published</MenuItem>
          </TextField>
          <Button variant="contained" onClick={() => setForm({ open: true, id: null })}>New notice</Button>
        </Box>
      </Box>

      <TableContainer component={Paper} variant="outlined">
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Title</TableCell><TableCell>Priority</TableCell><TableCell>Status</TableCell>
              <TableCell>Sent to</TableCell><TableCell>Read</TableCell><TableCell>Date</TableCell>
              <TableCell>Expires</TableCell><TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading && (
              <TableRow><TableCell colSpan={8} align="center"><CircularProgress size={24} /></TableCell></TableRow>
            )}
            {!loading && items.map((n) => (
              <TableRow key={n.id} hover>
                <TableCell sx={{ maxWidth: 260 }}>{n.is_pinned ? '📌 ' : ''}{n.title}</TableCell>
                <TableCell sx={{ textTransform: 'capitalize' }}>{n.priority}</TableCell>
                <TableCell><Chip size="small" color={STATUS_COLOR[n.status]} label={n.status} sx={{ textTransform: 'capitalize' }} /></TableCell>
                <TableCell>{audience(n)}</TableCell>
                <TableCell>{n.status === 'published' ? n.reads_count : '-'}</TableCell>
                <TableCell>{n.published_at || n.publish_at || n.created_at}</TableCell>
                <TableCell>{n.expires_at || '-'}</TableCell>
                <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                  <Button size="small" onClick={() => setForm({ open: true, id: n.id })}>Edit</Button>
                  {n.status !== 'published' && <Button size="small" onClick={() => publish(n)}>Publish</Button>}
                  {n.status === 'published' && <Button size="small" onClick={() => setReaders({ id: n.id, title: n.title })}>Readers</Button>}
                  <Button size="small" color="error" onClick={() => remove(n)}>Delete</Button>
                </TableCell>
              </TableRow>
            ))}
            {!loading && items.length === 0 && (
              <TableRow><TableCell colSpan={8} align="center">No notices yet.</TableCell></TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {meta.last_page > 1 && (
        <Box className="flex justify-center mt-16">
          <Pagination count={meta.last_page} page={page} onChange={(_, p) => setPage(p)} />
        </Box>
      )}

      <NoticeFormDialog
        open={form.open} noticeId={form.id}
        onClose={() => setForm({ open: false, id: null })} onSaved={load}
      />
      <NoticeReadersDialog noticeId={readers.id} title={readers.title} onClose={() => setReaders({ id: null, title: '' })} />
    </Box>
  );
}
