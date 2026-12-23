import type { ParsedHotkeyChord } from "@tanstack/hotkeys";
import type { ShortcutPlatform } from "./types.js";
export interface IKeyPlace {
    /** The focused element and everything around it, innermost first. */
    path: readonly Element[];
    document: Document;
}
interface IKeyUse extends IKeyPlace {
    step: ParsedHotkeyChord;
    /** The element the command's shortcuts are limited to. */
    area: Element | null;
    inText: boolean;
    platform: ShortcutPlatform;
}
/** Whether a shortcut does something else in a text field: types, moves the caret, edits or uses the clipboard. */
export declare function isTextKey(step: ParsedHotkeyChord, platform: ShortcutPlatform): boolean;
/**
 * The dialog or menu that has the keyboard. Clicking a dialog's backdrop leaves nothing focused, and the open dialog
 * still has the keyboard then. A dialog that leaves focus on the page behind it does not.
 */
export declare function findOverlay({ path, document }: IKeyPlace): Element | undefined;
/** Whether the key belongs to what has focus, so the shortcut must not take it. */
export declare function isKeyKept({ path, document, step, area, inText, platform }: IKeyUse): boolean;
export {};
