import type { ParsedHotkeyChord } from "@tanstack/hotkeys";
import type { ShortcutPlatform } from "./types.js";
/** Whether a step types a character on its own. */
export declare function isCharacterStep(step: ParsedHotkeyChord): boolean;
/**
 * Whether a shortcut starts with a plain character. Speech input and accidental presses trigger these, so people can
 * switch them off (WCAG 2.1.4).
 */
export declare function isCharacterShortcut(shortcut: string, platform: ShortcutPlatform): boolean;
