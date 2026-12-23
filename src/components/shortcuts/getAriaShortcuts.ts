import { formatShortcut } from "../command-core/formatShortcut.js";
import type { ICommandEntry, ShortcutPlatform } from "../command-core/types.js";

/** The `aria-keyshortcuts` value for a command, without sequences, which the attribute cannot express. */
export function getAriaShortcuts(entry: ICommandEntry, platform: ShortcutPlatform): string | undefined {
  const names = entry.activeShortcuts.map((shortcut) => formatShortcut(shortcut, platform).aria);
  return names.filter((name) => name !== undefined).join(" ") || undefined;
}
