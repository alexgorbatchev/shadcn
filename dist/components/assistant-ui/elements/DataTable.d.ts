import type { JSX } from "react";
import type { IDataTableProps } from "../utils/dataTable/types.js";
export type { DataTableValue, DataTableRow, DataTableFormat, IDataTableColumn, IDataTableSort, IDataTableProps, } from "../utils/dataTable/types.js";
export declare function DataTable({ columns, rows, rowKey, caption, defaultSort, sort, onSortChange, locale, emptyMessage, relativeTo, ...props }: IDataTableProps): JSX.Element;
