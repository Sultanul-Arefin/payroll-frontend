import { useEffect, useState } from 'react';
import { expenseApi } from './expenseApi';

const NONE = { view: false, approve: false, pay: false, manage: false, export: false };

// One request per login (a new login has a new token, so a different user never sees old permissions).
let cache = { key: null, value: null };
const currentKey = () => (localStorage.getItem('accessToken') || '').slice(-16);

/**
 * What the logged-in user's role may do in Expense Management:
 * { view, approve, pay, manage, export }. null while it is still loading.
 * The roles are set in Modules/Expense/Config/config.php on the server, so the screen never has to guess.
 */
export default function useExpensePermissions() {
  const [perms, setPerms] = useState(cache.key === currentKey() ? cache.value : null);

  useEffect(() => {
    const key = currentKey();
    if (cache.key === key && cache.value) {
      setPerms(cache.value);
      return undefined;
    }
    let cancelled = false;
    expenseApi.permissions()
      .then((p) => { cache = { key, value: p }; if (!cancelled) setPerms(p); })
      .catch(() => { if (!cancelled) setPerms(NONE); });
    return () => { cancelled = true; };
  }, []);

  return perms;
}
