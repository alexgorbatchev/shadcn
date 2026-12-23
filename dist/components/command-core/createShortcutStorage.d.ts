import type { ICommandsOptions, IShortcutSettings } from "./types.js";
type ShortcutStorage = Required<Pick<ICommandsOptions<unknown>, "settings" | "onSettingsChange">>;
/** Reads saved settings, leaving out whatever is missing or damaged. */
export declare function parseShortcutSettings(saved: string | null): Partial<IShortcutSettings>;
/**
 * Keeps shortcut settings in the browser under a key. Spread the result into the options of `createCommands`. A
 * browser that refuses storage, as some private windows do, keeps the settings until the page closes.
 */
export declare function createShortcutStorage(key: string): ShortcutStorage;
export {};
