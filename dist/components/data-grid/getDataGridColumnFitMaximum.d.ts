import type { RowData, Table } from "@tanstack/react-table";
import type { DataGridFeatures } from "./DataGrid.js";
/** Required columns reclaim optional space; optional columns keep fitted neighbours and the fill preference. */
export declare function getDataGridColumnFitMaximum<T extends RowData>(table: Table<DataGridFeatures, T>, columnId: string, width: number): number;
