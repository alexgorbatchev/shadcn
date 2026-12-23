import { type ReactElement, type ReactNode } from "react";
/** Switches shortcuts that start with a plain character on and off, with one of the app's own as the example. */
export declare function SingleKeySwitch(): ReactElement | null;
/** Every shortcut that works now, by group. Single-key shortcuts stay listed while they are off, marked as such. */
export declare function ShortcutListPanel(): ReactElement;
interface IShortcutListProps {
    /** The shortcuts that open the list. Defaults to `?` and `Mod+/`. */
    shortcuts?: readonly string[];
    group?: string;
    title?: string;
    /** Settings to show above the list, after the switch for single-key shortcuts. */
    children?: ReactNode;
}
/**
 * A dialog that lists the shortcuts, with a command that opens it. Place it once, next to the app. With a
 * `ShortcutEditor` next to it, it also leads there.
 */
export declare function ShortcutList({ shortcuts, group, title, children, }: IShortcutListProps): ReactElement;
export {};
