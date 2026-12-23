import type { ICommandEntry } from "../command-core/types.js";
export interface IShortcutRow {
    entry: ICommandEntry;
    /** The command's name, after the name of the command whose option it is. */
    label: string;
    isOption: boolean;
}
export interface IShortcutGroup {
    heading: string;
    rows: readonly IShortcutRow[];
}
/** Commands and options under their headings, in the order the headings first appear. */
export declare function groupEntries(entries: readonly ICommandEntry[], isShown: (row: IShortcutRow) => boolean, ungroupedHeading: string): readonly IShortcutGroup[];
