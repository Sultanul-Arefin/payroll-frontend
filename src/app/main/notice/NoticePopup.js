import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import {
  Box, Button, Chip, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, Typography,
} from '@mui/material';
import { noticeApi } from './noticeApi';

const PRIORITY_COLOR = { urgent: 'error', important: 'warning', normal: 'default' };
const SESSION_KEY = 'noticePopupShownFor';
const PUBLIC_PATHS = /^\/(sign-in|sign-up|sign-out|forgot|reset)/i;

/**
 * Lives outside React state on purpose: the layout can remount this component
 * (login redirects, layout changes). The result of the fetch and the "already
 * dismissed" flag must survive that, otherwise the popup randomly never appears.
 */
const store = { key: null, promise: null, notice: null, moreCount: 0, dismissed: false };

function formatDate(value) {
  if (!value) return '';
  const d = new Date(value.replace(' ', 'T'));
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleString('en-GB', {
    day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true,
  });
}

/**
 * Shows the MOST RECENT notice as a modal right after login.
 * The X (top right) or "Got it" closes it; the notice is marked read when it is closed.
 * Mount it ONCE in src/app/App.js, inside <BrowserRouter> (a place that never remounts):
 *
 *   <NoticePopup roles={['EMPLOYEE']} />     // only these roles (userInfo.user_role)
 *   <NoticePopup />                          // every role
 *   <NoticePopup onlyUnread={false} />       // latest notice at every login, even if read
 */
export default function NoticePopup({ roles = null, onlyUnread = true }) {
  const location = useLocation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [notice, setNotice] = useState(null);
  const [moreCount, setMoreCount] = useState(0);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; };
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (!token || PUBLIC_PATHS.test(location.pathname)) return;

    // New login = new token = new check.
    const key = token.slice(-16);
    if (sessionStorage.getItem(SESSION_KEY) === key) return; // already shown and closed in this login

    if (roles) {
      try {
        const role = JSON.parse(localStorage.getItem('userInfo'))?.user_role;
        if (!roles.includes(role)) return;
      } catch (e) {
        return;
      }
    }

    // Already on the notice page: the user is looking at the notices anyway.
    if (location.pathname.startsWith('/notice-board')) {
      sessionStorage.setItem(SESSION_KEY, key);
      return;
    }

    const show = () => {
      if (mounted.current && store.key === key && store.notice && !store.dismissed) {
        setNotice(store.notice);
        setMoreCount(store.moreCount);
      }
    };

    // Already fetched (or fetching) for this login: just show the result.
    if (store.key === key) {
      if (store.promise) store.promise.then(show);
      return;
    }

    store.key = key;
    store.notice = null;
    store.dismissed = false;
    store.promise = noticeApi.list({ unread: onlyUnread ? 1 : undefined, rows: 20 })
      .then((res) => {
        const list = res.data || [];
        if (list.length === 0) return;

        // Most recent = newest published time (id breaks ties).
        store.notice = [...list].sort((a, b) => (
          String(b.published_at).localeCompare(String(a.published_at)) || (b.id - a.id)
        ))[0];
        store.moreCount = Math.max((res.meta?.total ?? list.length) - 1, 0);
      })
      // On failure forget it, so the next navigation can try again.
      .catch(() => { store.key = null; });

    store.promise.then(show);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  const dismiss = (goToBoard = false) => {
    const current = notice;
    store.dismissed = true;
    if (store.key) sessionStorage.setItem(SESSION_KEY, store.key);
    setNotice(null);

    // Marked read once the user has actually seen it and closed it.
    if (current && !current.is_read) {
      noticeApi.markRead(current.id)
        .then(() => queryClient.invalidateQueries(['notifications'])) // refresh the bell number
        .catch(() => {});
    }
    if (goToBoard) navigate('/notice-board');
  };

  if (!notice) return null;

  return (
    <Dialog open onClose={() => dismiss()} fullWidth maxWidth="sm" scroll="paper">
      <DialogTitle sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 1, pr: 1 }}>
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap', mb: 0.5 }}>
            <Typography variant="caption" color="text.secondary" sx={{ letterSpacing: 0.5, textTransform: 'uppercase' }}>
              Notice
            </Typography>
            {notice.priority !== 'normal' && (
              <Chip size="small" color={PRIORITY_COLOR[notice.priority]} label={notice.priority} sx={{ textTransform: 'capitalize' }} />
            )}
            {notice.is_pinned && <Chip size="small" variant="outlined" label="Pinned" />}
          </Box>
          <Typography variant="h6" fontWeight={700}>{notice.title}</Typography>
          <Typography variant="caption" color="text.secondary">
            {formatDate(notice.published_at)}{notice.created_by?.name ? ` · ${notice.created_by.name}` : ''}
          </Typography>
        </Box>
        <IconButton aria-label="Close" onClick={() => dismiss()}>
          <FuseSvgIcon>heroicons-outline:x</FuseSvgIcon>
        </IconButton>
      </DialogTitle>

      <DialogContent dividers>
        {/* Plain text on purpose: never render notice text as HTML */}
        <Typography sx={{ whiteSpace: 'pre-wrap' }}>{notice.body}</Typography>
        {notice.attachments?.length > 0 && (
          <Box sx={{ mt: 2 }}>
            <Typography variant="subtitle2" gutterBottom>Attachments</Typography>
            {notice.attachments.map((a) => (
              <div key={a.path}><a href={a.url} target="_blank" rel="noreferrer">{a.name}</a></div>
            ))}
          </Box>
        )}
      </DialogContent>

      <DialogActions sx={{ justifyContent: 'space-between', px: 3, py: 1.5 }}>
        <Button size="small" onClick={() => dismiss(true)}>
          {moreCount > 0 ? `View all notices (${moreCount} more)` : 'View all notices'}
        </Button>
        <Button variant="contained" onClick={() => dismiss()}>Got it</Button>
      </DialogActions>
    </Dialog>
  );
}
