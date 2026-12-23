import type { RowData } from "@tanstack/react-table";
import { type DataGridColumn } from "./DataGrid.js";
/** Names a column's filter: its own label, else the column's. */
declare function getDataGridFilterLabel<T extends RowData>(column: DataGridColumn<T>): string;
export { getDataGridFilterLabel };
