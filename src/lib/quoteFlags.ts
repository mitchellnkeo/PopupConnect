import { useCallback, useEffect, useState } from "react";

function storageKey(userId: string) {
  return `freqnt:quote-flags:${userId}`;
}

function readFlags(userId: string) {
  if (typeof window === "undefined") return new Set<string>();
  try {
    const raw = window.localStorage.getItem(storageKey(userId));
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    if (!Array.isArray(parsed)) return new Set<string>();
    return new Set(parsed.filter((id): id is string => typeof id === "string"));
  } catch {
    return new Set<string>();
  }
}

function writeFlags(userId: string, ids: Set<string>) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(storageKey(userId), JSON.stringify([...ids]));
}

export function useQuoteFlags(userId: string | undefined) {
  const key = userId ?? "preview";
  const [flagged, setFlagged] = useState<Set<string>>(() => readFlags(key));

  useEffect(() => {
    setFlagged(readFlags(key));
  }, [key]);

  const toggleFlag = useCallback(
    (id: string) => {
      setFlagged((current) => {
        const next = new Set(current);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        writeFlags(key, next);
        return next;
      });
    },
    [key],
  );

  return { flagged, toggleFlag };
}
