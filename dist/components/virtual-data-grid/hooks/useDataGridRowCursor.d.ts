import type { RowData } from "@tanstack/react-table";
import type { DataGridTable } from "../../data-grid/DataGrid.js";
import type { IDataGridRowCursor, IDataGridRowCursorOptions } from "../types.js";
/**
 * A row cursor with Finder-style selection for `VirtualDataGrid` (pass it as `rowCursor`). The grid becomes one tab
 * stop whose cursor row holds focus; a click selects one row and sets the range anchor, Shift+click selects the
 * displayed range from the anchor, Mod+click toggles a row and Mod+Shift+click adds a range. The cursor's methods run
 * the keyboard gestures, which rows also handle themselves unless `keyboard` is off.
 */
export declare function useDataGridRowCursor<T extends RowData, TSelected>(table: DataGridTable<T, TSelected>, options?: IDataGridRowCursorOptions): IDataGridRowCursor;
