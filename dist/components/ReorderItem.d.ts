import { useRender } from "@base-ui/react/use-render";
import { type ReactElement } from "react";
type ReorderItemState = {
    slot: "reorder-item";
    moving: boolean;
};
export type ReorderItemProps = useRender.ComponentProps<"div", ReorderItemState> & {
    /** The item's id in the `lists` of the `Reorder` around it. */
    itemId: string;
};
/** One item of a `ReorderList`. Outside a `Reorder`, or with an id none of its lists has, it is a plain element. */
export declare function ReorderItem({ itemId, className, ref, render, ...props }: ReorderItemProps): ReactElement;
export {};
