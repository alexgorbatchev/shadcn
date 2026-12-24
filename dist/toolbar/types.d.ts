import type { ReactNode, RefObject } from "react";
import type { Toolbar as ToolbarPrimitive } from "@base-ui/react/toolbar";
export type ToolbarOverflowPart = "item" | "group" | "separator";
export type ToolbarMovedLinkProps = Omit<ToolbarPrimitive.Link.Props, "className" | "style" | "children" | "ref">;
/** What a control moved into the overflow menu hands to its menu item. */
export interface IToolbarMovedItem {
    children: ReactNode;
    /** The control's name, when its content shows none. */
    label?: string;
    /** Whether a toggle is on; undefined for an action. */
    isPressed?: boolean;
    isDisabled: boolean;
    /** Set for a link, whose menu item navigates by itself. */
    link?: ToolbarMovedLinkProps;
}
export interface IToolbarMovedItemStore {
    getSnapshot: () => ReadonlyMap<string, IToolbarMovedItem>;
    subscribe: (listener: () => void) => () => void;
    publish: (id: string, item: IToolbarMovedItem) => void;
}
export interface IToolbarOverflow {
    /** The moved controls in toolbar order. A menu separator goes wherever the section changes. */
    moved: readonly {
        id: string;
        section: number;
    }[];
    /** The moved controls, and the groups and separators left without content. */
    hiddenIds: ReadonlySet<string>;
    /** The variant of the first moved control, which the menu button continues. */
    variant: "outline" | "ghost";
}
export interface IToolbarOverflowContext {
    hiddenIds: ReadonlySet<string>;
    store: IToolbarMovedItemStore;
    /** A child of the toolbar that is always mounted. */
    menuSlotRef: RefObject<HTMLSpanElement | null>;
}
