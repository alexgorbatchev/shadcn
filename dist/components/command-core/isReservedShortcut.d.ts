import type { ShortcutPlatform } from "./types.js";
/** Whether the browser keeps a shortcut to itself, so that no page can use it. */
export declare function isReservedShortcut(shortcut: string, platform: ShortcutPlatform): boolean;
