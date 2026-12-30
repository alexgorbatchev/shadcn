import { useRender } from "@base-ui/react/use-render";
import { type ReactElement } from "react";
type ReorderListState = {
    slot: "reorder-list";
    over: boolean;
};
export type ReorderListProps = useRender.ComponentProps<"div", ReorderListState> & {
    /** The list's id in the `lists` of the `Reorder` around it. */
    listId: string;
};
/**
 * The area where a dragged item lands in one list: before the first item whose middle is below the pointer. Put the
 * list's heading and its empty state inside it, so an empty list can be dropped on.
 */
export declare function ReorderList({ listId, className, ref, render, ...props }: ReorderListProps): ReactElement;
export {};
