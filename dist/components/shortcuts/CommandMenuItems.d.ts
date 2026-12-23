import { type ComponentProps, type ReactElement } from "react";
import type { ICommandEntry } from "../command-core/types.js";
import { MenuItem } from "../MenuParts.js";
interface IEntryProps extends Pick<ComponentProps<typeof MenuItem>, "variant" | "density"> {
    entry: ICommandEntry;
}
type CommandMenuItemProps = Omit<IEntryProps, "entry"> & {
    commandId: string;
};
/**
 * A menu item that runs a command, for any menu of this package. The command supplies its name, keys, description and
 * the reason it cannot run; one with options becomes a submenu. It is not shown while the command is not offered.
 */
export declare function CommandMenuItem({ commandId, ...props }: CommandMenuItemProps): ReactElement | null;
interface ICommandMenuItemsProps {
    /** Command IDs in sections, which separators divide. Sections with nothing on offer are left out. */
    sections: readonly (readonly string[])[];
}
/** The items of a whole menu, from commands. */
export declare function CommandMenuItems({ sections }: ICommandMenuItemsProps): ReactElement;
export {};
