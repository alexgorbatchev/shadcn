import { type ReactElement, type RefObject } from "react";
import type { IDensityProps } from "../density/types.js";
import type { IToolbarMovedItemStore, IToolbarOverflow } from "../toolbar/types.js";
interface IToolbarOverflowMenuProps extends IDensityProps {
    label: string;
    overflow: IToolbarOverflow;
    store: IToolbarMovedItemStore;
    menuSlotRef: RefObject<HTMLSpanElement | null>;
    finalFocus?: () => HTMLElement | null;
}
/** The button at a toolbar's end and the menu with the controls that do not fit. */
export declare function ToolbarOverflowMenu({ density, label, overflow, store, menuSlotRef, finalFocus, }: IToolbarOverflowMenuProps): ReactElement;
export {};
