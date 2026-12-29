import { useCallback, useEffect, useRef, useState } from 'react';

/** Runs `load` now and then every `ms`. Returns its latest result and a way to refresh at once. */
export function usePoll(load, ms) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const loadRef = useRef(load);
  const latest = useRef(0);
  loadRef.current = load;

  const refresh = useCallback(async () => {
    const ticket = ++latest.current;
    try {
      const result = await loadRef.current();
      // A slower, older reply must not overwrite a newer one.
      if (ticket === latest.current) {
        setData(result);
        setError(null);
      }
    } catch (e) {
      if (ticket === latest.current) setError(e);
    }
  }, []);

  useEffect(() => {
    refresh();
    const timer = setInterval(refresh, ms);
    return () => clearInterval(timer);
  }, [refresh, ms]);

  return { data, error, refresh };
}
