import type { RowData } from "@tanstack/react-table";
import { type FocusEvent, type KeyboardEvent, type MouseEvent, type ReactElement, type ReactNode } from "react";
import { type DataGridRow, type DataGridTable } from "../data-grid/DataGrid.js";
import { type IVirtualTableRowProps } from "../virtual-table/VirtualTable.js";
import type { IDataGridRowCursor } from "./types.js";
/** A row's props: spread them onto the row element. With a row cursor they also make the row its keyboard target. */
export interface IVirtualDataGridRowProps extends IVirtualTableRowProps {
    tabIndex?: number;
    "aria-selected"?: boolean;
    "data-cursor"?: "";
    "data-row-id"?: string;
    onFocus?: (event: FocusEvent<HTMLTableRowElement>) => void;
    onClick?: (event: MouseEvent<HTMLTableRowElement>) => void;
    onKeyDown?: (event: KeyboardEvent<HTMLTableRowElement>) => void;
}
interface IVirtualDataGridProps<T extends RowData, TSelected> {
    table: DataGridTable<T, TSelected>;
    label: string;
    maxHeight?: number | string;
    /** Fill a bounded parent instead of using maxHeight. */
    height?: "auto" | "fill";
    estimateRowHeight?: number;
    overscan?: number;
    /** Whether a scroll offset change synchronously refreshes the visible row range. Defaults to true. */
    useFlushSync?: boolean;
    /**
     * Reserve one fill column's native current size and hide optional columns that do not fit, in their chosen order.
     * The fill column may shrink toward `minSize` when only required columns remain. Replaces
     * `meta.visibleFrom` breakpoints; saved visibility and widths are unchanged. Use exactly one fill column, and
     * ensure required columns' minima plus its minimum fit the smallest supported container. Only leaf headers resize.
     * Pair with `fitDataGridColumnSizing` and `constrainDataGridColumnSizing` to preserve preferred widths separately
     * from rendered widths and constrain native pointer resizing.
     */
    fitColumns?: boolean;
    /** Reports usable width; derive the sizing atom with `fitDataGridColumnSizing`, keeping preferences unchanged. */
    onFitWidthChange?: (width: number) => void;
    /** Receives the IDs of columns temporarily hidden by fitting, in place of the inline notice. */
    onHiddenColumnsChange?: (ids: readonly string[]) => void;
    /** Row IDs that stay rendered while scrolled out of view, such as rows with an open editor. */
    retainedRowIds?: readonly string[];
    /**
     * A row cursor from `useDataGridRowCursor`: the grid becomes one tab stop whose cursor row holds focus, rows set
     * `aria-selected`, and clicks select with Finder's Shift and Mod gestures. Controls inside rows should leave the tab
     * order, since each row is its own keyboard target.
     */
    rowCursor?: IDataGridRowCursor;
    /**
     * Renders one row. Spread `props` onto the row element and render `DataGridCells` inside it; the default renders a
     * plain `TableRow` marked selected while the row is selected.
     */
    renderRow?: (row: DataGridRow<T>, props: IVirtualDataGridRowProps) => ReactNode;
}
/**
 * A virtualized, fixed-layout data grid over every filtered and sorted row, without pagination. Columns marked
 * `fill` take the remaining width; the others keep their sizes and can be resized by dragging or from the keyboard.
 * Column widths change through CSS variables, so a `useTable` selector can leave out sizing state and resizing never
 * renders rows again.
 */
export declare function VirtualDataGrid<T extends RowData, TSelected>({ table, label, maxHeight, height, estimateRowHeight, overscan, useFlushSync, fitColumns, onFitWidthChange, onHiddenColumnsChange, retainedRowIds, rowCursor, renderRow, }: IVirtualDataGridProps<T, TSelected>): ReactElement;
export {};
