import { type RowData } from "@tanstack/react-table";
import type { ReactElement } from "react";
import type { IDataGridFilterControlProps } from "./DataGrid.js";
/**
 * Lists the active filters of columns whose `meta.filter` describes one, each with a button that removes it, followed by
 * Clear filters. Renders nothing while no such filter is active. `label` names the list; `options` supplies the
 * options-filter choices given to `DataGridFilters`, so the summary names them the same way.
 */
export declare function DataGridFilterSummary<T extends RowData>({ table, label, options, }: IDataGridFilterControlProps<T>): ReactElement;
