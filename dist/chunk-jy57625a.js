// src/components/assistant-ui/hooks/usePrefersReducedMotion.ts
import { useSyncExternalStore } from "react";
var QUERY = "(prefers-reduced-motion: reduce)";
function subscribe(onChange) {
  const query = window.matchMedia(QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}
function readPreference() {
  return window.matchMedia(QUERY).matches;
}
function readServerPreference() {
  return true;
}
function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribe, readPreference, readServerPreference);
}

export { usePrefersReducedMotion };
