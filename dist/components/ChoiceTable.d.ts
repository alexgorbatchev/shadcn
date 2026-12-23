import { type ReactElement, type ReactNode, type Ref } from "react";
export interface IChoiceTableColumn {
    id: string;
    header: ReactNode;
    /** The column's CSS grid track size, such as `6rem` or `minmax(0, 2fr)`. Defaults to `minmax(0, 1fr)`. */
    width?: string;
    /** Aligns the column's header and cells to the end, for numbers and trailing links. */
    isEnd?: boolean;
}
export interface IChoiceTableRow {
    id: string;
    /** The row's accessible name, such as "SoundCloud · Undertow Signal (Original Mix) · 6:28". */
    label: string;
    /** One cell per column. Give controls inside them `tabIndex={-1}`: the table is one tab stop. */
    cells: readonly ReactNode[];
    /**
     * Full-width content under the row's cells, such as its progress or outcome. Its controls keep their own tab stops,
     * and clicks inside it never change the choice.
     */
    detail?: ReactNode;
}
interface IChoiceTableProps {
    label: string;
    columns: readonly IChoiceTableColumn[];
    rows: readonly IChoiceTableRow[];
    /** The chosen row's ID; no row is chosen while it is undefined or names no row. */
    value: string | undefined;
    /** Chooses a row: ↑/↓, Home, End and a click. */
    onValueChange: (id: string) => void;
    /** Enter on the table confirms the chosen row; focus stays in the table. */
    onConfirm?: (id: string) => void;
    /** The table's focusable element, so a page can move focus to it, such as when results arrive. */
    ref?: Ref<HTMLDivElement>;
}
/**
 * A single-choice table, where the highlight is the choice. It is one tab stop: ↑/↓, Home and End choose a row and
 * Enter confirms it, keeping focus in the table; a click chooses a row. Space, ← and → are left to the page, such as a
 * player, and modified keys keep their meaning, such as Mod+Enter for the page's primary action.
 */
export declare function ChoiceTable({ label, columns, rows, value, onValueChange, onConfirm, ref, }: IChoiceTableProps): ReactElement;
export {};
