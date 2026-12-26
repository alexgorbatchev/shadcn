import"../../chunk-sz57pn6b.js";
import {
  TableRow2
} from "../../chunk-73ywqgs0.js";
import {
  DataGridColumnFitContext,
  getDataGridColumnFit,
  getDataGridColumnSizeVariables,
  getDataGridColumnLabel,
  DataGridHeaderRows,
  DataGridCells2,
  DataGridColumns
} from "../../chunk-25mnyt6b.js";
import"../../chunk-7ny0vyek.js";
import"../../chunk-8ssktt4b.js";
import"../../chunk-311evavt.js";
import"../../chunk-e6hk39ev.js";
import"../../chunk-x90xmrba.js";
import"../../chunk-jpvw9xqy.js";
import"../../chunk-s38pbnez.js";
import"../../chunk-ymm9xgtr.js";
import"../../chunk-ejhd0knb.js";
import"../../chunk-km2wp3jt.js";
import"../../chunk-7jpsybag.js";
import"../../chunk-trfa734x.js";
import {
  VirtualTable2
} from "../../chunk-rpg058m4.js";
import"../../chunk-5mydsjp3.js";

// src/components/virtual-data-grid/VirtualDataGrid.tsx
import {
  useCallback,
  useEffect,
  useMemo,
  useRef as useRef2,
  useState as useState2
} from "react";

// src/components/data-grid/hooks/useDataGridColumnSizes.ts
import { useLayoutEffect } from "react";
function useDataGridColumnSizes(table, scope) {
  const atoms = table.atoms;
  const columns = table.options.columns;
  useLayoutEffect(() => {
    const written = new Map;
    const write = () => {
      const element = scope.current;
      if (!element)
        return;
      for (const [id, variable] of getDataGridColumnSizeVariables(table)) {
        const column = table.getColumn(id);
        if (!column)
          continue;
        const value = `${column.getSize()}px`;
        if (written.get(variable) === value)
          continue;
        written.set(variable, value);
        element.style.setProperty(variable, value);
      }
    };
    write();
    const subscriptions = [
      atoms.columnSizing.subscribe(write),
      atoms.columnVisibility.subscribe(write),
      atoms.columnOrder.subscribe(write)
    ];
    return () => {
      for (const subscription of subscriptions)
        subscription.unsubscribe();
    };
  }, [atoms, columns, scope]);
}

// src/components/data-grid/hooks/useDataGridColumnFit.ts
import { useLayoutEffect as useLayoutEffect2, useRef, useState } from "react";
function useDataGridColumnFit(table, scope, isEnabled, onWidthChange) {
  const [fit, setFit] = useState();
  const atoms = table.atoms;
  const columns = table.options.columns;
  const latestOnWidthChange = useRef(onWidthChange);
  useLayoutEffect2(() => {
    latestOnWidthChange.current = onWidthChange;
  });
  useLayoutEffect2(() => {
    const element = scope.current;
    if (!isEnabled || !element)
      return;
    const container = element.querySelector('[data-slot="table-container"]');
    if (!container)
      return;
    let width = 0;
    const update = () => {
      if (width <= 0)
        return;
      latestOnWidthChange.current?.(width);
      const hiddenColumnIds = getDataGridColumnFit(table, width);
      setFit((previous) => {
        const unchanged = previous && previous.hiddenColumnIds.join("\x00") === hiddenColumnIds.join("\x00");
        if (unchanged && previous.width === width)
          return previous;
        return { width, hiddenColumnIds: unchanged ? previous.hiddenColumnIds : hiddenColumnIds };
      });
    };
    const measure = () => {
      const measured = container.clientWidth;
      if (measured === width)
        return;
      width = measured;
      update();
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    const subscriptions = [
      atoms.columnSizing.subscribe(update),
      atoms.columnVisibility.subscribe(update),
      atoms.columnOrder.subscribe(update)
    ];
    return () => {
      observer.disconnect();
      for (const subscription of subscriptions)
        subscription.unsubscribe();
    };
  }, [atoms, columns, scope, isEnabled]);
  return isEnabled ? fit : undefined;
}

// src/components/virtual-data-grid/VirtualDataGrid.tsx
import { jsx, jsxs } from "react/jsx-runtime";
var NO_HIDDEN_COLUMNS = [];
function getRowKey(row) {
  return row.id;
}
var MOVES = {
  ArrowDown: "next",
  ArrowUp: "previous",
  Home: "first",
  End: "last",
  PageDown: "next-page",
  PageUp: "previous-page"
};
var ROW_CONTROLS = "button, a, input, select, textarea, label, [role='checkbox'], [role='radio'], [role='menuitem']";
function renderDefaultRow(row, props) {
  return /* @__PURE__ */ jsx(TableRow2, {
    ...props,
    "data-state": row.getIsSelected() ? "selected" : undefined,
    children: /* @__PURE__ */ jsx(DataGridCells2, {
      row
    })
  }, row.id);
}
function revealRow(viewport, row, focus) {
  const keepInView = () => {
    const header = viewport.querySelector("thead")?.getBoundingClientRect().height ?? 0;
    const view = viewport.getBoundingClientRect();
    const bounds = row.getBoundingClientRect();
    const top = view.top + header;
    const bottom = view.top + viewport.clientHeight;
    if (bounds.top < top || bounds.height > bottom - top)
      viewport.scrollTop += bounds.top - top;
    else if (bounds.bottom > bottom)
      viewport.scrollTop += bounds.bottom - bottom;
  };
  keepInView();
  if (focus)
    row.focus({ preventScroll: true });
  const table = row.closest("table");
  const target = row.ownerDocument.activeElement;
  if (!table || focus && target !== row)
    return;
  const input = new AbortController;
  let frame = 0;
  let settled = 0;
  const schedule = () => {
    cancelAnimationFrame(settled);
    if (frame)
      return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      if (target !== row.ownerDocument.activeElement || !row.isConnected)
        return stop();
      keepInView();
      if (!focus)
        settled = requestAnimationFrame(stop);
    });
  };
  const observer = new ResizeObserver(schedule);
  const stop = () => {
    cancelAnimationFrame(frame);
    cancelAnimationFrame(settled);
    observer.disconnect();
    input.abort();
  };
  for (const event of ["wheel", "pointerdown", "touchstart", "keydown"]) {
    viewport.addEventListener(event, stop, { signal: input.signal, passive: true, capture: true });
  }
  target?.addEventListener("blur", stop, { signal: input.signal });
  viewport.addEventListener("scroll", schedule, { signal: input.signal, passive: true });
  observer.observe(table);
  return stop;
}
function handleRowKeys(cursor, event) {
  if (event.target !== event.currentTarget || event.altKey)
    return;
  const isMod = event.metaKey || event.ctrlKey;
  const move = MOVES[event.key];
  if (move) {
    event.preventDefault();
    cursor.move(move, event.shiftKey ? "extend" : isMod ? "keep" : "follow");
  } else if (event.key === " " && event.shiftKey && !isMod) {
    event.preventDefault();
    cursor.toggle();
  } else if (event.key.toLowerCase() === "a" && isMod && !event.shiftKey) {
    event.preventDefault();
    cursor.selectAll();
  }
}
function VirtualDataGrid({
  table,
  label,
  maxHeight,
  height = "auto",
  estimateRowHeight,
  overscan,
  useFlushSync,
  fitColumns = false,
  onFitWidthChange,
  onHiddenColumnsChange,
  retainedRowIds,
  rowCursor,
  renderRow = renderDefaultRow
}) {
  const scope = useRef2(null);
  useDataGridColumnSizes(table, scope);
  const fit = useDataGridColumnFit(table, scope, fitColumns, onFitWidthChange);
  const hiddenIds = fit?.hiddenColumnIds ?? NO_HIDDEN_COLUMNS;
  useEffect(() => {
    onHiddenColumnsChange?.(hiddenIds);
  }, [hiddenIds, onHiddenColumnsChange]);
  const hiddenLabels = onHiddenColumnsChange ? NO_HIDDEN_COLUMNS : table.getVisibleLeafColumns().filter((column) => hiddenIds.includes(column.id)).map(getDataGridColumnLabel);
  const rowModel = table.getPrePaginatedRowModel();
  const rows = rowModel.rows;
  const cursorRowId = rowCursor?.cursorRowId;
  const retained = useMemo(() => cursorRowId === undefined ? retainedRowIds : [...retainedRowIds ?? [], cursorRowId], [retainedRowIds, cursorRowId]);
  const tabStop = cursorRowId !== undefined && rowModel.rowsById[cursorRowId] ? cursorRowId : rows[0]?.id;
  const [reveal, setReveal] = useState2();
  const latestRows = useRef2(rows);
  useEffect(() => {
    latestRows.current = rows;
  });
  useEffect(() => {
    if (!rowCursor)
      return;
    rowCursor.attach({
      rowIds: () => latestRows.current.map((row) => row.id),
      pageSize: () => {
        const viewport = scope.current?.querySelector("[data-testid='VirtualTable']");
        const header = viewport?.querySelector("thead")?.getBoundingClientRect().height ?? 0;
        const row = viewport?.querySelector("tr[data-row-id]")?.getBoundingClientRect().height;
        return viewport && row ? Math.max(1, Math.floor((viewport.clientHeight - header) / row) - 1) : 10;
      },
      reveal: (rowId, focus) => setReveal({ rowId, focus })
    });
    return () => rowCursor.attach(null);
  }, [rowCursor]);
  useEffect(() => {
    if (!reveal)
      return;
    const viewport = scope.current?.querySelector("[data-testid='VirtualTable']");
    const row = viewport?.querySelector(`tr[data-row-id="${CSS.escape(reveal.rowId)}"]`);
    if (!viewport || !row)
      return;
    return revealRow(viewport, row, reveal.focus);
  }, [reveal]);
  const rowSelection = table.atoms.rowSelection.get();
  const renderVirtualRow = useCallback((row, props) => renderRow(row, {
    ...props,
    ...rowCursor && {
      tabIndex: row.id === tabStop ? 0 : -1,
      "aria-selected": row.getIsSelected(),
      "data-cursor": row.id === cursorRowId ? "" : undefined,
      "data-row-id": row.id,
      onFocus: () => rowCursor.setCursor(row.id),
      onClick: (event) => {
        if (event.target instanceof Element && event.target.closest(ROW_CONTROLS))
          return;
        rowCursor.pointer(row.id, { shift: event.shiftKey, mod: event.metaKey || event.ctrlKey });
      },
      onKeyDown: (event) => {
        if (rowCursor.keyboard)
          handleRowKeys(rowCursor, event);
      }
    }
  }), [renderRow, rowCursor, tabStop, cursorRowId, rowSelection]);
  return /* @__PURE__ */ jsx("div", {
    ref: scope,
    "data-testid": "VirtualDataGrid",
    className: height === "fill" ? "flex h-full min-h-0 min-w-0 flex-col" : "min-w-0",
    children: /* @__PURE__ */ jsxs(DataGridColumnFitContext, {
      value: fit,
      children: [
        hiddenLabels.length > 0 && /* @__PURE__ */ jsxs("div", {
          className: "mb-2 shrink-0 text-xs text-muted-foreground",
          children: [
            /* @__PURE__ */ jsxs("p", {
              children: [
                "Hidden to fit: ",
                hiddenLabels.join(", "),
                "."
              ]
            }),
            /* @__PURE__ */ jsx("p", {
              children: "Widen the table or choose fewer columns. Move a column earlier to prioritize it."
            })
          ]
        }),
        /* @__PURE__ */ jsx(VirtualTable2, {
          items: rows,
          getItemKey: getRowKey,
          label,
          maxHeight,
          height,
          estimateRowHeight,
          overscan,
          useFlushSync,
          retainedKeys: retained,
          isRowGrid: rowCursor !== undefined,
          columns: /* @__PURE__ */ jsx(DataGridColumns, {
            table
          }),
          header: /* @__PURE__ */ jsx(DataGridHeaderRows, {
            table,
            isResizable: true
          }),
          renderRow: renderVirtualRow
        })
      ]
    })
  });
}
// src/components/virtual-data-grid/hooks/useDataGridRowCursor.ts
import { useLayoutEffect as useLayoutEffect3, useMemo as useMemo2, useRef as useRef3, useState as useState3 } from "react";

// src/components/virtual-data-grid/getDataGridCursorTarget.ts
function getDataGridCursorTarget(rowIds, cursorRowId, move, pageSize) {
  if (rowIds.length === 0)
    return;
  const last = rowIds.length - 1;
  const index = cursorRowId === undefined ? -1 : rowIds.indexOf(cursorRowId);
  const page = Math.max(1, pageSize);
  const target = (() => {
    switch (move) {
      case "first":
        return 0;
      case "last":
        return last;
      case "next":
        return index < 0 ? 0 : index + 1;
      case "previous":
        return index < 0 ? last : index - 1;
      case "next-page":
        return index < 0 ? 0 : index + page;
      case "previous-page":
        return index < 0 ? last : index - page;
    }
  })();
  return rowIds[Math.min(last, Math.max(0, target))];
}

// src/components/virtual-data-grid/getDataGridRowRange.ts
function getDataGridRowRange(rowIds, fromRowId, toRowId) {
  const to = rowIds.indexOf(toRowId);
  if (to < 0)
    return [];
  const from = fromRowId === undefined ? -1 : rowIds.indexOf(fromRowId);
  if (from < 0)
    return [toRowId];
  return rowIds.slice(Math.min(from, to), Math.max(from, to) + 1);
}

// src/components/virtual-data-grid/hooks/useDataGridRowCursor.ts
function selectedIds(selection) {
  return Object.keys(selection).filter((id) => selection[id]);
}
function useDataGridRowCursor(table, options = {}) {
  const [cursorRowId, setCursorRowId] = useState3();
  const [ownAnchor, setOwnAnchor] = useState3();
  const isOwned = options.onSelectionChange !== undefined;
  const anchorRowId = isOwned ? options.anchorRowId : ownAnchor;
  const navigation = useRef3(null);
  const latest = useRef3({ table, options, cursorRowId, anchorRowId, isOwned });
  useLayoutEffect3(() => {
    latest.current = { table, options, cursorRowId, anchorRowId, isOwned };
  });
  const methods = useMemo2(() => {
    const rowIds = () => navigation.current?.rowIds() ?? latest.current.table.getPrePaginatedRowModel().rows.map((row) => row.id);
    const moveCursor = (rowId, focus) => {
      latest.current.cursorRowId = rowId;
      setCursorRowId(rowId);
      latest.current.options.onCursorChange?.(rowId);
      if (rowId !== undefined)
        navigation.current?.reveal(rowId, focus);
    };
    const select = (ids, anchor, gesture) => {
      const current = latest.current;
      if (current.isOwned) {
        current.options.onSelectionChange?.({ rowIds: ids, anchorRowId: anchor, gesture });
        return;
      }
      current.anchorRowId = anchor;
      setOwnAnchor(anchor);
      current.table.setRowSelection(Object.fromEntries(ids.map((id) => [id, true])));
    };
    const selection = () => selectedIds(latest.current.table.atoms.rowSelection.get());
    return {
      move: (move, mode = "follow") => {
        const { cursorRowId: from, anchorRowId: anchor } = latest.current;
        const target = getDataGridCursorTarget(rowIds(), from, move, navigation.current?.pageSize() ?? 10);
        if (target === undefined)
          return;
        moveCursor(target, true);
        if (mode === "follow" && selection().length <= 1)
          select([target], target, "follow");
        else if (mode === "extend") {
          const start = anchor ?? from ?? target;
          select(getDataGridRowRange(rowIds(), start, target), start, "extend");
        }
      },
      toggle: () => {
        const rowId = latest.current.cursorRowId;
        if (rowId === undefined)
          return;
        const current = selection();
        select(current.includes(rowId) ? current.filter((id) => id !== rowId) : [...current, rowId], rowId, "toggle");
      },
      selectAll: () => {
        const visible = latest.current.table.getFilteredRowModel().flatRows.filter((row) => row.getCanSelect());
        const ids = [...new Set([...selection(), ...visible.map((row) => row.id)])];
        select(ids, latest.current.anchorRowId, "all");
      },
      clear: () => select([], undefined, "clear"),
      pointer: (rowId, { shift, mod }) => {
        const { cursorRowId: from, anchorRowId: anchor } = latest.current;
        moveCursor(rowId, false);
        if (shift) {
          const start = anchor ?? from ?? rowIds()[0];
          const range = getDataGridRowRange(rowIds(), start, rowId);
          select(mod ? [...new Set([...selection(), ...range])] : range, start, mod ? "add-range" : "range");
        } else if (mod) {
          const current = selection();
          select(current.includes(rowId) ? current.filter((id) => id !== rowId) : [...current, rowId], rowId, "toggle");
        } else
          select([rowId], rowId, "select");
      },
      setCursor: (rowId) => {
        if (rowId === latest.current.cursorRowId)
          return;
        latest.current.cursorRowId = rowId;
        setCursorRowId(rowId);
        latest.current.options.onCursorChange?.(rowId);
      },
      reveal: ({ focus = true } = {}) => {
        const rowId = latest.current.cursorRowId;
        if (rowId !== undefined)
          navigation.current?.reveal(rowId, focus);
      },
      attach: (next) => {
        navigation.current = next;
      }
    };
  }, []);
  const keyboard = options.keyboard ?? true;
  return useMemo2(() => ({ ...methods, cursorRowId, anchorRowId, keyboard }), [methods, cursorRowId, anchorRowId, keyboard]);
}
export {
  VirtualDataGrid,
  useDataGridRowCursor
};
