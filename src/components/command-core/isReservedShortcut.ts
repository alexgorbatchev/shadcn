import { parseShortcut } from "./parseShortcut.js";
import type { ShortcutPlatform } from "./types.js";

/** Opening and closing windows and tabs, and leaving the browser: pages never receive these. */
const BROWSER_KEYS: Readonly<Record<ShortcutPlatform, ReadonlySet<string>>> = {
  mac: new Set(["N", "Q", "T", "W"]),
  windows: new Set(["N", "T", "W"]),
  linux: new Set(["N", "T", "W"]),
};

/** Whether the browser keeps a shortcut to itself, so that no page can use it. */
export function isReservedShortcut(shortcut: string, platform: ShortcutPlatform): boolean {
  return parseShortcut(shortcut, platform).some((step) => {
    const name = step.key ?? step.code.replace(/^Key/, "");
    const isMod = platform === "mac" ? step.meta && !step.ctrl : step.ctrl && !step.meta;
    return isMod && !step.alt && BROWSER_KEYS[platform].has(name);
  });
}
