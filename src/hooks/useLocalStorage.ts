import { useEffect, useState, type Dispatch, type SetStateAction } from "react";

function read<T>(key: string, fallback: T): T {
  const raw = localStorage.getItem(key);
  if (raw === null) return fallback;
  try {
    const parsed: unknown = JSON.parse(raw);
    // older versions stored plain strings (e.g. the name) without JSON encoding
    if (typeof fallback === "string" && typeof parsed !== "string") return raw as T;
    return parsed as T;
  } catch {
    return typeof fallback === "string" ? (raw as T) : fallback;
  }
}

// useState that is persisted to localStorage under `key`. A null value removes the key.
export function useLocalStorage<T>(key: string, fallback: T): [T, Dispatch<SetStateAction<T>>] {
  const [value, setValue] = useState<T>(() => read(key, fallback));

  useEffect(() => {
    if (value === null) {
      localStorage.removeItem(key);
    } else {
      localStorage.setItem(key, JSON.stringify(value));
    }
  }, [key, value]);

  return [value, setValue];
}
