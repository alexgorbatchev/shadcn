import { useMemo, useSyncExternalStore } from "react";

/**
 * Whether a CSS media query matches, updated as it changes. It is `false` on the server, during hydration, and where the
 * environment has no `matchMedia`, such as a DOM emulation in tests.
 */
export function useMediaQuery(query: string): boolean {
  const media = useMemo(
    () => (typeof window === "undefined" || !("matchMedia" in window) ? undefined : window.matchMedia(query)),
    [query],
  );
  return useSyncExternalStore(
    (listener) => {
      media?.addEventListener("change", listener);
      return () => media?.removeEventListener("change", listener);
    },
    () => media?.matches ?? false,
    () => false,
  );
}
