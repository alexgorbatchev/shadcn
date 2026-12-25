import {
  createColumnHelper,
  useTable,
  type ColumnVisibilityState,
  type ColumnSizingState,
} from "@tanstack/react-table";
import { useCreateAtom } from "@tanstack/react-store";
import { useMemo, useRef, useState, type ReactElement, type ReactNode } from "react";
import { Checkbox } from "../../Checkbox";
import {
  DataGridColumnHeader,
  DataGridColumnOptions,
  dataGridFeatures,
  constrainDataGridColumnSizing,
  fitDataGridColumnSizing,
  type DataGridFeatures,
  type DataGridRow,
} from "../../data-grid";
import { getDataGridColumnLabel } from "../../data-grid/DataGrid";
import {
  VirtualDataGrid,
  useDataGridRowCursor,
  type IDataGridRowCursorOptions,
  type IVirtualDataGridRowProps,
} from "../../virtual-data-grid";
import type { GridFile } from "./types";

const helper = createColumnHelper<DataGridFeatures, GridFile>();
const columns = helper.columns([
  helper.display({
    id: "select",
    header: ({ table }) => (
      <Checkbox
        aria-label="Select all files"
        checked={table.getIsAllRowsSelected()}
        onCheckedChange={(checked) => table.toggleAllRowsSelected(checked)}
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        aria-label={`Select ${row.original.name}`}
        checked={row.getIsSelected()}
        onCheckedChange={(checked) => row.toggleSelected(checked)}
      />
    ),
    size: 40,
    enableHiding: false,
    enableResizing: false,
    enableSorting: false,
  }),
  helper.accessor("name", {
    header: ({ column }) => <DataGridColumnHeader column={column}>Name</DataGridColumnHeader>,
    sortFn: "alphanumeric",
    enableHiding: false,
    minSize: 160,
    meta: { label: "Name", fill: true, truncate: true },
  }),
  helper.accessor((file) => file.kind, {
    id: "kind",
    header: "Kind",
    size: 100,
    minSize: 60,
    maxSize: 240,
    enableSorting: false,
    meta: { visibleFrom: "container-sm" },
  }),
  // Without a label or string header, the column picker names this column by its ID.
  helper.accessor((file) => file.owner, {
    id: "owner",
    header: () => <span>Owner</span>,
    size: 90,
    enableSorting: false,
  }),
  helper.accessor((file) => file.size, {
    id: "size",
    header: ({ column }) => <DataGridColumnHeader column={column}>Size</DataGridColumnHeader>,
    sortFn: "basic",
    size: 80,
    meta: { label: "Size", textAlign: "end" },
  }),
]);
const initialVisibility: ColumnVisibilityState = { owner: false };

interface IVirtualDataGridExampleProps {
  files: GridFile[];
  /** Fixed grid width in pixels, for responsive column checks. */
  width?: number;
  /** Keeps the example within the surrounding preview as the viewport narrows. */
  responsive?: boolean;
  fitColumns?: boolean;
  showFittedColumnsInPicker?: boolean;
  height?: "auto" | "fill";
  grouped?: boolean;
  requiredKind?: boolean;
  preferredFillSize?: number;
  hasSizeColumn?: boolean;
  retainedRowIds?: readonly string[];
  renderRow?: (row: DataGridRow<GridFile>, props: IVirtualDataGridRowProps) => ReactNode;
  /** Gives the grid a row cursor with these options. */
  cursor?: IDataGridRowCursorOptions;
  columnOptionsPresentation?: "popover" | "sheet";
}

export function VirtualDataGridExample({
  files,
  width,
  responsive = false,
  fitColumns = false,
  showFittedColumnsInPicker = false,
  height = "auto",
  grouped = false,
  requiredKind = false,
  preferredFillSize,
  hasSizeColumn = true,
  retainedRowIds,
  renderRow,
  cursor,
  columnOptionsPresentation,
}: IVirtualDataGridExampleProps): ReactElement {
  const hasCursor = cursor !== undefined;
  const [hiddenIds, setHiddenIds] = useState<readonly string[]>([]);
  const fitWidth = useRef(0);
  const preferredSizing = useRef<ColumnSizingState>({});
  const columnSizing = useCreateAtom<ColumnSizingState>({});
  const configuredColumns = useMemo(() => {
    const leaves = columns
      .filter((column) => hasSizeColumn || column.id !== "size")
      .map((column) => {
        if (column.meta?.fill && preferredFillSize !== undefined) return { ...column, size: preferredFillSize };
        if (column.id === "kind" && requiredKind) return { ...column, enableHiding: false };
        // With a row cursor each row is its own keyboard target, so its checkbox leaves the tab order.
        if (column.id === "select" && hasCursor)
          return {
            ...column,
            cell: ({ row }: { row: DataGridRow<GridFile> }) => (
              <Checkbox
                aria-label={`Select ${row.original.name}`}
                tabIndex={-1}
                checked={row.getIsSelected()}
                onCheckedChange={(checked) => row.toggleSelected(checked)}
              />
            ),
          };
        return column;
      });
    return grouped
      ? helper.columns([
          helper.group({ id: "identity", header: "Identity", columns: leaves.slice(0, 2) }),
          helper.group({ id: "details", header: "Details", columns: leaves.slice(2) }),
        ])
      : leaves;
  }, [grouped, hasSizeColumn, preferredFillSize, requiredKind, hasCursor]);
  // Leaving sizing out of the selector keeps resizing from rendering the grid again.
  const table = useTable(
    {
      features: dataGridFeatures,
      columns: configuredColumns,
      data: files,
      getRowId: (file) => file.id,
      initialState: { columnVisibility: initialVisibility },
      // Columns follow the pointer while dragging; TanStack's default resizes only when the drag ends.
      columnResizeMode: "onChange",
      atoms: { columnSizing },
      onColumnSizingChange: (updater) => {
        preferredSizing.current = constrainDataGridColumnSizing(
          table,
          updater,
          fitColumns ? fitWidth.current : 0,
          preferredSizing.current,
        );
        columnSizing.set(fitDataGridColumnSizing(table, preferredSizing.current, fitColumns ? fitWidth.current : 0));
      },
    },
    ({ columnOrder, columnVisibility, rowSelection, sorting }) => ({
      columnOrder,
      columnVisibility,
      rowSelection,
      sorting,
    }),
  );
  const rowCursor = useDataGridRowCursor(table, cursor);
  const hiddenLabels = hiddenIds.flatMap((id) => {
    const column = table.getColumn(id);
    return column ? [getDataGridColumnLabel(column)] : [];
  });
  return (
    <div
      className={height === "fill" ? "flex h-full min-h-0 min-w-0 flex-col gap-3" : "grid min-w-0 gap-3"}
      style={{ width, maxWidth: responsive ? "100%" : undefined }}
    >
      <div className="flex shrink-0 justify-end">
        <DataGridColumnOptions table={table} presentation={columnOptionsPresentation} hiddenLabels={hiddenLabels} />
      </div>
      {cursor && (
        <p role="status" aria-label="Cursor">
          {rowCursor.cursorRowId ?? "none"}
        </p>
      )}
      <VirtualDataGrid
        table={table}
        fitColumns={fitColumns}
        onHiddenColumnsChange={showFittedColumnsInPicker ? setHiddenIds : undefined}
        onFitWidthChange={(value) => {
          fitWidth.current = value;
          columnSizing.set(fitDataGridColumnSizing(table, preferredSizing.current, value));
        }}
        label="Files"
        maxHeight={300}
        height={height}
        estimateRowHeight={40}
        retainedRowIds={retainedRowIds}
        rowCursor={cursor ? rowCursor : undefined}
        renderRow={renderRow}
      />
      {cursor && <button type="button">After grid</button>}
    </div>
  );
}
