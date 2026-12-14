import type { IAnalyticsProps } from "../../analytics/types.js";
import { useAnalytics } from "../../hooks/useAnalytics.js";
import type { TreeInstance, ItemInstance } from "@headless-tree/core";
import type { KeyboardEvent, ReactElement, ReactNode } from "react";
import type { IDensityProps } from "../../density/types.js";
import { cn } from "../../utils/cn.js";
import { TreeItem } from "./TreeItem.js";
import { TreeTabStopContext } from "./TreeTabStopContext.js";

/**
 * The item that Tab reaches: the focused item while it is visible, else the first selected visible item, else the first
 * item. A collapsed ancestor or a filter can hide the focused item, and the tree must still keep exactly one Tab stop.
 */
function tabStopId<T>(items: ItemInstance<T>[], focusedId: string | null | undefined): string | undefined {
  const focused = focusedId == null ? undefined : items.find((item) => item.getId() === focusedId);
  return (focused ?? items.find((item) => item.isSelected?.()) ?? items.at(0))?.getId();
}

type TreeProps<T> = IAnalyticsProps &
  IDensityProps & {
    tree: TreeInstance<T>;
    label: string;
    variant?: "default" | "sidebar";
    /** Take remaining vertical space inside a flex parent while keeping rows packed from the top. */
    grow?: boolean;
    renderIcon?: (item: ItemInstance<T>) => ReactNode;
    renderLabel?: (item: ItemInstance<T>) => ReactNode;
    renderItem?: (item: ItemInstance<T>) => ReactNode;
    /** Whether a pointer drag draws the insertion line; turn it off where rows draw their own drop feedback. */
    showDropIndicator?: boolean;
    /**
     * Mounts only the rows of the caller's scroll window, such as a virtualizer's, while navigation, selection and
     * drag and drop still cover every item. Rows sit absolutely at `start` inside a container `height` tall, and
     * `measure` receives each mounted row with its `data-index`. Give the tree's `scrollToItem` the window's own
     * scroll, so arrow keys reach rows outside the window.
     */
    rowWindow?: ITreeRowWindow;
  };

interface ITreeRowWindow {
  height: number;
  rows: readonly { index: number; start: number }[];
  measure: (element: HTMLDivElement | null) => void;
}

/**
 * Headless Tree owns navigation, selection, expansion, and optional pointer/keyboard drag and drop. The tree is one Tab
 * stop: arrows move between items, and row controls stay out of the Tab order.
 */
function Tree<T>({
  analytics,
  tree,
  label,
  variant = "default",
  grow = false,
  renderIcon,
  renderLabel,
  renderItem,
  showDropIndicator = true,
  rowWindow,
  density,
}: TreeProps<T>): ReactElement {
  const track = useAnalytics("Tree", analytics);
  const container = tree.getContainerProps(label);
  const dragLine = tree.getDragLineData?.();
  const element = tree.getElement();
  const items = tree.getItems();
  const renderTreeItem = (item: ItemInstance<T>): ReactNode =>
    renderItem ? (
      renderItem(item)
    ) : (
      <TreeItem key={item.getKey()} item={item} startEnhancer={renderIcon?.(item)} density={density}>
        {renderLabel?.(item)}
      </TreeItem>
    );
  return (
    <TreeTabStopContext value={tabStopId(items, tree.getState().focusedItem)}>
      <div
        {...container}
        data-density={density}
        className={cn(
          "relative grid min-w-0 grid-cols-1 gap-1",
          variant === "default" && "rounded-sm border border-border bg-card p-2",
          grow && "min-h-0 flex-1 content-start",
        )}
        // Scroll anchoring would move the window's scroll position as rows mount above it.
        style={rowWindow ? { height: rowWindow.height, overflowAnchor: "none" } : undefined}
        onKeyDown={(event: KeyboardEvent<HTMLDivElement>) => {
          if (event.target instanceof Element && event.target.closest("input,textarea,select,form,button,[role=menu]"))
            return;
          if (event.defaultPrevented) return;
          container.onKeyDown?.(event);
          if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Home", "End", "Enter", " "].includes(event.key)) {
            track({ name: "ui.navigate" }, event.nativeEvent);
          }
        }}
      >
        {rowWindow
          ? rowWindow.rows.map(({ index, start }) => {
              const item = items[index];
              if (!item) return null;
              return (
                <div
                  key={item.getKey()}
                  ref={rowWindow.measure}
                  role="none"
                  data-index={index}
                  className="absolute inset-x-0"
                  style={{ top: start }}
                >
                  {renderTreeItem(item)}
                </div>
              );
            })
          : items.map((item) =>
              renderItem ? (
                <div key={item.getKey()} role="none">
                  {renderItem(item)}
                </div>
              ) : (
                renderTreeItem(item)
              ),
            )}
        {showDropIndicator && dragLine && (
          <span
            data-slot="tree-drop-indicator"
            aria-hidden="true"
            className="pointer-events-none absolute h-0.5 bg-primary"
            style={tree.getDragLineStyle(-1 - (element?.clientTop ?? 0), -(element?.clientLeft ?? 0))}
          />
        )}
      </div>
    </TreeTabStopContext>
  );
}
export { Tree };
export type { ITreeRowWindow, TreeProps };
