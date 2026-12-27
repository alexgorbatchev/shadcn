import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  Table2,
  TableHeader2,
  TableBody2
} from "./chunk-10z90g0w.js";

// src/components/virtual-table/VirtualTable.tsx
import {
  Fragment,
  memo,
  useCallback,
  useMemo,
  useRef,
  useState
} from "react";
import {
  defaultRangeExtractor,
  measureElement as measureRowElement,
  useVirtualizer
} from "@tanstack/react-virtual";
import { jsx, jsxs } from "react/jsx-runtime";
var VirtualTableRow = memo(function VirtualTableRow({
  item,
  index,
  renderRow,
  measureElement
}) {
  return renderRow(item, { ref: measureElement, "data-index": index, "aria-rowindex": index + 2 });
});
function measureVisibleRow(element, entry, instance) {
  const height = measureRowElement(element, entry, instance);
  if (height > 0)
    return height;
  const index = instance.indexFromElement(element);
  return instance.measurementsCache[index]?.size ?? instance.options.estimateSize(index);
}
function VirtualTable2({
  items,
  getItemKey,
  renderRow,
  header,
  columns,
  label,
  maxHeight = "65vh",
  height = "auto",
  estimateRowHeight = 80,
  overscan = 5,
  useFlushSync = true,
  retainedKeys,
  layout = "fixed",
  isRowGrid = false
}) {
  const viewport = useRef(null);
  const [focusedKey, setFocusedKey] = useState();
  const retained = useMemo(() => items.flatMap((item, index) => retainedKeys?.includes(getItemKey(item)) || getItemKey(item) === focusedKey ? [index] : []), [items, retainedKeys, getItemKey, focusedKey]);
  const rangeExtractor = useCallback((range) => [...new Set([...defaultRangeExtractor(range), ...retained])].sort((a, b) => a - b), [retained]);
  const itemKey = useCallback((index) => getItemKey(items[index]), [items, getItemKey]);
  const virtualizer = useVirtualizer({
    count: items.length,
    getScrollElement: () => viewport.current,
    measureElement: measureVisibleRow,
    getItemKey: itemKey,
    estimateSize: () => estimateRowHeight,
    overscan,
    rangeExtractor,
    useFlushSync,
    useAnimationFrameWithResizeObserver: true
  });
  const rows = virtualizer.getVirtualItems();
  const last = rows.at(-1);
  return /* @__PURE__ */ jsxs("div", {
    className: cn2("relative flex min-h-0 min-w-0 flex-col", height === "fill" && "h-full flex-1"),
    style: height === "fill" ? undefined : { maxHeight },
    children: [
      /* @__PURE__ */ jsx("div", {
        ref: viewport,
        "data-testid": "VirtualTable",
        role: "region",
        "aria-label": label,
        tabIndex: isRowGrid ? -1 : 0,
        className: cn2("peer isolate min-h-0 min-w-0 overflow-auto overscroll-contain outline-none", height === "fill" && "flex-1"),
        style: { overflowAnchor: "none" },
        onFocusCapture: (event) => {
          const row = event.target.closest("tr[data-index]");
          const item = items[Number(row?.dataset.index)];
          if (row && item)
            setFocusedKey(getItemKey(item));
        },
        children: /* @__PURE__ */ jsxs(Table2, {
          scrollContainer: "parent",
          layout,
          "aria-label": label,
          "aria-rowcount": items.length + 1,
          ...isRowGrid && { role: "grid", "aria-multiselectable": true },
          children: [
            columns,
            /* @__PURE__ */ jsx(TableHeader2, {
              sticky: true,
              children: header
            }),
            /* @__PURE__ */ jsxs(TableBody2, {
              children: [
                rows.map((row, index) => /* @__PURE__ */ jsxs(Fragment, {
                  children: [
                    row.start > (rows[index - 1]?.end ?? 0) && /* @__PURE__ */ jsx("tr", {
                      "aria-hidden": "true",
                      className: "border-b border-transparent",
                      children: /* @__PURE__ */ jsx("td", {
                        style: { height: row.start - (rows[index - 1]?.end ?? 0), padding: 0, border: 0 }
                      })
                    }),
                    /* @__PURE__ */ jsx(VirtualTableRow, {
                      item: items[row.index],
                      index: row.index,
                      renderRow,
                      measureElement: virtualizer.measureElement
                    })
                  ]
                }, row.key)),
                last && virtualizer.getTotalSize() > last.end && /* @__PURE__ */ jsx("tr", {
                  "aria-hidden": "true",
                  children: /* @__PURE__ */ jsx("td", {
                    style: { height: virtualizer.getTotalSize() - last.end, padding: 0, border: 0 }
                  })
                })
              ]
            })
          ]
        })
      }),
      /* @__PURE__ */ jsx("div", {
        "aria-hidden": "true",
        className: "pointer-events-none absolute inset-0 peer-focus-visible:outline-1 peer-focus-visible:-outline-offset-1 peer-focus-visible:outline-muted-foreground peer-focus-visible:outline-solid"
      })
    ]
  });
}

export { VirtualTable2 };
