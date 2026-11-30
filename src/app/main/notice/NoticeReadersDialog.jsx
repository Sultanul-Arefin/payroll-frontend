import { useEffect, useState } from 'react';
import {
  Box, Button, Chip, CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle,
  Pagination, Tab, Table, TableBody, TableCell, TableHead, TableRow, Tabs, Typography,
} from '@mui/material';
import { toast } from 'react-toastify';
import { apiErrorMessage, noticeApi } from './noticeApi';

/** Who has read the notice and who hasn't. */
export default function NoticeReadersDialog({ noticeId, title, onClose }) {
  const [tab, setTab] = useState('all'); // all | read | unread
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => { setTab('all'); setPage(1); setData(null); }, [noticeId]);

  useEffect(() => {
    if (!noticeId) return;
    setLoading(true);
    noticeApi.adminReaders(noticeId, { page, status: tab === 'all' ? undefined : tab })
      .then(setData)
      .catch((e) => toast.error(apiErrorMessage(e)))
      .finally(() => setLoading(false));
  }, [noticeId, tab, page]);

  const s = data?.summary;
  const rows = data?.readers?.data || [];

  return (
    <Dialog open={Boolean(noticeId)} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle>
        Readers: {title}
        {s && (
          <Box className="flex gap-8 mt-8">
            <Chip size="small" label={`Total ${s.total}`} />
            <Chip size="small" color="success" label={`Read ${s.read}`} />
            <Chip size="small" color="warning" label={`Not read ${s.unread}`} />
          </Box>
        )}
      </DialogTitle>
      <DialogContent dividers>
        <Tabs value={tab} onChange={(_, v) => { setTab(v); setPage(1); }} sx={{ mb: 1 }}>
          <Tab value="all" label="All" />
          <Tab value="read" label="Read" />
          <Tab value="unread" label="Not read" />
        </Tabs>
        {loading ? (
          <Box className="flex justify-center p-24"><CircularProgress size={28} /></Box>
        ) : (
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell><TableCell>Department</TableCell>
                <TableCell>Status</TableCell><TableCell>Read at</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((r) => (
                <TableRow key={r.id}>
                  <TableCell>{r.name}<Typography variant="caption" display="block" color="text.secondary">{r.email}</Typography></TableCell>
                  <TableCell>{r.department || '-'}</TableCell>
                  <TableCell><Chip size="small" color={r.is_read ? 'success' : 'default'} label={r.is_read ? 'Read' : 'Not read'} /></TableCell>
                  <TableCell>{r.read_at || '-'}</TableCell>
                </TableRow>
              ))}
              {rows.length === 0 && (
                <TableRow><TableCell colSpan={4} align="center">No one to show.</TableCell></TableRow>
              )}
            </TableBody>
          </Table>
        )}
        {data?.readers?.last_page > 1 && (
          <Box className="flex justify-center mt-16">
            <Pagination count={data.readers.last_page} page={page} onChange={(_, p) => setPage(p)} />
          </Box>
        )}
      </DialogContent>
      <DialogActions><Button onClick={onClose}>Close</Button></DialogActions>
    </Dialog>
  );
}
