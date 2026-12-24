import type { ComponentProps, ReactElement } from "react";
import { Button } from "./Button.js";
interface ITableSortButtonOwnProps {
    /** The direction the column is sorted in; undefined while it is not sorted. */
    direction?: "asc" | "desc";
    /** The column's place among several sort keys, counted from 1. */
    priority?: number;
    /** Reduces the sort icon and lets the children supply the unsorted mark. */
    compact?: boolean;
}
type TableSortButtonProps = ITableSortButtonOwnProps & Omit<ComponentProps<typeof Button>, "className" | "size" | "type" | "variant">;
/**
 * A column title that sorts its table. It keeps the header's colour and weight, so it matches the headers that do not
 * sort; its sort icon identifies it as a control, as an icon does for a borderless icon button, instead of the link
 * colour. The icons are decorative: put `aria-sort` on the header cell or describe the state on the button.
 */
export declare function TableSortButton({ direction, priority, compact, children, ...props }: TableSortButtonProps): ReactElement;
export {};
