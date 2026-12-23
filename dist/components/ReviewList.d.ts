import { type ReactElement, type ReactNode } from "react";
export interface IReviewListRow {
    id: string;
    /** Whether the plan includes this row's change. */
    isIncluded: boolean;
    /** The checkbox's accessible name, such as "Include Undertow Signal by Fenwick Rao". */
    checkboxLabel: string;
    /** The row's description, its first cell after the checkbox. */
    content: ReactNode;
    /** Further cells with their own controls, which ← and → reach; give those controls `tabIndex={-1}`. */
    cells?: readonly ReactNode[];
    /** The row's depth in a tree review, from 1; any row with a level makes the list a tree grid. */
    level?: number;
    /** Whether a row with children shows them; leave unset on rows without children. Enter toggles it. */
    isExpanded?: boolean;
    /** Some but not all of the row's children are included; the checkbox shows the mixed state. */
    isIndeterminate?: boolean;
}
interface IReviewListProps {
    label: string;
    rows: readonly IReviewListRow[];
    /** Holds inclusion changes and describes why, while keeping the list navigable. */
    disabledReason?: string;
    /** Sets the inclusion of these rows; a range or Mod+A changes several at once. */
    onIncludedChange: (ids: readonly string[], isIncluded: boolean) => void;
    /** Shows or hides a row's children: Enter on the row or its disclosure. The consumer drops hidden rows. */
    onExpandedChange?: (id: string, isExpanded: boolean) => void;
}
/**
 * A plan's review rows, where a tick means "include this change". It is one tab stop with a cursor: ↑/↓, Home and End
 * move between rows and ← and → between a row's cells. A click only moves the cursor, so a stray click never changes
 * what the plan includes; the checkbox, Mod+click, X and Shift+Space toggle a row, Shift+click sets the range from the
 * anchor row to the anchor's state, and Mod+A includes every row. Shift+↑ and Shift+↓ move the cursor and set the range
 * from the anchor to it the same way. Space is left to the page, such as a player. Rows with a `level` form a tree:
 * Enter or the disclosure shows or hides a row's children, and a row whose children are partly included shows a mixed
 * checkbox.
 */
export declare function ReviewList({ label, rows, disabledReason, onIncludedChange, onExpandedChange, }: IReviewListProps): ReactElement;
export {};
