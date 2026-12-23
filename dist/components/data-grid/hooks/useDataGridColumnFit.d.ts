import type { RowData, Table } from "@tanstack/react-table";
import { type RefObject } from "react";
import type { DataGridFeatures } from "../DataGrid.js";
import type { IDataGridColumnFit } from "../DataGridColumnFitContext.js";
/** Measures the rendered table and derives temporary visibility without changing the table's saved choices. */
export declare function useDataGridColumnFit<T extends RowData>(table: Table<DataGridFeatures, T>, scope: RefObject<HTMLElement | null>, isEnabled: boolean, onWidthChange?: (width: number) => void): IDataGridColumnFit | undefined;
