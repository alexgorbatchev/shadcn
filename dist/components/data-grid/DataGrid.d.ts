import { type CellData, type Column, type ReactTable, type Row, type RowData, type Table as CoreTable, type TableState } from "@tanstack/react-table";
import { type ReactElement, type ReactNode } from "react";
import type { IDensityProps } from "../../density/types.js";
import type { ILabelValue } from "../../options/types.js";
import { type TableTextAlign, type TableVisibility } from "../Table.js";
/**
 * A numeric range. The filter value is `[min, max]`, with `null` for an open end; pair it with
 * `filterFn: "inNumberRange"`. The inputs suggest the range of the rows other filters leave.
 */
interface IDataGridRangePreset {
    label: string;
    bounds: readonly [number | null, number | null];
}
interface IDataGridRangeFilter {
    variant: "range";
    /** Names the filter; defaults to the column label. */
    label?: string;
    step?: number;
    /** Named shortcuts beside the bounds, such as rating presets; each sets both bounds and reads pressed while they match. */
    presets?: readonly IDataGridRangePreset[];
    /** Formats the bounds in the inputs and the active-filter summary, such as `{ useGrouping: false }` for years. */
    format?: Intl.NumberFormatOptions;
}
/**
 * A choice among known values. The filter value is the chosen option values; pair it with `filterFn: "arrHas"` for a
 * single value per row, `"arrIncludesSome"` for an array of values, or a column `filterFn` that reads them. Each option
 * shows how many rows the other filters leave with that value, so the column's unique values must be option values;
 * a column whose rows hold several values, or values in another form, supplies them through `getUniqueValues`.
 */
interface IDataGridOptionsFilter {
    variant: "options";
    /** Names the filter; defaults to the column label. */
    label?: string;
    /** Choices known where the column is defined; the filter controls' `options` prop supplies choices known later. */
    options?: readonly ILabelValue[];
    /** Allows choosing several options; a single choice still writes a one-value array. Defaults to true. */
    multiple?: boolean;
}
/** How `DataGridFilters` edits a column's filter and `DataGridFilterSummary` describes it. */
type DataGridColumnFilter = IDataGridRangeFilter | IDataGridOptionsFilter;
/** Presentation settings a column definition carries in its `meta`. */
interface IDataGridColumnMeta {
    /**
     * Name in the column picker and resize handle; defaults to a string header, then the column ID as words, such as
     * "Release year" for `releaseYear`. Set it when a rendered header reads differently.
     */
    label?: string;
    textAlign?: TableTextAlign;
    truncate?: boolean;
    /** Hides the column below this viewport or container width, together with its header and cells. */
    visibleFrom?: TableVisibility;
    /** Takes the width the sized columns leave, so it has no fixed size of its own. */
    fill?: boolean;
    /**
     * Other columns this header sorts with its own controls, such as a hidden column behind a second sort button. The
     * header's `aria-sort` reports whichever of them, or the column itself, is sorted.
     */
    sortColumnIds?: readonly string[];
    /** Offers the column in `DataGridFilters`, whether or not it is visible. */
    filter?: DataGridColumnFilter;
}
declare const dataGridFeatures: {
    columnFacetingFeature: import("@tanstack/react-table").TableFeature;
    columnFilteringFeature: import("@tanstack/react-table").TableFeature;
    columnOrderingFeature: import("@tanstack/react-table").TableFeature;
    columnSizingFeature: import("@tanstack/react-table").TableFeature;
    columnResizingFeature: import("@tanstack/react-table").TableFeature;
    columnVisibilityFeature: import("@tanstack/react-table").TableFeature;
    globalFilteringFeature: import("@tanstack/react-table").TableFeature;
    rowPaginationFeature: import("@tanstack/react-table").TableFeature;
    rowSelectionFeature: import("@tanstack/react-table").TableFeature;
    rowSortingFeature: import("@tanstack/react-table").TableFeature;
    facetedRowModel: (table: CoreTable<any, any>, columnId: string) => () => import("@tanstack/react-table").RowModel<any, any>;
    facetedMinMaxValues: (table: CoreTable<import("@tanstack/react-table").TableFeatures, any>, columnId: string) => () => undefined | [number, number];
    facetedUniqueValues: (table: CoreTable<import("@tanstack/react-table").TableFeatures, any>, columnId: string) => () => Map<any, number>;
    filteredRowModel: (table: CoreTable<any, any>) => () => import("@tanstack/react-table").RowModel<any, any>;
    sortedRowModel: (table: CoreTable<any, any>) => () => import("@tanstack/react-table").RowModel<any, any>;
    paginatedRowModel: (table: CoreTable<any, any>) => () => import("@tanstack/react-table").RowModel<any, any>;
    filterFns: {
        arrHas: import("@tanstack/react-table").CreatedFilterFn<any, any>;
        arrIncludesSome: import("@tanstack/react-table").CreatedFilterFn<any, any>;
        includesString: import("@tanstack/react-table").CreatedFilterFn<any, any>;
        inNumberRange: import("@tanstack/react-table").CreatedFilterFn<any, any>;
    };
    sortFns: {
        alphanumeric: import("@tanstack/react-table").CreatedSortFn<any, any>;
        basic: import("@tanstack/react-table").CreatedSortFn<any, any>;
    };
    columnMeta: IDataGridColumnMeta;
};
type DataGridFeatures = typeof dataGridFeatures;
/** A table built with `dataGridFeatures`; `TSelected` is the state its `useTable` selector returns. */
type DataGridTable<T extends RowData, TSelected = TableState<DataGridFeatures>> = ReactTable<DataGridFeatures, T, TSelected>;
/** Props of a control that works on a whole grid, such as its column options or filters. */
interface IDataGridControlProps<T extends RowData> {
    table: CoreTable<DataGridFeatures, T>;
    /** Names the control; each control documents its default. */
    label?: string;
}
/** Options-filter choices by column ID, for choices that depend on data the column definitions cannot hold. */
type DataGridFilterOptions = Readonly<Record<string, readonly ILabelValue[]>>;
/** Props of a control that edits or describes column filters. */
interface IDataGridFilterControlProps<T extends RowData> extends IDataGridControlProps<T> {
    /** Replaces the choices of the options filters it names; other filters keep their column's `meta.filter.options`. */
    options?: DataGridFilterOptions;
    /** Disables the filters of the columns it names, showing each reason beside its controls. */
    disabledReasons?: Readonly<Partial<Record<string, string>>>;
    /** Reports the popover opening and closing, so callers can compute costly choices only while it is open. */
    onOpenChange?: (open: boolean) => void;
}
type DataGridRow<T extends RowData> = Row<DataGridFeatures, T>;
type DataGridColumn<T extends RowData> = Column<DataGridFeatures, T, CellData>;
declare function getDataGridColumnLabel<T extends RowData>(column: DataGridColumn<T>): string;
interface IDataGridHeaderRowsProps<T extends RowData> {
    table: CoreTable<DataGridFeatures, T>;
    /** Adds a resize handle to each resizable column; only fixed-layout grids honor column sizes. */
    isResizable?: boolean;
}
/** Header rows with sort state, column layout, and optional resize handles. */
declare function DataGridHeaderRows<T extends RowData>({ table, isResizable, }: IDataGridHeaderRowsProps<T>): ReactElement;
interface IDataGridCellsProps<T extends RowData> {
    row: DataGridRow<T>;
}
/** A row's visible cells, laid out by their column `meta`; render them inside a custom `TableRow`. */
declare function DataGridCells<T extends RowData>({ row }: IDataGridCellsProps<T>): ReactElement;
interface IDataGridColumnsProps<T extends RowData> {
    table: CoreTable<DataGridFeatures, T>;
}
/** Column widths for a fixed-layout grid; sizes resolve through the variables `useDataGridColumnSizes` writes. */
declare function DataGridColumns<T extends RowData>({ table }: IDataGridColumnsProps<T>): ReactElement;
type DataGridProps<T extends RowData> = IDensityProps & {
    table: DataGridTable<T>;
    label: string;
    toolbar?: ReactNode;
    empty?: ReactNode;
    loading?: boolean;
    pagination?: boolean;
};
declare function DataGrid<T extends RowData>({ table, label, toolbar, empty, loading, pagination, density, }: DataGridProps<T>): ReactElement;
declare function DataGridColumnHeader<T extends RowData, V extends CellData>({ column, children, compact, }: {
    column: Column<DataGridFeatures, T, V>;
    children: ReactNode;
    /** Reduces the sort indicator and lets the children supply the unsorted mark. */
    compact?: boolean;
}): ReactElement;
declare function DataGridFilter<T extends RowData>({ table, columnId, label, }: {
    table: DataGridTable<T>;
    columnId: string;
    label: string;
}): ReactElement;
declare function DataGridPagination<T extends RowData>({ table }: {
    table: DataGridTable<T>;
}): ReactElement;
export { DataGrid, DataGridCells, DataGridColumnHeader, DataGridColumns, DataGridFilter, DataGridHeaderRows, DataGridPagination, dataGridFeatures, getDataGridColumnLabel, };
export type { DataGridColumn, DataGridColumnFilter, DataGridFeatures, DataGridProps, DataGridRow, DataGridTable, IDataGridColumnMeta, IDataGridControlProps, DataGridFilterOptions, IDataGridFilterControlProps, IDataGridOptionsFilter, IDataGridRangeFilter, IDataGridRangePreset, };
