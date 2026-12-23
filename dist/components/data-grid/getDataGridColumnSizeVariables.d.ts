import type { RowData, Table, TableFeatures } from "@tanstack/react-table";
/**
 * Maps each leaf column ID to the CSS variable holding its width. Variables follow definition order, so reordering or
 * hiding columns never moves a width to another column.
 */
export declare function getDataGridColumnSizeVariables<TFeatures extends TableFeatures, T extends RowData>(table: Table<TFeatures, T>): Map<string, string>;
