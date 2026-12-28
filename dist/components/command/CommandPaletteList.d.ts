import type { ComponentProps, ReactElement, ReactNode } from "react";
import { CommandItem } from "./Command.js";
interface ICommandPaletteListProps<Item> {
    label: string;
    className?: string;
    empty?: ReactNode;
    groups: readonly {
        key: string;
        heading: string | undefined;
        items: readonly Item[];
        footer?: ReactNode;
    }[];
    getRow: (item: Item) => ComponentProps<typeof CommandItem> & {
        value: string;
        icon?: ReactNode;
        shortcut?: ReactNode;
    };
}
/** Renders palette rows while the caller owns search, selection and command dispatch. */
export declare function CommandPaletteList<Item>({ label, className, empty, groups, getRow, }: ICommandPaletteListProps<Item>): ReactElement;
export {};
