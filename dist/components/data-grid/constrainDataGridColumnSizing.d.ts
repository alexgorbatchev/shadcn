import { type ColumnSizingState, type RowData, type Table, type Updater } from "@tanstack/react-table";
import type { DataGridFeatures } from "./DataGrid.js";
/**
 * Apply a user resize while preserving fill space. Required columns may displace optional columns; optional
 * columns preserve fitted neighbours and the fill preference. Use in the table's
 * `onColumnSizingChange`, passing the width reported by `VirtualDataGrid.onFitWidthChange`, then store the result in
 * preferred sizes. Then pass those preferences through `fitDataGridColumnSizing` into the table's sizing atom.
 * Container changes never call this helper or rewrite preferred sizes.
 */
export declare function constrainDataGridColumnSizing<T extends RowData>(table: Table<DataGridFeatures, T>, updater: Updater<ColumnSizingState>, width: number, preferred: ColumnSizingState): ColumnSizingState;
