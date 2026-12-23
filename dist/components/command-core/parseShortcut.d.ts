import { type ParsedHotkeyChord } from "@tanstack/hotkeys";
import type { ShortcutPlatform } from "./types.js";
/** The keys of a sequence, which are written with a space between them. */
export declare function splitShortcut(shortcut: string): readonly string[];
/**
 * Reads a shortcut into its steps. An invalid one has no steps, so it matches nothing; development builds log why.
 */
export declare function parseShortcut(shortcut: string, platform: ShortcutPlatform): readonly ParsedHotkeyChord[];
