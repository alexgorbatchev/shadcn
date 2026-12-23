import { type CellData, type Header, type RowData } from "@tanstack/react-table";
import { type ReactElement } from "react";
import type { DataGridFeatures } from "./DataGrid.js";
interface IDataGridColumnResizerProps<T extends RowData> {
    header: Header<DataGridFeatures, T, CellData>;
    label: string;
}
/**
 * A window-splitter handle at a header's trailing edge: drag it, use the arrow keys, Home, or End, or double-click it
 * to restore the default width.
 */
export declare function DataGridColumnResizer<T extends RowData>({ header, label, }: IDataGridColumnResizerProps<T>): ReactElement;
export {};
