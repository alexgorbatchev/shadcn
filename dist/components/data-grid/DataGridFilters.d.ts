import { type RowData } from "@tanstack/react-table";
import { type ReactElement } from "react";
import type { IDataGridFilterControlProps } from "./DataGrid.js";
/**
 * Edits the filters of every column whose `meta.filter` describes one, hidden columns included. Filters combine with
 * each other and with the global filter; each control suggests only values the other filters leave. The trigger counts
 * the active column filters, and Clear filters removes them all. `label` titles the trigger and popover; `options`
 * supplies options-filter choices that depend on runtime data, and `disabledReasons` disables the filters it names
 * with the reason beside each.
 */
export declare function DataGridFilters<T extends RowData>({ table, label, options, disabledReasons, onOpenChange, }: IDataGridFilterControlProps<T>): ReactElement;
