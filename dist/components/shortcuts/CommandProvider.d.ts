import { type ReactElement, type ReactNode } from "react";
import type { ICommandEntry, ICommands } from "../command-core/types.js";
export interface ICommandProviderProps {
    /** From `createCommands`. */
    commands: ICommands;
    children: ReactNode;
    /** Draws a command's icon in palettes and menus. */
    renderIcon?: (entry: ICommandEntry) => ReactNode;
}
/**
 * Gives commands to the components inside it, runs their shortcuts, and tells screen reader users why a command they
 * tried did not run.
 */
export declare function CommandProvider({ commands, children, renderIcon }: ICommandProviderProps): ReactElement;
