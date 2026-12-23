import type { RowData, Table } from "@tanstack/react-table";
import type { DataGridFeatures } from "./DataGrid.js";
/** Columns that do not fit after reserving each fill column's preferred size and every required fixed column. */
export declare function getDataGridColumnFit<T extends RowData>(table: Table<DataGridFeatures, T>, width: number): string[];
