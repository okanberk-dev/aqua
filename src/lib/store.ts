"use client";

import { useCallback, useSyncExternalStore } from "react";

const EMPTY: number[] = [];
/** what the server sends: the list lives in the browser and has not been read yet */
const UNREAD: number[] = [];

/** A tiny localStorage-backed list of apartment ids, shared across tabs. */
export function createIdStore(key: string, max = Infinity) {
  const EVENT = `${key}-change`;
  let cache: { raw: string | null; ids: number[] } = { raw: null, ids: EMPTY };

  const read = (): number[] => {
    const raw = window.localStorage.getItem(key);
    if (raw === cache.raw) return cache.ids;
    let ids: number[] = EMPTY;
    try {
      const parsed = raw ? JSON.parse(raw) : [];
      ids = Array.isArray(parsed) ? parsed.filter((n): n is number => typeof n === "number") : EMPTY;
    } catch {
      ids = EMPTY;
    }
    cache = { raw, ids };
    return ids;
  };

  const write = (ids: number[]) => {
    window.localStorage.setItem(key, JSON.stringify(ids));
    window.dispatchEvent(new Event(EVENT));
  };

  const subscribe = (cb: () => void) => {
    const onStorage = (e: StorageEvent) => e.key === key && cb();
    window.addEventListener(EVENT, cb);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(EVENT, cb);
      window.removeEventListener("storage", onStorage);
    };
  };

  return function useIds() {
    const ids = useSyncExternalStore(subscribe, read, () => UNREAD);
    const toggle = useCallback((id: number) => {
      const cur = read();
      if (cur.includes(id)) return write(cur.filter((x) => x !== id));
      write([...cur, id].slice(-max));
    }, []);
    const remove = useCallback((id: number) => write(read().filter((x) => x !== id)), []);
    const clear = useCallback(() => write([]), []);
    return { ids, ready: ids !== UNREAD, toggle, remove, clear, has: (id: number) => ids.includes(id), max };
  };
}
