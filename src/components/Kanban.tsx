import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type ReactElement,
  type ReactNode,
} from "react";
import type { IDensityProps } from "../density/types.js";
import { cn } from "../utils/cn.js";
import { DragDropProvider } from "./DragDropProvider.js";
import { DragSource } from "./DragSource.js";
import { DropTarget } from "./DropTarget.js";
import { Button } from "./Button.js";
import { Badge } from "./Badge.js";
import { OptionSelect } from "./OptionSelect.js";
import { Tooltip, TooltipContent, TooltipTrigger } from "./Tooltip.js";
import { ArrowDownIcon, ArrowUpIcon } from "lucide-react";
type KanbanColumn = {
  id: string;
  label: string;
};
type KanbanItem = {
  id: string;
  columnId: string;
  title: string;
};
type KanbanProps<T extends KanbanItem> = IDensityProps & {
  label: string;
  columns: readonly KanbanColumn[];
  items: readonly T[];
  /**
   * Receives the reordered items after a move. Omit it for a read-only board: cards cannot be dragged and show no move
   * controls, the board is one Tab stop, arrow keys move between cards and Enter activates the card's first link or button.
   * Its columns end after their last card, except with `fill`, and stacked columns show their heading over their cards
   * without a panel.
   */
  onItemsChange?: (items: T[]) => void;
  renderItem?: (item: T) => ReactNode;
  canMove?: (item: T, columnId: string) => boolean;
  disabled?: boolean;
  /** Shown in a column without cards. */
  emptyLabel?: ReactNode;
  /**
   * Extra words for a card's accessible description, such as the exact times behind the ages it shows. Return nothing
   * for a card that needs none.
   */
  describeItem?: (item: T) => ReactNode;
  /**
   * Fill the container's height and scroll inside it, both ways, keeping each column's heading and count in view while
   * its cards scroll under it. Side by side, every column reaches the board's end, so a short column keeps its heading
   * in view too. The container must bound the board's height, for example as a flex child with `min-h-0`. Without it
   * the board grows with its cards and the page scrolls.
   */
  fill?: boolean;
  /**
   * A read-only card's whole text, shown in a tooltip while the card cuts any of its text short (a `Text` with `lines` or
   * `truncate`). It opens on pointer hover, on keyboard focus, and on a touch long-press, which then does not activate
   * the card. Repeat the same text in the card's accessible name or `describeItem`: a tooltip is not announced.
   */
  itemTooltip?: (item: T) => ReactNode;
};
// The board contains the absolutely positioned content inside it, such as the visually hidden card descriptions, so
// that content scrolls and clips with the board instead of overflowing the page around it.
const boardClassName = "@container relative overflow-x-auto";
// A filling board is the scroller itself, so its sticky column headings stay in view as its cards scroll.
const fillClassName = "h-full min-h-0 overflow-y-auto";
/** How long a touch holds still on a card before its tooltip opens. */
const LONG_PRESS_MS = 500;
/** How far a touch may move, in CSS pixels, before it counts as a scroll rather than a long-press. */
const LONG_PRESS_SLOP = 10;
// A sticky heading covers the cards scrolling under it with the column's own fill: the page background under the
// panel's translucent muted layer, reaching over the panel's padding and the gap below it. A stacked read-only column
// has no panel, so its heading covers them with the page background alone.
const stickyPanelHeaderClassName =
  "sticky top-0 z-10 -mx-3 -mt-3 -mb-3 rounded-t-sm bg-background bg-linear-to-b from-muted/30 to-muted/30 px-3 pt-3 pb-3";
const stickyReadOnlyHeaderClassName =
  "sticky top-0 z-10 -mb-3 bg-background pb-3 @3xl:-mx-3 @3xl:-mt-3 @3xl:rounded-t-sm @3xl:bg-linear-to-b @3xl:from-muted/30 @3xl:to-muted/30 @3xl:px-3 @3xl:pt-3";
// Columns stack in narrow containers and sit side by side from 48rem, sharing the width and scrolling sideways only
// when each would be narrower than 14rem.
const gridClassName = "grid gap-4 @3xl:auto-cols-[minmax(14rem,1fr)] @3xl:grid-flow-col";
const columnClassName =
  "flex min-w-0 flex-col gap-3 @3xl:min-h-48 rounded-sm border border-border bg-muted/30 p-3 data-over:border-primary";
// A read-only column is no drop target, so it outlines only what it holds: side by side, each panel ends after its last
// card instead of stretching to the tallest column; stacked, a column is its heading over its cards, without a panel, so
// the cards take the board's full width.
const readOnlyGridClassName = "grid gap-6 @3xl:auto-cols-[minmax(14rem,1fr)] @3xl:grid-flow-col @3xl:gap-4";
const readOnlyColumnClassName =
  "flex min-w-0 flex-col gap-3 @3xl:rounded-sm @3xl:border @3xl:border-border @3xl:bg-muted/30 @3xl:p-3";
const readOnlyEndClassName = "@3xl:self-start";
// A sticky heading stays in view only within its column, so in a filling board side-by-side columns reach the board's
// end, however far it scrolls: the row of columns is at least the board's height and every column stretches along it.
const fillGridClassName = "@3xl:min-h-full";
// A card is a control, focusable or draggable, so its outline takes the control boundary colour, which keeps 3:1
// against the column's fill in both themes.
const cardClassName = "grid gap-3 rounded-sm border border-input bg-card p-3 text-sm";
/**
 * A card's description from `describeItem`: the id its card names in `aria-describedby`, or undefined without one, and
 * the visually hidden element holding it, a sibling of the card so it is not read again as the card's content.
 */
function useCardDescriptions<T extends KanbanItem>(
  describeItem: ((item: T) => ReactNode) | undefined,
): (item: T, key: string) => { describedBy?: string; element?: ReactElement } {
  const prefix = useId();
  return (item, key) => {
    const description = describeItem?.(item);
    if (description === undefined || description === null || description === false || description === "") return {};
    const id = `${prefix}-${key}`;
    return {
      describedBy: id,
      element: (
        <span id={id} className="sr-only">
          {description}
        </span>
      ),
    };
  };
}
const readOnlyCardClassName = `${cardClassName} outline-none focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring`;
function ColumnHeader({ label, count, className }: { label: string; count: number; className?: string }): ReactElement {
  return (
    <header className={cn("flex items-center justify-between gap-2", className)}>
      <h2 className="text-sm font-semibold">{label}</h2>
      <Badge variant="secondary" aria-label={`${label} count`}>
        {count}
      </Badge>
    </header>
  );
}
function EmptyColumn({ children }: { children: ReactNode }): ReactElement {
  return <p className="py-6 text-center text-sm text-muted-foreground">{children}</p>;
}
/** The card arrow keys move to from `current`, or undefined when the key moves nowhere. */
function getNextCard(
  cards: readonly (readonly KanbanItem[])[],
  current: KanbanItem,
  key: string,
): KanbanItem | undefined {
  const column = cards.findIndex((list) => list.includes(current));
  const index = cards[column]!.indexOf(current);
  if (key === "ArrowDown") return cards[column]![index + 1];
  if (key === "ArrowUp") return cards[column]![index - 1];
  if (key === "Home") return cards[column]![0];
  if (key === "End") return cards[column]!.at(-1);
  const step = key === "ArrowRight" ? 1 : key === "ArrowLeft" ? -1 : 0;
  if (!step) return undefined;
  for (let next = column + step; next >= 0 && next < cards.length; next += step) {
    const list = cards[next]!;
    if (list.length) return list[Math.min(index, list.length - 1)];
  }
  return undefined;
}
/** Whether a card cuts any of its text short: a `Text` with `lines` or `truncate` whose content overflows it. */
function isCardTextCut(card: Element | null | undefined): boolean {
  if (!card) return false;
  return [...card.querySelectorAll<HTMLElement>('[data-slot="text"][data-clamp]')].some(
    (text) => text.scrollHeight > text.clientHeight + 1 || text.scrollWidth > text.clientWidth + 1,
  );
}
/** A touch held on a card: where it started and the timer that opens the card's tooltip. */
interface ICardPress {
  x: number;
  y: number;
  timer: ReturnType<typeof setTimeout>;
}
/**
 * The open card tooltip on a read-only board, at most one at a time. Hover and keyboard focus open it through the
 * tooltip itself; a touch long-press opens it here and swallows the click that ends the press, so the card does not
 * activate. A card whose text all fits never opens one.
 */
function useCardTooltips() {
  const boardRef = useRef<HTMLDivElement>(null);
  const [openId, setOpenId] = useState<string>();
  const press = useRef<ICardPress | null>(null);
  const isPressOpened = useRef(false);
  const cancelPress = (): void => {
    if (press.current) clearTimeout(press.current.timer);
    press.current = null;
  };
  useEffect(() => cancelPress, []);
  const isCut = (id: string): boolean =>
    isCardTextCut(boardRef.current?.querySelector(`[data-kanban-card="${CSS.escape(id)}"]`));
  return {
    boardRef,
    openId,
    onOpenChange: (id: string, open: boolean): void => {
      if (open) {
        if (isCut(id)) setOpenId(id);
        return;
      }
      setOpenId((current) => (current === id ? undefined : current));
    },
    getPressProps: (id: string) => ({
      onPointerDown: (event: PointerEvent<HTMLDivElement>): void => {
        cancelPress();
        isPressOpened.current = false;
        if (event.pointerType !== "touch") return;
        const timer = setTimeout(() => {
          press.current = null;
          if (!isCut(id)) return;
          isPressOpened.current = true;
          setOpenId(id);
        }, LONG_PRESS_MS);
        press.current = { x: event.clientX, y: event.clientY, timer };
      },
      onPointerMove: (event: PointerEvent<HTMLDivElement>): void => {
        const start = press.current;
        if (start && Math.hypot(event.clientX - start.x, event.clientY - start.y) > LONG_PRESS_SLOP) cancelPress();
      },
      onPointerUp: cancelPress,
      onPointerCancel: cancelPress,
      onClickCapture: (event: MouseEvent<HTMLDivElement>): void => {
        if (!isPressOpened.current) return;
        isPressOpened.current = false;
        event.preventDefault();
        event.stopPropagation();
      },
      // The browser's own long-press menu, such as a link's, would cover the tooltip.
      onContextMenu: (event: MouseEvent<HTMLDivElement>): void => {
        if (press.current || isPressOpened.current) event.preventDefault();
      },
    }),
  };
}
function ReadOnlyKanban<T extends KanbanItem>({
  label,
  columns,
  items,
  renderItem,
  emptyLabel,
  density,
  describeItem,
  fill = false,
  itemTooltip,
}: KanbanProps<T>): ReactElement {
  const cards = columns.map((column) => items.filter((item) => item.columnId === column.id));
  const getDescription = useCardDescriptions(describeItem);
  const tooltips = useCardTooltips();
  const [currentId, setCurrentId] = useState<string>();
  // The board is one Tab stop: the card last focused, or the first card while that one is gone.
  const tabStopId = items.some((item) => item.id === currentId) ? currentId : cards.flat()[0]?.id;
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>, item: T): void => {
    if (event.target !== event.currentTarget || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)
      return;
    if (event.key === "Enter") {
      event.preventDefault();
      event.currentTarget.querySelector<HTMLElement>("a[href], button:not(:disabled)")?.click();
      return;
    }
    const next = getNextCard(cards, item, event.key);
    if (!next) return;
    event.preventDefault();
    const board = event.currentTarget.closest("[data-kanban-board]");
    board?.querySelector<HTMLElement>(`[data-kanban-card="${CSS.escape(next.id)}"]`)?.focus();
  };
  return (
    <div
      ref={tooltips.boardRef}
      role="region"
      aria-label={label}
      data-density={density}
      data-kanban-board=""
      data-fill={fill ? "" : undefined}
      className={cn(boardClassName, fill && fillClassName)}
    >
      <div className={cn(readOnlyGridClassName, fill && fillGridClassName)}>
        {columns.map((column, columnIndex) => {
          const list = cards[columnIndex]!;
          return (
            <section
              key={column.id}
              aria-label={column.label}
              data-scroll="none"
              className={cn(readOnlyColumnClassName, !fill && readOnlyEndClassName)}
            >
              <ColumnHeader
                label={column.label}
                count={list.length}
                className={fill ? stickyReadOnlyHeaderClassName : undefined}
              />
              <ol className="grid gap-2">
                {list.map((item, index) => {
                  const description = getDescription(item, `${columnIndex}-${index}`);
                  const content = renderItem ? renderItem(item) : <h3 className="font-medium">{item.title}</h3>;
                  const cardProps = {
                    role: "group",
                    "aria-label": item.title,
                    "aria-describedby": description.describedBy,
                    tabIndex: item.id === tabStopId ? 0 : -1,
                    "data-kanban-card": item.id,
                    "data-scroll": "none",
                    // A long-press shows the tooltip, so touch devices keep the browser's callout and selection off it.
                    className: cn(
                      readOnlyCardClassName,
                      itemTooltip && "[-webkit-touch-callout:none] pointer-coarse:select-none",
                    ),
                    onFocus: () => setCurrentId(item.id),
                    onKeyDown: (event: KeyboardEvent<HTMLDivElement>) => onKeyDown(event, item),
                    ...(itemTooltip ? tooltips.getPressProps(item.id) : {}),
                  };
                  return (
                    <li key={item.id}>
                      {itemTooltip ? (
                        <Tooltip
                          open={tooltips.openId === item.id}
                          onOpenChange={(open) => tooltips.onOpenChange(item.id, open)}
                        >
                          <TooltipTrigger render={<div {...cardProps} />}>{content}</TooltipTrigger>
                          <TooltipContent>{itemTooltip(item)}</TooltipContent>
                        </Tooltip>
                      ) : (
                        <div {...cardProps}>{content}</div>
                      )}
                      {description.element}
                    </li>
                  );
                })}
              </ol>
              {!list.length && <EmptyColumn>{emptyLabel}</EmptyColumn>}
            </section>
          );
        })}
      </div>
    </div>
  );
}
function Kanban<T extends KanbanItem>(props: KanbanProps<T>): ReactElement {
  const {
    label,
    columns,
    items,
    onItemsChange,
    renderItem,
    canMove,
    disabled,
    emptyLabel = "No items",
    density,
    describeItem,
    fill = false,
  } = props;
  const boardId = useId();
  const getDescription = useCardDescriptions(describeItem);
  if (!onItemsChange) return <ReadOnlyKanban {...props} emptyLabel={emptyLabel} />;
  const type = `application/x-kanban-${boardId.replaceAll(":", "").toLowerCase()}`;
  const canDropInto = (data: unknown, columnId: string): boolean =>
    typeof data === "string" &&
    !disabled &&
    items.some((item) => item.id === data && (!canMove || canMove(item, columnId)));
  const move = (id: string, columnId: string, beforeId?: string): void => {
    const item = items.find((candidate) => candidate.id === id);
    if (
      !item ||
      disabled ||
      !columns.some((column) => column.id === columnId) ||
      (canMove && !canMove(item, columnId)) ||
      id === beforeId
    )
      return;
    const remaining = items.filter((candidate) => candidate.id !== id);
    const index = beforeId ? remaining.findIndex((candidate) => candidate.id === beforeId) : remaining.length;
    remaining.splice(index < 0 ? remaining.length : index, 0, { ...item, columnId });
    onItemsChange(remaining);
  };
  return (
    <DragDropProvider>
      <div
        role="region"
        aria-label={label}
        data-density={density}
        data-fill={fill ? "" : undefined}
        className={cn(boardClassName, fill && fillClassName)}
      >
        <div className={cn(gridClassName, fill && fillGridClassName)}>
          {columns.map((column, columnIndex) => {
            const cards = items.filter((item) => item.columnId === column.id);
            return (
              <DropTarget
                key={column.id}
                accept={[type]}
                canDrop={(item) => canDropInto(item.data, column.id)}
                onDrop={(item) => {
                  if (typeof item.data === "string") move(item.data, column.id);
                }}
                render={<section aria-label={column.label} data-scroll="none" />}
                className={columnClassName}
              >
                <ColumnHeader
                  label={column.label}
                  count={cards.length}
                  className={fill ? stickyPanelHeaderClassName : undefined}
                />
                <ol className="grid gap-2">
                  {cards.map((item, index) => {
                    const description = getDescription(item, `${columnIndex}-${index}`);
                    return (
                      <li key={item.id}>
                        <DropTarget
                          accept={[type]}
                          canDrop={(drag) => canDropInto(drag.data, column.id)}
                          onDrop={(drag) => {
                            if (typeof drag.data === "string") move(drag.data, column.id, item.id);
                          }}
                        >
                          <DragSource
                            type={type}
                            data={item.id}
                            labels={[item.title]}
                            disabled={disabled}
                            className={`${cardClassName} data-dragging:opacity-50`}
                            role="group"
                            aria-label={item.title}
                            aria-describedby={description.describedBy}
                            data-scroll="none"
                          >
                            <div>{renderItem ? renderItem(item) : <h3 className="font-medium">{item.title}</h3>}</div>
                            <div className="flex items-center gap-1">
                              <OptionSelect
                                aria-label={`Move ${item.title} to`}
                                size="sm"
                                value={column.id}
                                disabled={disabled}
                                onValueChange={(next) => move(item.id, next)}
                                options={columns.map((target) => ({
                                  value: target.id,
                                  label: target.label,
                                  disabled: Boolean(canMove && !canMove(item, target.id)),
                                }))}
                              />
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon-sm"
                                aria-label={`Move ${item.title} up`}
                                disabled={disabled || index === 0}
                                onClick={() => move(item.id, column.id, cards[index - 1]?.id)}
                              >
                                <ArrowUpIcon />
                              </Button>
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon-sm"
                                aria-label={`Move ${item.title} down`}
                                disabled={disabled || index === cards.length - 1}
                                onClick={() => move(cards[index + 1]!.id, column.id, item.id)}
                              >
                                <ArrowDownIcon />
                              </Button>
                            </div>
                          </DragSource>
                        </DropTarget>
                        {description.element}
                      </li>
                    );
                  })}
                </ol>
                {!cards.length && <EmptyColumn>{emptyLabel}</EmptyColumn>}
              </DropTarget>
            );
          })}
        </div>
      </div>
    </DragDropProvider>
  );
}
export { Kanban };
export type { KanbanProps, KanbanColumn, KanbanItem };
