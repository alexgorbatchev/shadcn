import type { IShortcutLabel, ShortcutPlatform } from "./types.js";
/** Names a shortcut for people, as keycaps and as text, and for assistive technology. */
export declare function formatShortcut(shortcut: string, platform: ShortcutPlatform): IShortcutLabel;
