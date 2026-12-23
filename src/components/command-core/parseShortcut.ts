import { checkHotkey, parseHotkey, validateHotkey, type ParsedHotkeyChord } from "@tanstack/hotkeys";
import type { ShortcutPlatform } from "./types.js";

const parsed = new Map<string, readonly ParsedHotkeyChord[]>();

/** The keys of a sequence, which are written with a space between them. */
export function splitShortcut(shortcut: string): readonly string[] {
  return shortcut.trim().split(/\s+/).filter(Boolean);
}

/**
 * Reads a shortcut into its steps. An invalid one has no steps, so it matches nothing; development builds log why.
 */
export function parseShortcut(shortcut: string, platform: ShortcutPlatform): readonly ParsedHotkeyChord[] {
  const key = `${platform} ${shortcut}`;
  const known = parsed.get(key);
  if (known) return known;
  const steps = splitShortcut(shortcut);
  checkHotkey(steps);
  const result = validateHotkey(steps).valid ? parseHotkey(steps, platform) : [];
  parsed.set(key, result);
  return result;
}
