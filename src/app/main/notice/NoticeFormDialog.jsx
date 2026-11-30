import { useEffect, useState } from 'react';
import {
  Autocomplete, Box, Button, Checkbox, Chip, CircularProgress, Dialog, DialogActions, DialogContent,
  DialogTitle, FormControlLabel, MenuItem, Radio, RadioGroup, TextField, Typography,
} from '@mui/material';
import { toast } from 'react-toastify';
import { apiErrorMessage, noticeApi, toApiDate, toInputDate } from './noticeApi';

const EMPTY = {
  title: '', body: '', priority: 'normal', is_pinned: false, send_email: false,
  action: 'publish', publish_at: '', expires_at: '',
  audience: 'all', departments: [], designations: [], users: [],
};

/** Create (noticeId = null) or edit an existing notice. */
export default function NoticeFormDialog({ open, noticeId, onClose, onSaved }) {
  const [form, setForm] = useState(EMPTY);
  const [files, setFiles] = useState([]);
  const [existing, setExisting] = useState([]); // attachments already on the notice
  const [removed, setRemoved] = useState([]);
  const [status, setStatus] = useState('draft');
  const [opts, setOpts] = useState({ departments: [], designations: [], users: [] });
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const set = (patch) => setForm((f) => ({ ...f, ...patch }));
  const isEdit = Boolean(noticeId);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    (async () => {
      setLoading(true);
      setFiles([]); setRemoved([]); setExisting([]); setForm(EMPTY); setStatus('draft');
      try {
        const [departments, designations, users] = await Promise.all([
          noticeApi.departments(), noticeApi.designations(), noticeApi.users(),
        ]);
        const o = {
          departments: departments.map((d) => ({ id: d.id, label: d.department_name })),
          designations: designations.map((d) => ({ id: d.id, label: d.name })),
          users: users.map((u) => ({ id: u.id, label: u.name })),
        };
        if (cancelled) return;
        setOpts(o);

        if (noticeId) {
          const { notice } = await noticeApi.adminShow(noticeId);
          if (cancelled) return;
          const pick = (type, list) => notice.targets
            .filter((t) => t.type === type)
            .map((t) => list.find((x) => x.id === t.id))
            .filter(Boolean);
          const isAll = notice.targets.some((t) => t.type === 'all');
          setStatus(notice.status);
          setExisting(notice.attachments || []);
          setForm({
            ...EMPTY,
            title: notice.title, body: notice.body, priority: notice.priority,
            is_pinned: notice.is_pinned, send_email: notice.send_email,
            publish_at: toInputDate(notice.publish_at), expires_at: toInputDate(notice.expires_at),
            audience: isAll ? 'all' : 'specific',
            departments: pick('department', o.departments),
            designations: pick('designation', o.designations),
            users: pick('user', o.users),
          });
        }
      } catch (e) {
        toast.error(apiErrorMessage(e));
        onClose();
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, noticeId]);

  const buildTargets = () => (form.audience === 'all'
    ? [{ type: 'all' }]
    : [
      ...form.departments.map((d) => ({ type: 'department', id: d.id })),
      ...form.designations.map((d) => ({ type: 'designation', id: d.id })),
      ...form.users.map((u) => ({ type: 'user', id: u.id })),
    ]);

  const submit = async () => {
    const targets = buildTargets();
    if (!form.title.trim() || !form.body.trim()) return toast.error('Title and message are required.');
    if (targets.length === 0) return toast.error('Choose who should receive this notice.');
    if (!isEdit && form.action === 'schedule' && !form.publish_at) return toast.error('Choose a publish time.');

    const fd = new FormData();
    fd.append('title', form.title.trim());
    fd.append('body', form.body);
    fd.append('priority', form.priority);
    fd.append('is_pinned', form.is_pinned ? '1' : '0');
    fd.append('send_email', form.send_email ? '1' : '0');
    if (!isEdit) fd.append('action', form.action);
    if (form.publish_at && (form.action === 'schedule' || status === 'scheduled')) {
      fd.append('publish_at', toApiDate(form.publish_at));
    }
    if (form.expires_at) fd.append('expires_at', toApiDate(form.expires_at));
    fd.append('targets', JSON.stringify(targets));
    if (removed.length) fd.append('remove_attachments', JSON.stringify(removed));
    files.forEach((f) => fd.append('attachments[]', f));

    setSaving(true);
    try {
      const res = await noticeApi.adminSave(noticeId, fd);
      toast.success(res.message);
      onSaved();
      onClose();
    } catch (e) {
      toast.error(apiErrorMessage(e));
    } finally {
      setSaving(false);
    }
  };

  const picker = (label, key) => (
    <Autocomplete
      multiple size="small" options={opts[key]} value={form[key]}
      getOptionLabel={(o) => o.label || ''} isOptionEqualToValue={(a, b) => a.id === b.id}
      onChange={(_, v) => set({ [key]: v })}
      renderInput={(p) => <TextField {...p} label={label} />}
    />
  );

  return (
    <Dialog open={open} onClose={saving ? undefined : onClose} fullWidth maxWidth="md">
      <DialogTitle>{isEdit ? 'Edit notice' : 'New notice'}</DialogTitle>
      <DialogContent dividers>
        {loading ? (
          <Box className="flex justify-center p-24"><CircularProgress /></Box>
        ) : (
          <Box className="flex flex-col gap-16 pt-8">
            <TextField label="Title" value={form.title} onChange={(e) => set({ title: e.target.value })} inputProps={{ maxLength: 250 }} fullWidth />
            <TextField label="Message" value={form.body} onChange={(e) => set({ body: e.target.value })} multiline minRows={5} fullWidth />

            <Box className="flex gap-16 flex-wrap items-center">
              <TextField select size="small" label="Priority" value={form.priority} onChange={(e) => set({ priority: e.target.value })} sx={{ minWidth: 160 }}>
                <MenuItem value="normal">Normal</MenuItem>
                <MenuItem value="important">Important</MenuItem>
                <MenuItem value="urgent">Urgent</MenuItem>
              </TextField>
              <FormControlLabel control={<Checkbox checked={form.is_pinned} onChange={(e) => set({ is_pinned: e.target.checked })} />} label="Pin to top" />
              <FormControlLabel
                control={<Checkbox checked={form.send_email} disabled={status === 'published'} onChange={(e) => set({ send_email: e.target.checked })} />}
                label="Also send by email"
              />
              <TextField
                size="small" type="datetime-local" label="Expires at (optional)" InputLabelProps={{ shrink: true }}
                value={form.expires_at} onChange={(e) => set({ expires_at: e.target.value })}
              />
            </Box>

            <Box>
              <Typography variant="subtitle2">Send to</Typography>
              <RadioGroup row value={form.audience} onChange={(e) => set({ audience: e.target.value })}>
                <FormControlLabel value="all" control={<Radio />} label="Everyone" />
                <FormControlLabel value="specific" control={<Radio />} label="Specific people" />
              </RadioGroup>
              {form.audience === 'specific' && (
                <Box className="flex flex-col gap-12 mt-8">
                  {picker('Departments', 'departments')}
                  {picker('Designations', 'designations')}
                  {picker('Employees', 'users')}
                </Box>
              )}
            </Box>

            {!isEdit && (
              <Box className="flex gap-16 flex-wrap items-center">
                <TextField select size="small" label="When" value={form.action} onChange={(e) => set({ action: e.target.value })} sx={{ minWidth: 200 }}>
                  <MenuItem value="publish">Publish now</MenuItem>
                  <MenuItem value="schedule">Schedule</MenuItem>
                  <MenuItem value="draft">Save as draft</MenuItem>
                </TextField>
                {form.action === 'schedule' && (
                  <TextField
                    size="small" type="datetime-local" label="Publish at" InputLabelProps={{ shrink: true }}
                    value={form.publish_at} onChange={(e) => set({ publish_at: e.target.value })}
                  />
                )}
              </Box>
            )}
            {isEdit && status === 'scheduled' && (
              <TextField
                size="small" type="datetime-local" label="Publish at" InputLabelProps={{ shrink: true }}
                value={form.publish_at} onChange={(e) => set({ publish_at: e.target.value })} sx={{ maxWidth: 260 }}
              />
            )}

            <Box>
              <Typography variant="subtitle2" gutterBottom>Attachments (PDF, image, Word, Excel; max 5 files, 5 MB each)</Typography>
              <Box className="flex gap-8 flex-wrap mb-8">
                {existing.filter((a) => !removed.includes(a.path)).map((a) => (
                  <Chip key={a.path} label={a.name} onDelete={() => setRemoved((r) => [...r, a.path])} />
                ))}
                {files.map((f, i) => (
                  <Chip key={`${f.name}-${i}`} color="primary" variant="outlined" label={f.name}
                    onDelete={() => setFiles((fs) => fs.filter((_, j) => j !== i))} />
                ))}
              </Box>
              <Button component="label" size="small" variant="outlined">
                Add files
                <input hidden type="file" multiple accept=".pdf,.jpg,.jpeg,.png,.doc,.docx,.xls,.xlsx"
                  onChange={(e) => { setFiles((fs) => [...fs, ...Array.from(e.target.files)]); e.target.value = ''; }} />
              </Button>
            </Box>
          </Box>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={saving}>Cancel</Button>
        <Button variant="contained" onClick={submit} disabled={saving || loading}>
          {saving ? 'Saving…' : isEdit ? 'Save changes' : form.action === 'publish' ? 'Publish' : form.action === 'schedule' ? 'Schedule' : 'Save draft'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
