import type { ICommandEntry, ShortcutPlatform } from "../command-core/types.js";
/** The `aria-keyshortcuts` value for a command, without sequences, which the attribute cannot express. */
export declare function getAriaShortcuts(entry: ICommandEntry, platform: ShortcutPlatform): string | undefined;
