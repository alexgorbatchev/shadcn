import { type ParsedHotkeyChord } from "@tanstack/hotkeys";
import type { ShortcutPlatform } from "./types.js";
/** One shortcut of one command, in the order commands are asked. */
export interface IKeyBinding {
    steps: readonly ParsedHotkeyChord[];
    area: Element | null;
    inText: boolean;
    repeat: boolean;
    /** Whether the app leaves this key press to the page. */
    isTaken: (event: KeyboardEvent) => boolean;
    /** Whether the command is offered now, even if it would refuse. */
    isOffered: () => boolean;
    /** Runs the command and returns what to do when a held key comes up. */
    run: () => (() => void) | undefined;
}
interface IKeyListenerOptions {
    target: Window;
    platform: ShortcutPlatform;
    getBindings: (path: readonly Element[]) => readonly IKeyBinding[];
}
/** Runs the shortcuts pressed in a window, and returns the function that stops. */
export declare function createKeyListener({ target, platform, getBindings }: IKeyListenerOptions): () => void;
export {};
