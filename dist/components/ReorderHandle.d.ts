import { type ComponentProps, type ReactElement } from "react";
export type ReorderHandleProps = Omit<ComponentProps<"span">, "children" | "role" | "tabIndex"> & {
    /** The item's id in the `lists` of the `Reorder` around it. */
    itemId: string;
};
/** The grip that moves one item. It renders nothing outside a `Reorder`, or for an item none of its lists has. */
export declare function ReorderHandle({ itemId, ...props }: ReorderHandleProps): ReactElement | null;
