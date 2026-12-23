import { type ReactElement, type ReactNode } from "react";
import type { ICommandPaletteOptions, IPaletteItem } from "../command-core/types.js";
import type { IDensityProps } from "../../density/types.js";
interface IPaletteLook extends IDensityProps {
    title: string;
    placeholder: string;
    /** Replaces what a row shows; the palette keeps the row itself, its keys and its reason. */
    renderItem?: (item: IPaletteItem) => ReactNode;
    /** Shown when nothing matches. */
    renderEmpty?: (query: string) => ReactNode;
}
type CommandPaletteProps = Partial<IPaletteLook> & Omit<ICommandPaletteOptions, "commandId"> & {
    /** The shortcuts that open the palette, and close it again. Defaults to `Mod+K`. */
    shortcuts?: readonly string[];
    group?: string;
};
/**
 * A palette that searches the commands of the nearest `CommandProvider` and the content of its sources, with a command
 * that opens it. Place it once, next to the app. Commands act on what was selected when it opened.
 */
export declare function CommandPalette({ shortcuts, group, title, placeholder, recentLimit, recentHeading, groupLimit, searchDelay, ...look }: CommandPaletteProps): ReactElement | null;
export {};
