import type { IAnalyticsProps } from "../../analytics/types.js";
import type { TreeInstance, ItemInstance } from "@headless-tree/core";
import type { ReactElement, ReactNode } from "react";
import type { IDensityProps } from "../../density/types.js";
type TreeProps<T> = IAnalyticsProps & IDensityProps & {
    tree: TreeInstance<T>;
    label: string;
    variant?: "default" | "sidebar";
    /** Take remaining vertical space inside a flex parent while keeping rows packed from the top. */
    grow?: boolean;
    renderIcon?: (item: ItemInstance<T>) => ReactNode;
    renderLabel?: (item: ItemInstance<T>) => ReactNode;
    renderItem?: (item: ItemInstance<T>) => ReactNode;
    /** Whether a pointer drag draws the insertion line; turn it off where rows draw their own drop feedback. */
    showDropIndicator?: boolean;
    /**
     * Mounts only the rows of the caller's scroll window, such as a virtualizer's, while navigation, selection and
     * drag and drop still cover every item. Rows sit absolutely at `start` inside a container `height` tall, and
     * `measure` receives each mounted row with its `data-index`. Give the tree's `scrollToItem` the window's own
     * scroll, so arrow keys reach rows outside the window.
     */
    rowWindow?: ITreeRowWindow;
};
interface ITreeRowWindow {
    height: number;
    rows: readonly {
        index: number;
        start: number;
    }[];
    measure: (element: HTMLDivElement | null) => void;
}
/**
 * Headless Tree owns navigation, selection, expansion, and optional pointer/keyboard drag and drop. The tree is one Tab
 * stop: arrows move between items, and row controls stay out of the Tab order.
 */
declare function Tree<T>({ analytics, tree, label, variant, grow, renderIcon, renderLabel, renderItem, showDropIndicator, rowWindow, density, }: TreeProps<T>): ReactElement;
export { Tree };
export type { ITreeRowWindow, TreeProps };
