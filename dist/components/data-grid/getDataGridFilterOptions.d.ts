import type { RowData } from "@tanstack/react-table";
import type { ILabelValue } from "../../options/types.js";
import type { DataGridColumn, DataGridFilterOptions } from "./DataGrid.js";
/** A column's options-filter choices: those the controls were given for it, else its own. */
declare function getDataGridFilterOptions<T extends RowData>(column: DataGridColumn<T>, options: DataGridFilterOptions | undefined): readonly ILabelValue[];
export { getDataGridFilterOptions };
