import {
  FlexRender,
  columnFacetingFeature,
  columnFilteringFeature,
  columnOrderingFeature,
  columnResizingFeature,
  columnSizingFeature,
  columnVisibilityFeature,
  createFacetedMinMaxValues,
  createFacetedRowModel,
  createFacetedUniqueValues,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFn_arrHas,
  filterFn_arrIncludesSome,
  filterFn_inNumberRange,
  filterFn_includesString,
  globalFilteringFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_basic,
  tableFeatures,
  type CellData,
  type Column,
  type Header,
  type ReactTable,
  type Row,
  type RowData,
  type Table as CoreTable,
  type SortDirection,
  type TableState,
} from "@tanstack/react-table";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import { useContext, useId, type AriaAttributes, type ReactElement, type ReactNode } from "react";
import { DataGridColumnFitContext } from "./DataGridColumnFitContext.js";
import type { IDensityProps } from "../../density/types.js";
import type { ILabelValue } from "../../options/types.js";
import { Button } from "../Button.js";
import { formatDataLabel } from "../DataViewer.js";
import { TableSortButton } from "../TableSortButton.js";
import {
  Table,
  TableHeader,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableColumn,
  TableColumnGroup,
  type TableTextAlign,
  type TableVisibility,
} from "../Table.js";
import { OptionSelect } from "../OptionSelect.js";
import { Input } from "../Input.js";
import { DataGridColumnResizer } from "./DataGridColumnResizer.js";
import { getDataGridColumnSizeVariables } from "./getDataGridColumnSizeVariables.js";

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
// TanStack reads the feature set's `columnMeta` slot only for its type.
const columnMeta: IDataGridColumnMeta = {};
const dataGridFeatures = tableFeatures({
  columnFacetingFeature,
  columnFilteringFeature,
  columnOrderingFeature,
  columnSizingFeature,
  columnResizingFeature,
  columnVisibilityFeature,
  globalFilteringFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  facetedRowModel: createFacetedRowModel(),
  facetedMinMaxValues: createFacetedMinMaxValues(),
  facetedUniqueValues: createFacetedUniqueValues(),
  filteredRowModel: createFilteredRowModel(),
  sortedRowModel: createSortedRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  filterFns: {
    arrHas: filterFn_arrHas,
    arrIncludesSome: filterFn_arrIncludesSome,
    includesString: filterFn_includesString,
    inNumberRange: filterFn_inNumberRange,
  },
  sortFns: { alphanumeric: sortFn_alphanumeric, basic: sortFn_basic },
  columnMeta,
});
type DataGridFeatures = typeof dataGridFeatures;
/** A table built with `dataGridFeatures`; `TSelected` is the state its `useTable` selector returns. */
type DataGridTable<T extends RowData, TSelected = TableState<DataGridFeatures>> = ReactTable<
  DataGridFeatures,
  T,
  TSelected
>;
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

function getDataGridColumnLabel<T extends RowData>(column: DataGridColumn<T>): string {
  const header = column.columnDef.header;
  if (column.columnDef.meta?.label) return column.columnDef.meta.label;
  if (typeof header === "string") return header;
  // A field name reads as words, such as "releaseYear" as "Release year"; an ID written as a title stays as it is.
  return /^[a-z]/.test(column.id) ? formatDataLabel(column.id) : column.id;
}

function sortDirection(direction: SortDirection | false | undefined) {
  return direction === "asc" ? "ascending" : direction === "desc" ? "descending" : "none";
}

function getSortAccessibility<T extends RowData>(column: DataGridColumn<T>): AriaAttributes {
  const extraSortIds = column.columnDef.meta?.sortColumnIds ?? [];
  const sortable = [column.id, ...extraSortIds]
    .map((id) => column.table.getColumn(id))
    .filter((candidate) => candidate?.getCanSort());
  if (sortable.length === 0) return {};
  const primary = sortable.find((candidate) => candidate?.getSortIndex() === 0);
  const direction = sortDirection(primary?.getIsSorted());
  return {
    "aria-sort": direction,
    "aria-description":
      extraSortIds.length > 0 && primary ? `Sorted by ${getDataGridColumnLabel(primary)}, ${direction}` : undefined,
  };
}

interface IDataGridHeaderCellProps<T extends RowData> {
  header: Header<DataGridFeatures, T, CellData>;
  isResizable: boolean;
  colSpan: number;
}

function DataGridHeaderCell<T extends RowData>({
  header,
  isResizable,
  colSpan,
}: IDataGridHeaderCellProps<T>): ReactElement {
  const contentId = useId();
  const fit = useContext(DataGridColumnFitContext);
  const meta = header.column.columnDef.meta;
  const hasResizer =
    isResizable && !meta?.fill && header.column.getCanResize() && (!fit || header.subHeaders.length === 0);
  return (
    <TableHead
      scope="col"
      colSpan={colSpan}
      {...getSortAccessibility(header.column)}
      // The resize handle's own label would otherwise become part of the column's name.
      aria-labelledby={hasResizer ? contentId : undefined}
      textAlign={meta?.textAlign}
      truncate={meta?.truncate}
      visibleFrom={fit ? undefined : meta?.visibleFrom}
      className={hasResizer ? "relative" : undefined}
    >
      {hasResizer ? (
        <>
          <span id={contentId}>{header.isPlaceholder ? null : <FlexRender header={header} />}</span>
          <DataGridColumnResizer header={header} label={getDataGridColumnLabel(header.column)} />
        </>
      ) : header.isPlaceholder ? null : (
        <FlexRender header={header} />
      )}
    </TableHead>
  );
}

interface IDataGridHeaderRowsProps<T extends RowData> {
  table: CoreTable<DataGridFeatures, T>;
  /** Adds a resize handle to each resizable column; only fixed-layout grids honor column sizes. */
  isResizable?: boolean;
}

/** Header rows with sort state, column layout, and optional resize handles. */
function DataGridHeaderRows<T extends RowData>({
  table,
  isResizable = false,
}: IDataGridHeaderRowsProps<T>): ReactElement {
  const fit = useContext(DataGridColumnFitContext);
  return (
    <>
      {table.getHeaderGroups().map((group) => (
        <TableRow key={group.id}>
          {group.headers.map((header) => {
            const colSpan = fit
              ? header
                  .getLeafHeaders()
                  .filter((leaf) => leaf.subHeaders.length === 0 && !fit.hiddenColumnIds.includes(leaf.column.id))
                  .length
              : header.colSpan;
            return colSpan > 0 ? (
              <DataGridHeaderCell key={header.id} header={header} isResizable={isResizable} colSpan={colSpan} />
            ) : null;
          })}
        </TableRow>
      ))}
    </>
  );
}

interface IDataGridCellsProps<T extends RowData> {
  row: DataGridRow<T>;
}

/** A row's visible cells, laid out by their column `meta`; render them inside a custom `TableRow`. */
function DataGridCells<T extends RowData>({ row }: IDataGridCellsProps<T>): ReactElement {
  const fit = useContext(DataGridColumnFitContext);
  return (
    <>
      {row
        .getVisibleCells()
        .filter((cell) => !fit?.hiddenColumnIds.includes(cell.column.id))
        .map((cell) => {
          const meta = cell.column.columnDef.meta;
          return (
            <TableCell
              key={cell.id}
              textAlign={meta?.textAlign}
              truncate={meta?.truncate}
              visibleFrom={fit ? undefined : meta?.visibleFrom}
            >
              <FlexRender cell={cell} />
            </TableCell>
          );
        })}
    </>
  );
}

interface IDataGridColumnsProps<T extends RowData> {
  table: CoreTable<DataGridFeatures, T>;
}

/** Column widths for a fixed-layout grid; sizes resolve through the variables `useDataGridColumnSizes` writes. */
function DataGridColumns<T extends RowData>({ table }: IDataGridColumnsProps<T>): ReactElement {
  const fit = useContext(DataGridColumnFitContext);
  const variables = getDataGridColumnSizeVariables(table);
  return (
    <TableColumnGroup>
      {table
        .getVisibleLeafColumns()
        .filter((column) => !fit?.hiddenColumnIds.includes(column.id))
        .map((column) => {
          const meta = column.columnDef.meta;
          const variable = variables.get(column.id);
          return (
            <TableColumn
              key={column.id}
              visibleFrom={fit ? undefined : meta?.visibleFrom}
              width={meta?.fill ? undefined : `var(${variable}, ${column.getSize()}px)`}
            />
          );
        })}
    </TableColumnGroup>
  );
}

type DataGridProps<T extends RowData> = IDensityProps & {
  table: DataGridTable<T>;
  label: string;
  toolbar?: ReactNode;
  empty?: ReactNode;
  loading?: boolean;
  pagination?: boolean;
};
function DataGrid<T extends RowData>({
  table,
  label,
  toolbar,
  empty = "No results.",
  loading = false,
  pagination = true,
  density,
}: DataGridProps<T>): ReactElement {
  const rows = table.getRowModel().rows;
  return (
    <div data-density={density} data-scroll="none" className="grid min-w-0 gap-3" aria-busy={loading}>
      {toolbar}
      <div className="min-w-0 rounded-sm border border-border">
        <Table aria-label={label}>
          <TableHeader>
            <DataGridHeaderRows table={table} />
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={table.getVisibleLeafColumns().length}>
                  <p role="status">Loading {label}…</p>
                </TableCell>
              </TableRow>
            ) : rows.length ? (
              rows.map((row) => (
                <TableRow key={row.id} data-state={row.getIsSelected() ? "selected" : undefined}>
                  <DataGridCells row={row} />
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={table.getVisibleLeafColumns().length}>
                  <p role="status">{empty}</p>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      {pagination && <DataGridPagination table={table} />}
    </div>
  );
}
function DataGridColumnHeader<T extends RowData, V extends CellData>({
  column,
  children,
  compact = false,
}: {
  column: Column<DataGridFeatures, T, V>;
  children: ReactNode;
  /** Reduces the sort indicator and lets the children supply the unsorted mark. */
  compact?: boolean;
}): ReactElement {
  const sorted = column.getIsSorted();
  const sortCount = column.table.atoms.sorting.get().length;
  const priority = sorted && sortCount > 1 ? column.getSortIndex() + 1 : undefined;
  const description = sorted
    ? `Sorted ${sortDirection(sorted)}${priority ? `, priority ${priority} of ${sortCount}` : ""}`
    : "Not sorted";
  return column.getCanSort() ? (
    <TableSortButton
      direction={sorted || undefined}
      priority={priority}
      compact={compact}
      onClick={column.getToggleSortingHandler()}
      aria-description={description}
      title={column.getCanMultiSort() ? "Shift-click to add or change a sort key" : undefined}
    >
      {children}
    </TableSortButton>
  ) : (
    <span>{children}</span>
  );
}
function DataGridFilter<T extends RowData>({
  table,
  columnId,
  label,
}: {
  table: DataGridTable<T>;
  columnId: string;
  label: string;
}): ReactElement {
  const column = table.getColumn(columnId);
  if (!column) throw new Error(`Unknown filter column: ${columnId}`);
  const value = column.getFilterValue();
  return (
    <Input
      aria-label={label}
      placeholder={label}
      value={typeof value === "string" ? value : ""}
      onChange={(event) => column.setFilterValue(event.target.value)}
    />
  );
}
function DataGridPagination<T extends RowData>({ table }: { table: DataGridTable<T> }): ReactElement {
  const selected = table.getSelectedRowModel().rows.length;
  const outsideFilter = selected - table.getFilteredSelectedRowModel().rows.length;
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
      <span role="status" className="flex flex-wrap items-baseline gap-x-3">
        <span>
          {selected} selected
          {outsideFilter > 0 &&
            (outsideFilter === selected ? " outside this filter" : ` (${outsideFilter} outside this filter)`)}
        </span>{" "}
        <span className="whitespace-nowrap">
          Page {table.state.pagination.pageIndex + 1} of {Math.max(1, table.getPageCount())}
        </span>
      </span>
      <div className="flex min-w-0 flex-wrap items-center gap-2">
        <OptionSelect
          aria-label="Rows per page"
          size="sm"
          value={String(table.state.pagination.pageSize)}
          onValueChange={(next) => table.setPageSize(Number(next))}
          options={[...new Set([10, 20, 50, 100, table.state.pagination.pageSize])].map((size) => ({
            value: String(size),
            label: `${size} rows`,
          }))}
        />
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={!table.getCanPreviousPage()}
            onClick={() => table.previousPage()}
          >
            <ArrowLeftIcon aria-hidden="true" data-icon="inline-start" className="rtl:rotate-180" />
            Previous
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={!table.getCanNextPage()}
            onClick={() => table.nextPage()}
          >
            <ArrowRightIcon aria-hidden="true" data-icon="inline-start" className="rtl:rotate-180" />
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
export {
  DataGrid,
  DataGridCells,
  DataGridColumnHeader,
  DataGridColumns,
  DataGridFilter,
  DataGridHeaderRows,
  DataGridPagination,
  dataGridFeatures,
  getDataGridColumnLabel,
};
export type {
  DataGridColumn,
  DataGridColumnFilter,
  DataGridFeatures,
  DataGridProps,
  DataGridRow,
  DataGridTable,
  IDataGridColumnMeta,
  IDataGridControlProps,
  DataGridFilterOptions,
  IDataGridFilterControlProps,
  IDataGridOptionsFilter,
  IDataGridRangeFilter,
  IDataGridRangePreset,
};
