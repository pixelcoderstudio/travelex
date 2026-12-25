import { useEffect, useState } from "react";

export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const stored = localStorage.getItem(`traveluxe-${key}`);
      return stored ? (JSON.parse(stored) as T) : initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(`traveluxe-${key}`, JSON.stringify(value));
    } catch {
      window.dispatchEvent(new CustomEvent("traveluxe-storage-error"));
    }
  }, [key, value]);

  return [value, setValue] as const;
}
