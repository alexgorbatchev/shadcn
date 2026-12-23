import type { IShortcutRecorderOptions } from "./types.js";
/**
 * Records shortcuts as they are pressed, before anything on the page sees the keys, until the returned function is
 * called. Tab, Shift+Tab and Escape are left for moving on and cancelling.
 */
export declare function recordShortcut({ platform, onChange, onReject, onCancel, onLeave, }: IShortcutRecorderOptions): () => void;
