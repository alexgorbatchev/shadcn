import { type RowData } from "@tanstack/react-table";
import type { ReactElement } from "react";
import type { IDensityProps } from "../../density/types.js";
import type { DataGridRow, IDataGridControlProps } from "./DataGrid.js";
interface DataGridSelectCellProps<T extends RowData> extends IDensityProps, IDataGridControlProps<T> {
    row: DataGridRow<T>;
    /** Names this row's selection control, such as "Select project Atlas". */
    label: string;
    /**
     * Whether the checkbox takes a tab stop. Turn it off when the row itself is the keyboard target and selects with
     * its own keys, so each row costs one tab stop.
     */
    focusable?: boolean;
}
/** Uses the row's native selection rules, including disabled and partially selected parent rows. */
export declare function DataGridSelectCell<T extends RowData>({ row, table, label, density, focusable, }: DataGridSelectCellProps<T>): ReactElement;
export type { DataGridSelectCellProps };
