import { useState, useEffect } from "react";

// Menunda update value sampai user berhenti mengetik selama `delay` ms
// Mencegah pemanggilan API berulang kali saat mengetik di search bar
export function useDebounce<T>(value: T, delay: number = 500): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer); // Bersihkan timer lama tiap ketikan baru
  }, [value, delay]);

  return debouncedValue;
}