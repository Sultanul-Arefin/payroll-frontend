import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Box, Button, Chip, CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle,
  Pagination, Paper, TextField, ToggleButton, ToggleButtonGroup, Typography,
} from '@mui/material';
import { toast } from 'react-toastify';
import { apiErrorMessage, noticeApi } from './noticeApi';

const PRIORITY_COLOR = { urgent: 'error', important: 'warning', normal: 'default' };

function formatSize(bytes) {
  if (!bytes) return '';
  return bytes > 1048576 ? `${(bytes / 1048576).toFixed(1)} MB` : `${Math.ceil(bytes / 1024)} KB`;
}

/** "2026-11-30 14:49:39" -> "30 Nov 2026, 02:49 PM" */
function formatDate(value) {
  if (!value) return '';
  const d = new Date(value.replace(' ', 'T'));
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleString('en-GB', {
    day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true,
  });
}

export default function NoticeBoard() {
  const [params, setParams] = useSearchParams();
  const [items, setItems] = useState([]);
  const [meta, setMeta] = useState({ current_page: 1, last_page: 1 });
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState('all'); // all | unread
  const [search, setSearch] = useState('');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(null); // notice shown in the dialog

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await noticeApi.list({
        page,
        search: query || undefined,
        unread: filter === 'unread' ? 1 : undefined,
      });
      setItems(res.data);
      setMeta(res.meta);
    } catch (e) {
      toast.error(apiErrorMessage(e));
    } finally {
      setLoading(false);
    }
  }, [page, query, filter]);

  useEffect(() => { load(); }, [load]);

  // Debounce the search box
  useEffect(() => {
    const t = setTimeout(() => { setPage(1); setQuery(search.trim()); }, 400);
    return () => clearTimeout(t);
  }, [search]);

  const markRead = async (notice) => {
    if (notice.is_read) return;
    try {
      await noticeApi.markRead(notice.id);
      setItems((prev) => prev.map((n) => (n.id === notice.id ? { ...n, is_read: true } : n)));
    } catch (e) { /* non-blocking */ }
  };

  const openNotice = async (notice) => {
    setOpen(notice);
    markRead(notice);
  };

  // Deep link from the bell: /notice-board?notice=12
  useEffect(() => {
    const id = params.get('notice');
    if (!id) return;
    noticeApi.show(id)
      .then((n) => { setOpen(n); markRead(n); })
      .catch((e) => toast.error(apiErrorMessage(e)))
      .finally(() => { params.delete('notice'); setParams(params, { replace: true }); });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Box className="p-24" sx={{ width: '100%', maxWidth: 960, mx: 'auto' }}>
      <Typography variant="h5" fontWeight={700} gutterBottom>Notice Board</Typography>

      <Box className="flex flex-wrap items-center gap-12 mb-16">
        <ToggleButtonGroup
          size="small" exclusive value={filter}
          onChange={(_, v) => { if (v) { setFilter(v); setPage(1); } }}
        >
          <ToggleButton value="all">All</ToggleButton>
          <ToggleButton value="unread">Unread</ToggleButton>
        </ToggleButtonGroup>
        <TextField size="small" placeholder="Search notices" value={search} onChange={(e) => setSearch(e.target.value)} />
      </Box>

      {loading && <Box className="flex justify-center p-24"><CircularProgress size={28} /></Box>}

      {!loading && items.length === 0 && (
        <Typography color="text.secondary" className="p-24 text-center">No notices to show.</Typography>
      )}

      {items.map((n) => (
        <Paper
          key={n.id} variant="outlined" onClick={() => openNotice(n)}
          sx={{
            p: 2, mb: 1.5, cursor: 'pointer', borderRadius: 2,
            borderLeft: 4, borderLeftColor: n.is_read ? 'divider' : 'primary.main',
            bgcolor: n.is_read ? 'background.paper' : 'rgba(55, 48, 163, 0.06)',
            '&:hover': { boxShadow: 2 },
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 1.5 }}>
            <Typography fontWeight={n.is_read ? 500 : 800} sx={{ flex: 1 }}>{n.title}</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, flexShrink: 0 }}>
              {n.priority !== 'normal' && (
                <Chip size="small" color={PRIORITY_COLOR[n.priority]} label={n.priority} sx={{ textTransform: 'capitalize' }} />
              )}
              {n.is_pinned && <Chip size="small" variant="outlined" label="Pinned" />}
              {!n.is_read && <Chip size="small" color="primary" label="New" />}
            </Box>
          </Box>
          <Typography
            variant="body2" color="text.secondary"
            sx={{ mt: 0.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', whiteSpace: 'pre-wrap' }}
          >
            {n.body}
          </Typography>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.75 }}>
            {formatDate(n.published_at)}
            {n.created_by?.name ? ` · ${n.created_by.name}` : ''}
            {n.attachments?.length ? ` · ${n.attachments.length} attachment${n.attachments.length > 1 ? 's' : ''}` : ''}
          </Typography>
        </Paper>
      ))}

      {meta.last_page > 1 && (
        <Box className="flex justify-center mt-16">
          <Pagination count={meta.last_page} page={page} onChange={(_, p) => setPage(p)} />
        </Box>
      )}

      <Dialog open={Boolean(open)} onClose={() => setOpen(null)} fullWidth maxWidth="sm">
        {open && (
          <>
            <DialogTitle>
              {open.title}
              <Box className="flex gap-8 mt-4">
                {open.priority !== 'normal' && (
                  <Chip size="small" color={PRIORITY_COLOR[open.priority]} label={open.priority} sx={{ textTransform: 'capitalize' }} />
                )}
                <Typography variant="caption" color="text.secondary">
                  {formatDate(open.published_at)} {open.created_by?.name ? `· ${open.created_by.name}` : ''}
                </Typography>
              </Box>
            </DialogTitle>
            <DialogContent dividers>
              {/* Body is plain text: render as text, never as HTML */}
              <Typography sx={{ whiteSpace: 'pre-wrap' }}>{open.body}</Typography>
              {open.attachments?.length > 0 && (
                <Box className="mt-16">
                  <Typography variant="subtitle2" gutterBottom>Attachments</Typography>
                  {open.attachments.map((a) => (
                    <div key={a.path}>
                      <a href={a.url} target="_blank" rel="noreferrer">{a.name}</a>{' '}
                      <Typography component="span" variant="caption" color="text.secondary">{formatSize(a.size)}</Typography>
                    </div>
                  ))}
                </Box>
              )}
            </DialogContent>
            <DialogActions><Button onClick={() => setOpen(null)}>Close</Button></DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
}
