import {
  Fragment,
  memo,
  useCallback,
  useMemo,
  useRef,
  useState,
  type ComponentProps,
  type Key,
  type ReactElement,
  type ReactNode,
} from "react";
import {
  defaultRangeExtractor,
  measureElement as measureRowElement,
  useVirtualizer,
  type Range,
  type Virtualizer,
} from "@tanstack/react-virtual";
import { cn } from "../../utils/cn.js";
import { Table, TableBody, TableHeader } from "../Table.js";

export interface IVirtualTableRowProps {
  ref: (element: HTMLTableRowElement | null) => void;
  "data-index": number;
  "aria-rowindex": number;
}

interface IVirtualTableProps<T> {
  items: readonly T[];
  getItemKey: (item: T) => Key;
  renderRow: (item: T, props: IVirtualTableRowProps) => ReactNode;
  header: ReactNode;
  columns?: ReactNode;
  label: string;
  maxHeight?: number | string;
  /** Fill a bounded parent instead of using maxHeight. */
  height?: "auto" | "fill";
  estimateRowHeight?: number;
  overscan?: number;
  /** Whether a scroll offset change synchronously refreshes the visible row range. Defaults to true. */
  useFlushSync?: boolean;
  retainedKeys?: readonly Key[];
  layout?: ComponentProps<typeof Table>["layout"];
  /**
   * Rows are the keyboard targets of a multi-select grid, as `VirtualDataGrid`'s row cursor makes them: the table
   * becomes a `grid` and the scroll region leaves the tab order, so the grid is one tab stop.
   */
  isRowGrid?: boolean;
}

interface IVirtualTableRowComponentProps<T> {
  item: T;
  index: number;
  renderRow: (item: T, props: IVirtualTableRowProps) => ReactNode;
  measureElement: (element: HTMLTableRowElement | null) => void;
}

// Mounted rows keep their elements when the range changes; only the spacers and the rows entering or leaving render.
const VirtualTableRow = memo(function VirtualTableRow<T>({
  item,
  index,
  renderRow,
  measureElement,
}: IVirtualTableRowComponentProps<T>): ReactNode {
  return renderRow(item, { ref: measureElement, "data-index": index, "aria-rowindex": index + 2 });
}) as <T>(props: IVirtualTableRowComponentProps<T>) => ReactNode;

// A hidden row has no layout box and measures 0. Its last size stays until the table shows again, so hiding the table
// neither collapses the rows nor moves the scroll position.
function measureVisibleRow(
  element: HTMLTableRowElement,
  entry: ResizeObserverEntry | undefined,
  instance: Virtualizer<HTMLDivElement, HTMLTableRowElement>,
): number {
  const height = measureRowElement(element, entry, instance);
  if (height > 0) return height;
  const index = instance.indexFromElement(element);
  return instance.measurementsCache[index]?.size ?? instance.options.estimateSize(index);
}

export function VirtualTable<T>({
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
  isRowGrid = false,
}: IVirtualTableProps<T>): ReactElement {
  const viewport = useRef<HTMLDivElement>(null);
  const [focusedKey, setFocusedKey] = useState<Key>();
  const retained = useMemo(
    () =>
      items.flatMap((item, index) =>
        retainedKeys?.includes(getItemKey(item)) || getItemKey(item) === focusedKey ? [index] : [],
      ),
    [items, retainedKeys, getItemKey, focusedKey],
  );
  const rangeExtractor = useCallback(
    (range: Range) => [...new Set([...defaultRangeExtractor(range), ...retained])].sort((a, b) => a - b),
    [retained],
  );
  const itemKey = useCallback((index: number) => getItemKey(items[index]!), [items, getItemKey]);
  const virtualizer = useVirtualizer({
    count: items.length,
    getScrollElement: () => viewport.current,
    measureElement: measureVisibleRow,
    getItemKey: itemKey,
    estimateSize: () => estimateRowHeight,
    overscan,
    rangeExtractor,
    useFlushSync,
    // Measuring inside the ResizeObserver callback resizes rows it observes, which the browser reports as an
    // undelivered-notification loop; measuring on the next frame keeps each callback free of layout changes.
    useAnimationFrameWithResizeObserver: true,
  });
  const rows = virtualizer.getVirtualItems();
  const last = rows.at(-1);
  return (
    <div
      className={cn("relative flex min-h-0 min-w-0 flex-col", height === "fill" && "h-full flex-1")}
      style={height === "fill" ? undefined : { maxHeight }}
    >
      <div
        ref={viewport}
        data-testid="VirtualTable"
        role="region"
        aria-label={label}
        tabIndex={isRowGrid ? -1 : 0}
        className={cn(
          "peer isolate min-h-0 min-w-0 overflow-auto overscroll-contain outline-none",
          height === "fill" && "flex-1",
        )}
        // The virtualizer corrects the scroll position for rows that mount above the viewport at another height than
        // estimated; scroll anchoring would correct it a second time and stop keyboard scrolls short of their target.
        style={{ overflowAnchor: "none" }}
        onFocusCapture={(event) => {
          const row = event.target.closest<HTMLTableRowElement>("tr[data-index]");
          const item = items[Number(row?.dataset.index)];
          if (row && item) setFocusedKey(getItemKey(item));
        }}
      >
        {/* Spacer rows hold only one cell, so they never add grid columns that hidden responsive cells leave empty. */}
        <Table
          scrollContainer="parent"
          layout={layout}
          aria-label={label}
          aria-rowcount={items.length + 1}
          {...(isRowGrid && { role: "grid", "aria-multiselectable": true })}
        >
          {columns}
          <TableHeader sticky>{header}</TableHeader>
          <TableBody>
            {rows.map((row, index) => (
              <Fragment key={row.key}>
                {row.start > (rows[index - 1]?.end ?? 0) && (
                  // The spacer carries a row border, so the row after it collapses the same half border onto its top
                  // as rows after other rows do and measures the same height.
                  <tr aria-hidden="true" className="border-b border-transparent">
                    <td style={{ height: row.start - (rows[index - 1]?.end ?? 0), padding: 0, border: 0 }} />
                  </tr>
                )}
                <VirtualTableRow
                  item={items[row.index]!}
                  index={row.index}
                  renderRow={renderRow}
                  measureElement={virtualizer.measureElement}
                />
              </Fragment>
            ))}
            {last && virtualizer.getTotalSize() > last.end && (
              <tr aria-hidden="true">
                <td style={{ height: virtualizer.getTotalSize() - last.end, padding: 0, border: 0 }} />
              </tr>
            )}
          </TableBody>
        </Table>
      </div>
      {/* The sticky header and the row borders paint over an outline of the scroll region itself, so its edge is a layer
          above them. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 peer-focus-visible:outline-1 peer-focus-visible:-outline-offset-1 peer-focus-visible:outline-muted-foreground peer-focus-visible:outline-solid"
      />
    </div>
  );
}
