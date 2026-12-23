import { type RowData } from "@tanstack/react-table";
import type { ReactElement } from "react";
import { type IDataGridControlProps } from "./DataGrid.js";
interface IDataGridColumnOptionsProps<T extends RowData> extends IDataGridControlProps<T> {
    /** Names of enabled columns temporarily hidden by the fitted grid. */
    hiddenLabels?: readonly string[];
    /**
     * Opens the options in a popover beside the trigger (the default) or in a side sheet, whose list scrolls on its own,
     * for tables with more columns than a popover holds.
     */
    presentation?: "popover" | "sheet";
}
/**
 * Shows, hides, and reorders the columns that allow hiding. Columns with `enableHiding: false` keep their positions.
 * Reset restores the table's initial visibility, order, and sizes. `label` titles the trigger and surface.
 */
export declare function DataGridColumnOptions<T extends RowData>({ table, label, hiddenLabels, presentation, }: IDataGridColumnOptionsProps<T>): ReactElement;
export {};
