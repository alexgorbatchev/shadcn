// src/hooks/useMediaQuery.ts
import { useMemo, useSyncExternalStore } from "react";
function useMediaQuery2(query) {
  const media = useMemo(() => typeof window === "undefined" || !("matchMedia" in window) ? undefined : window.matchMedia(query), [query]);
  return useSyncExternalStore((listener) => {
    media?.addEventListener("change", listener);
    return () => media?.removeEventListener("change", listener);
  }, () => media?.matches ?? false, () => false);
}

export { useMediaQuery2 };
