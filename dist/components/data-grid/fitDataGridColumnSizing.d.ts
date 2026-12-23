import type { ColumnSizingState, RowData, Table } from "@tanstack/react-table";
import type { DataGridFeatures } from "./DataGrid.js";
/**
 * Derive rendered sizes from preferred sizes. Required resizable columns give up space toward their minima only
 * when needed to preserve the fill minimum; widening restores the preferences. Store this result in the table's
 * sizing atom, separately from preferences, so native resize handlers start at the width the user sees.
 */
export declare function fitDataGridColumnSizing<T extends RowData>(table: Table<DataGridFeatures, T>, preferred: ColumnSizingState, width: number): ColumnSizingState;
