import type { ICommandsOptions, IShortcutSettings, ShortcutKeymap } from "./types.js";

type ShortcutStorage = Required<Pick<ICommandsOptions<unknown>, "settings" | "onSettingsChange">>;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isStringList(value: unknown): value is readonly string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

function readKeymap(value: unknown): ShortcutKeymap {
  if (!isRecord(value)) return {};
  return Object.fromEntries(Object.entries(value).flatMap(([id, keys]) => (isStringList(keys) ? [[id, keys]] : [])));
}

/** Reads saved settings, leaving out whatever is missing or damaged. */
export function parseShortcutSettings(saved: string | null): Partial<IShortcutSettings> {
  if (!saved) return {};
  let value: unknown;
  try {
    value = JSON.parse(saved);
  } catch {
    return {};
  }
  if (!isRecord(value)) return {};
  return {
    keymap: readKeymap(value.keymap),
    ...(typeof value.isSingleKeyEnabled === "boolean" && { isSingleKeyEnabled: value.isSingleKeyEnabled }),
    ...(typeof value.presetId === "string" && { presetId: value.presetId }),
  };
}

/**
 * Keeps shortcut settings in the browser under a key. Spread the result into the options of `createCommands`. A
 * browser that refuses storage, as some private windows do, keeps the settings until the page closes.
 */
export function createShortcutStorage(key: string): ShortcutStorage {
  let saved: string | null = null;
  try {
    saved = globalThis.localStorage.getItem(key);
  } catch {
    // Reading storage throws where it is blocked, and there is none on a server.
  }
  return {
    settings: parseShortcutSettings(saved),
    onSettingsChange: (settings) => {
      try {
        globalThis.localStorage.setItem(key, JSON.stringify(settings));
      } catch {
        // The settings still apply to this page.
      }
    },
  };
}
