import { type ReactElement } from "react";
/** Lists every command with its shortcuts, to change, add, remove and reset them. */
export declare function ShortcutEditorPanel(): ReactElement;
interface IShortcutEditorProps {
    /** The shortcuts that open the editor. It has none by default. */
    shortcuts?: readonly string[];
    group?: string;
    title?: string;
}
/** A dialog in which people change shortcuts, with a command that opens it. Place it once, next to the app. */
export declare function ShortcutEditor({ shortcuts, group, title, }: IShortcutEditorProps): ReactElement;
export {};
