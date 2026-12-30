import { type ReactNode } from "react";
import type { ReactElement } from "react";
import type { IAnalyticsProps } from "../analytics/types.js";
import type { IReorderListEntry, IReorderMove } from "../drag-drop/types.js";
export type ReorderProps = IAnalyticsProps & {
    /** The lists in the order they appear, each with its items in order. An item in no list has no handle. */
    lists: readonly IReorderListEntry[];
    /**
     * Called once per finished move. Show the new order at once, by passing the reordered `lists`, and go back to the old
     * ones if saving fails. A drop where the item already was is no move.
     */
    onMove: (move: IReorderMove) => void;
    /** Keeps the handles in place but refuses new moves, such as while the last one is being saved. */
    disabled?: boolean;
    children: ReactNode;
};
/**
 * Lets people put the items of one or more vertical lists in order, and move them between lists, by dragging a handle
 * with a mouse or a finger, or by keys on it: Space picks the item up, the up and down arrows choose its place, running
 * on into the next list, Space drops it and Escape puts it back. Every step is announced.
 */
export declare function Reorder({ analytics, lists, onMove, disabled, children }: ReorderProps): ReactElement;
