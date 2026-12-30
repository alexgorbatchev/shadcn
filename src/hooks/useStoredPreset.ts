import { useCallback, useState, useSyncExternalStore } from "react";
import { THEME_PRESETS } from "../theme/constants.js";
import type { ThemePreset } from "../theme/types.js";

interface IUnsavedPreset {
  key: string;
  preset: ThemePreset;
}

export function useStoredPreset(
  key: string | undefined,
  fallback: ThemePreset,
): [ThemePreset, (preset: ThemePreset) => void] {
  const [unsaved, setUnsaved] = useState<IUnsavedPreset>();

  const subscribe = useCallback(
    (onChange: () => void) => {
      if (key === undefined) return () => {};
      const onStorage = (event: Event) => {
        if (event instanceof StorageEvent && (event.key === key || event.key === null)) onChange();
      };
      window.addEventListener("storage", onStorage);
      window.addEventListener("local-storage", onStorage);
      return () => {
        window.removeEventListener("storage", onStorage);
        window.removeEventListener("local-storage", onStorage);
      };
    },
    [key],
  );

  const preset = useSyncExternalStore(
    subscribe,
    () => {
      if (key === undefined) return fallback;
      if (unsaved?.key === key) return unsaved.preset;
      try {
        const raw = window.localStorage.getItem(key);
        const stored: unknown = raw === null ? undefined : JSON.parse(raw);
        return THEME_PRESETS.find(({ value }) => value === stored)?.value ?? fallback;
      } catch {
        return fallback;
      }
    },
    () => fallback,
  );

  const setPreset = useCallback(
    (next: ThemePreset) => {
      if (key === undefined) return;
      try {
        window.localStorage.setItem(key, JSON.stringify(next));
      } catch {
        setUnsaved({ key, preset: next });
        return;
      }
      setUnsaved(undefined);
      window.dispatchEvent(new StorageEvent("local-storage", { key }));
    },
    [key],
  );
  return [preset, setPreset];
}
