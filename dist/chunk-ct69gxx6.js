import {
  Button2
} from "./chunk-n55bgxnb.js";
import {
  formatDataLabel2
} from "./chunk-ymm9xgtr.js";
import {
  TableSortButton
} from "./chunk-xhcv7h1h.js";
import {
  Table2,
  TableHeader2,
  TableBody2,
  TableRow2,
  TableHead2,
  TableCell2,
  TableColumnGroup2,
  TableColumn2
} from "./chunk-wrfr2k8z.js";
import {
  OptionSelect2
} from "./chunk-hn328epw.js";
import {
  Input2
} from "./chunk-egzwdh32.js";

// src/components/data-grid/DataGrid.tsx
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
  tableFeatures
} from "@tanstack/react-table";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import { useContext as useContext2, useId } from "react";

// src/components/data-grid/DataGridColumnFitContext.ts
import { createContext } from "react";
var DataGridColumnFitContext = createContext(undefined);

// src/components/data-grid/DataGridColumnResizer.tsx
import { Subscribe } from "@tanstack/react-table";
import { useContext } from "react";

// src/components/data-grid/getDataGridColumnFit.ts
function getDataGridColumnFit(table, width) {
  const columns = table.getVisibleLeafColumns();
  let remaining = width;
  for (const column of columns) {
    if (column.columnDef.meta?.fill)
      remaining -= column.getSize();
    else if (!column.getCanHide())
      remaining -= column.getSize();
  }
  const hidden = [];
  for (const column of columns) {
    if (column.columnDef.meta?.fill || !column.getCanHide())
      continue;
    if (column.getSize() <= remaining)
      remaining -= column.getSize();
    else
      hidden.push(column.id);
  }
  return hidden;
}

// src/components/data-grid/getDataGridColumnFitMaximum.ts
function getDataGridColumnFitMaximum(table, columnId, width) {
  const hidden = getDataGridColumnFit(table, width);
  const column = table.getColumn(columnId);
  const isRequired = column && !column.getCanHide();
  const occupied = table.getVisibleLeafColumns().reduce((sum, other) => {
    if (other.id === columnId)
      return sum;
    if (other.columnDef.meta?.fill) {
      return sum + (isRequired ? other.columnDef.minSize ?? 20 : other.getSize());
    }
    if (isRequired && other.getCanHide() || hidden.includes(other.id))
      return sum;
    return sum + other.getSize();
  }, 0);
  return Math.max(column?.columnDef.minSize ?? 20, Math.min(column?.columnDef.maxSize ?? Number.MAX_SAFE_INTEGER, Math.floor(width - occupied)));
}

// src/components/data-grid/DataGridColumnResizer.tsx
import { jsx } from "react/jsx-runtime";
var KEYBOARD_STEP = 16;
function DataGridColumnResizer({
  header,
  label
}) {
  const column = header.column;
  const table = column.table;
  const fit = useContext(DataGridColumnFitContext);
  const minSize = column.columnDef.minSize ?? 0;
  const getMaxSize = () => fit ? getDataGridColumnFitMaximum(table, column.id, fit.width) : column.columnDef.maxSize ?? Number.MAX_SAFE_INTEGER;
  const resize = header.getResizeHandler();
  const setSize = (size) => table.setColumnSizing((sizes) => ({ ...sizes, [column.id]: Math.min(getMaxSize(), Math.max(minSize, size)) }));
  const onKeyDown = (event) => {
    const growKey = table.options.columnResizeDirection === "rtl" ? "ArrowLeft" : "ArrowRight";
    const shrinkKey = growKey === "ArrowRight" ? "ArrowLeft" : "ArrowRight";
    const size = column.getSize();
    const maxSize = getMaxSize();
    const next = event.key === growKey ? size + KEYBOARD_STEP : event.key === shrinkKey ? size - KEYBOARD_STEP : event.key === "Home" ? minSize : event.key === "End" && maxSize < Number.MAX_SAFE_INTEGER ? maxSize : undefined;
    if (next === undefined)
      return;
    event.preventDefault();
    setSize(next);
  };
  return /* @__PURE__ */ jsx(Subscribe, {
    source: table.store,
    selector: (state) => `${state.columnSizing[column.id]}:${getMaxSize()}:${state.columnResizing.isResizingColumn === column.id}`,
    children: () => /* @__PURE__ */ jsx("div", {
      role: "separator",
      "aria-orientation": "vertical",
      "aria-label": `Resize ${label}`,
      "aria-valuenow": column.getSize(),
      "aria-valuemin": minSize,
      "aria-valuemax": getMaxSize() < Number.MAX_SAFE_INTEGER ? getMaxSize() : undefined,
      tabIndex: 0,
      "data-slot": "data-grid-column-resizer",
      "data-resizing": column.getIsResizing() || undefined,
      onMouseDown: resize,
      onTouchStart: resize,
      onDoubleClick: () => column.resetSize(),
      onKeyDown,
      className: "absolute inset-y-0 end-0 flex w-2 cursor-col-resize touch-none justify-end outline-none select-none after:w-px after:bg-border hover:after:bg-ring focus-visible:after:w-0.5 focus-visible:after:bg-focus data-resizing:after:bg-ring"
    })
  });
}

// src/components/data-grid/getDataGridColumnSizeVariables.ts
function getDataGridColumnSizeVariables(table) {
  return new Map(table.getAllColumns().flatMap((column) => column.getLeafColumns()).map((column, index) => [column.id, `--data-grid-column-${index}-size`]));
}

// src/components/data-grid/DataGrid.tsx
import { jsx as jsx2, jsxs, Fragment } from "react/jsx-runtime";
var columnMeta = {};
var dataGridFeatures2 = tableFeatures({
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
    inNumberRange: filterFn_inNumberRange
  },
  sortFns: { alphanumeric: sortFn_alphanumeric, basic: sortFn_basic },
  columnMeta
});
function getDataGridColumnLabel(column) {
  const header = column.columnDef.header;
  if (column.columnDef.meta?.label)
    return column.columnDef.meta.label;
  if (typeof header === "string")
    return header;
  return /^[a-z]/.test(column.id) ? formatDataLabel2(column.id) : column.id;
}
function sortDirection(direction) {
  return direction === "asc" ? "ascending" : direction === "desc" ? "descending" : "none";
}
function getSortAccessibility(column) {
  const extraSortIds = column.columnDef.meta?.sortColumnIds ?? [];
  const sortable = [column.id, ...extraSortIds].map((id) => column.table.getColumn(id)).filter((candidate) => candidate?.getCanSort());
  if (sortable.length === 0)
    return {};
  const primary = sortable.find((candidate) => candidate?.getSortIndex() === 0);
  const direction = sortDirection(primary?.getIsSorted());
  return {
    "aria-sort": direction,
    "aria-description": extraSortIds.length > 0 && primary ? `Sorted by ${getDataGridColumnLabel(primary)}, ${direction}` : undefined
  };
}
function DataGridHeaderCell({
  header,
  isResizable,
  colSpan
}) {
  const contentId = useId();
  const fit = useContext2(DataGridColumnFitContext);
  const meta = header.column.columnDef.meta;
  const hasResizer = isResizable && !meta?.fill && header.column.getCanResize() && (!fit || header.subHeaders.length === 0);
  return /* @__PURE__ */ jsx2(TableHead2, {
    scope: "col",
    colSpan,
    ...getSortAccessibility(header.column),
    "aria-labelledby": hasResizer ? contentId : undefined,
    textAlign: meta?.textAlign,
    truncate: meta?.truncate,
    visibleFrom: fit ? undefined : meta?.visibleFrom,
    className: hasResizer ? "relative" : undefined,
    children: hasResizer ? /* @__PURE__ */ jsxs(Fragment, {
      children: [
        /* @__PURE__ */ jsx2("span", {
          id: contentId,
          children: header.isPlaceholder ? null : /* @__PURE__ */ jsx2(FlexRender, {
            header
          })
        }),
        /* @__PURE__ */ jsx2(DataGridColumnResizer, {
          header,
          label: getDataGridColumnLabel(header.column)
        })
      ]
    }) : header.isPlaceholder ? null : /* @__PURE__ */ jsx2(FlexRender, {
      header
    })
  });
}
function DataGridHeaderRows({
  table,
  isResizable = false
}) {
  const fit = useContext2(DataGridColumnFitContext);
  return /* @__PURE__ */ jsx2(Fragment, {
    children: table.getHeaderGroups().map((group) => /* @__PURE__ */ jsx2(TableRow2, {
      children: group.headers.map((header) => {
        const colSpan = fit ? header.getLeafHeaders().filter((leaf) => leaf.subHeaders.length === 0 && !fit.hiddenColumnIds.includes(leaf.column.id)).length : header.colSpan;
        return colSpan > 0 ? /* @__PURE__ */ jsx2(DataGridHeaderCell, {
          header,
          isResizable,
          colSpan
        }, header.id) : null;
      })
    }, group.id))
  });
}
function DataGridCells2({ row }) {
  const fit = useContext2(DataGridColumnFitContext);
  return /* @__PURE__ */ jsx2(Fragment, {
    children: row.getVisibleCells().filter((cell) => !fit?.hiddenColumnIds.includes(cell.column.id)).map((cell) => {
      const meta = cell.column.columnDef.meta;
      return /* @__PURE__ */ jsx2(TableCell2, {
        textAlign: meta?.textAlign,
        truncate: meta?.truncate,
        visibleFrom: fit ? undefined : meta?.visibleFrom,
        children: /* @__PURE__ */ jsx2(FlexRender, {
          cell
        })
      }, cell.id);
    })
  });
}
function DataGridColumns({ table }) {
  const fit = useContext2(DataGridColumnFitContext);
  const variables = getDataGridColumnSizeVariables(table);
  return /* @__PURE__ */ jsx2(TableColumnGroup2, {
    children: table.getVisibleLeafColumns().filter((column) => !fit?.hiddenColumnIds.includes(column.id)).map((column) => {
      const meta = column.columnDef.meta;
      const variable = variables.get(column.id);
      return /* @__PURE__ */ jsx2(TableColumn2, {
        visibleFrom: fit ? undefined : meta?.visibleFrom,
        width: meta?.fill ? undefined : `var(${variable}, ${column.getSize()}px)`
      }, column.id);
    })
  });
}
function DataGrid2({
  table,
  label,
  toolbar,
  empty = "No results.",
  loading = false,
  pagination = true,
  density
}) {
  const rows = table.getRowModel().rows;
  return /* @__PURE__ */ jsxs("div", {
    "data-density": density,
    "data-scroll": "none",
    className: "grid min-w-0 gap-3",
    "aria-busy": loading,
    children: [
      toolbar,
      /* @__PURE__ */ jsx2("div", {
        className: "min-w-0 rounded-sm border border-border",
        children: /* @__PURE__ */ jsxs(Table2, {
          "aria-label": label,
          children: [
            /* @__PURE__ */ jsx2(TableHeader2, {
              children: /* @__PURE__ */ jsx2(DataGridHeaderRows, {
                table
              })
            }),
            /* @__PURE__ */ jsx2(TableBody2, {
              children: loading ? /* @__PURE__ */ jsx2(TableRow2, {
                children: /* @__PURE__ */ jsx2(TableCell2, {
                  colSpan: table.getVisibleLeafColumns().length,
                  children: /* @__PURE__ */ jsxs("p", {
                    role: "status",
                    children: [
                      "Loading ",
                      label,
                      "…"
                    ]
                  })
                })
              }) : rows.length ? rows.map((row) => /* @__PURE__ */ jsx2(TableRow2, {
                "data-state": row.getIsSelected() ? "selected" : undefined,
                children: /* @__PURE__ */ jsx2(DataGridCells2, {
                  row
                })
              }, row.id)) : /* @__PURE__ */ jsx2(TableRow2, {
                children: /* @__PURE__ */ jsx2(TableCell2, {
                  colSpan: table.getVisibleLeafColumns().length,
                  children: /* @__PURE__ */ jsx2("p", {
                    role: "status",
                    children: empty
                  })
                })
              })
            })
          ]
        })
      }),
      pagination && /* @__PURE__ */ jsx2(DataGridPagination2, {
        table
      })
    ]
  });
}
function DataGridColumnHeader2({
  column,
  children,
  compact = false
}) {
  const sorted = column.getIsSorted();
  const sortCount = column.table.atoms.sorting.get().length;
  const priority = sorted && sortCount > 1 ? column.getSortIndex() + 1 : undefined;
  const description = sorted ? `Sorted ${sortDirection(sorted)}${priority ? `, priority ${priority} of ${sortCount}` : ""}` : "Not sorted";
  return column.getCanSort() ? /* @__PURE__ */ jsx2(TableSortButton, {
    direction: sorted || undefined,
    priority,
    compact,
    onClick: column.getToggleSortingHandler(),
    "aria-description": description,
    title: column.getCanMultiSort() ? "Shift-click to add or change a sort key" : undefined,
    children
  }) : /* @__PURE__ */ jsx2("span", {
    children
  });
}
function DataGridFilter2({
  table,
  columnId,
  label
}) {
  const column = table.getColumn(columnId);
  if (!column)
    throw new Error(`Unknown filter column: ${columnId}`);
  const value = column.getFilterValue();
  return /* @__PURE__ */ jsx2(Input2, {
    "aria-label": label,
    placeholder: label,
    value: typeof value === "string" ? value : "",
    onChange: (event) => column.setFilterValue(event.target.value)
  });
}
function DataGridPagination2({ table }) {
  const selected = table.getSelectedRowModel().rows.length;
  const outsideFilter = selected - table.getFilteredSelectedRowModel().rows.length;
  return /* @__PURE__ */ jsxs("div", {
    className: "flex flex-wrap items-center justify-between gap-3 text-sm",
    children: [
      /* @__PURE__ */ jsxs("span", {
        role: "status",
        className: "flex flex-wrap items-baseline gap-x-3",
        children: [
          /* @__PURE__ */ jsxs("span", {
            children: [
              selected,
              " selected",
              outsideFilter > 0 && (outsideFilter === selected ? " outside this filter" : ` (${outsideFilter} outside this filter)`)
            ]
          }),
          " ",
          /* @__PURE__ */ jsxs("span", {
            className: "whitespace-nowrap",
            children: [
              "Page ",
              table.state.pagination.pageIndex + 1,
              " of ",
              Math.max(1, table.getPageCount())
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsxs("div", {
        className: "flex min-w-0 flex-wrap items-center gap-2",
        children: [
          /* @__PURE__ */ jsx2(OptionSelect2, {
            "aria-label": "Rows per page",
            size: "sm",
            value: String(table.state.pagination.pageSize),
            onValueChange: (next) => table.setPageSize(Number(next)),
            options: [...new Set([10, 20, 50, 100, table.state.pagination.pageSize])].map((size) => ({
              value: String(size),
              label: `${size} rows`
            }))
          }),
          /* @__PURE__ */ jsxs("div", {
            className: "flex min-w-0 flex-wrap items-center gap-2",
            children: [
              /* @__PURE__ */ jsxs(Button2, {
                type: "button",
                variant: "outline",
                size: "sm",
                disabled: !table.getCanPreviousPage(),
                onClick: () => table.previousPage(),
                children: [
                  /* @__PURE__ */ jsx2(ArrowLeftIcon, {
                    "aria-hidden": "true",
                    "data-icon": "inline-start",
                    className: "rtl:rotate-180"
                  }),
                  "Previous"
                ]
              }),
              /* @__PURE__ */ jsxs(Button2, {
                type: "button",
                variant: "outline",
                size: "sm",
                disabled: !table.getCanNextPage(),
                onClick: () => table.nextPage(),
                children: [
                  /* @__PURE__ */ jsx2(ArrowRightIcon, {
                    "aria-hidden": "true",
                    "data-icon": "inline-start",
                    className: "rtl:rotate-180"
                  }),
                  "Next"
                ]
              })
            ]
          })
        ]
      })
    ]
  });
}

export { DataGridColumnFitContext, getDataGridColumnFit, getDataGridColumnFitMaximum, getDataGridColumnSizeVariables, dataGridFeatures2, getDataGridColumnLabel, DataGridHeaderRows, DataGridCells2, DataGridColumns, DataGrid2, DataGridColumnHeader2, DataGridFilter2, DataGridPagination2 };
