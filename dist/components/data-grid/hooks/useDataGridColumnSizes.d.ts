import type { RowData, Table } from "@tanstack/react-table";
import { type RefObject } from "react";
import type { DataGridFeatures } from "../DataGrid.js";
/**
 * Writes every column's size to its CSS variable on `scope` whenever column sizing, visibility or order changes, so
 * resizing updates widths without rendering the grid again.
 */
export declare function useDataGridColumnSizes<T extends RowData>(table: Table<DataGridFeatures, T>, scope: RefObject<HTMLElement | null>): void;
