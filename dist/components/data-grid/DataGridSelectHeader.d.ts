import { type RowData } from "@tanstack/react-table";
import type { ReactElement } from "react";
import type { IDensityProps } from "../../density/types.js";
import type { IDataGridControlProps } from "./DataGrid.js";
type DataGridSelectHeaderProps<T extends RowData> = IDataGridControlProps<T> & IDensityProps;
/** Selects the selectable filtered rows across every page, preserving selections hidden by filters. */
export declare function DataGridSelectHeader<T extends RowData>({ table, label, density, }: DataGridSelectHeaderProps<T>): ReactElement;
export type { DataGridSelectHeaderProps };
