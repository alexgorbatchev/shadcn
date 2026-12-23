import type { ParsedHotkeyChord } from "@tanstack/hotkeys";
import { CHARACTER_CODES } from "./constants.js";
import { parseShortcut } from "./parseShortcut.js";
import type { ShortcutPlatform } from "./types.js";

/** Whether a step types a character on its own. */
export function isCharacterStep(step: ParsedHotkeyChord): boolean {
  if (step.ctrl || step.alt || step.meta) return false;
  return step.key === undefined ? CHARACTER_CODES.test(step.code) : [...step.key].length === 1;
}

/**
 * Whether a shortcut starts with a plain character. Speech input and accidental presses trigger these, so people can
 * switch them off (WCAG 2.1.4).
 */
export function isCharacterShortcut(shortcut: string, platform: ShortcutPlatform): boolean {
  const [first] = parseShortcut(shortcut, platform);
  return first !== undefined && isCharacterStep(first);
}
