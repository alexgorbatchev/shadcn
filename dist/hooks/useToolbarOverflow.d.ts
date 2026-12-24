import { type RefObject } from "react";
import type { IToolbarOverflow } from "../toolbar/types.js";
/**
 * Keeps track of the controls that do not fit the toolbar's width, again whenever the toolbar or the content of a
 * control changes. Attach `menuSlotRef` to the toolbar's last child, which holds the menu button.
 */
export declare function useToolbarOverflow(isEnabled: boolean): {
    menuSlotRef: RefObject<HTMLSpanElement | null>;
    overflow: IToolbarOverflow;
};
