import {
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type DragEvent,
  type FocusEvent,
  type HTMLAttributes,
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
import { mergeProps } from "@base-ui/react/merge-props";
import { DragDropContext } from "../drag-drop/DragDropContext.js";
import { useDragSource } from "../hooks/useDragSource.js";
import { useDropTarget } from "../hooks/useDropTarget.js";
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
/** Where a card goes: a column, and the card it goes before there, or the column's end without one. */
type KanbanMoveTarget = {
  columnId: string;
  beforeId?: string;
};
/** One move a person made: the card as it was, and where it went. */
type KanbanMove<T extends KanbanItem> = KanbanMoveTarget & {
  item: T;
};
type KanbanProps<T extends KanbanItem> = IDensityProps & {
  label: string;
  columns: readonly KanbanColumn[];
  items: readonly T[];
  /**
   * Receives the reordered items after a move, and the move itself. Omit it for a read-only board: cards cannot be
   * dragged and show no move controls, the board is one Tab stop, arrow keys move between cards and Enter activates the
   * card's first link or button. Its columns end after their last card, except with `fill`, and stacked columns show
   * their heading over their cards without a panel.
   */
  onItemsChange?: (items: T[], move: KanbanMove<T>) => void;
  renderItem?: (item: T) => ReactNode;
  canMove?: (item: T, columnId: string) => boolean;
  /**
   * With `onItemsChange`, false leaves out each card's Move to select and up and down buttons. The board then keeps the
   * read-only board's layout, Tab stop, arrow keys, Enter, `describeItem` and `itemTooltip`, and cards move by dragging
   * and by keys on the focused card: Mod+Shift+Left and Right to the neighbouring column, Alt+Up and Down within its
   * column. Focus stays on the moved card. The board speaks nothing: announce each move and refusal yourself. Give
   * people a pointer way to move that is not dragging, such as Move to… in a card menu.
   */
  moveControls?: boolean;
  /**
   * Why a card cannot go to a place, in words for the person, or nothing when it can. A drag over a refused place shows
   * the reason under that column's heading and drops nothing there; a refused key move shows it the same way. Applies
   * together with `canMove`. Only without `moveControls`.
   */
  getMoveRefusal?: (item: T, target: KanbanMoveTarget) => string | undefined;
  /**
   * Called with the reason when a key move is refused, or a drag ends over a refused place, so the consumer can
   * announce it once. The board shows the reason but does not speak it. Only without `moveControls`.
   */
  onMoveRefused?: (item: T, reason: string) => void;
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
  /**
   * Cards that just arrived, such as one the person added or one that another person moved: each plays one highlight,
   * a fade from the primary tint back to the card's own fill, when its id enters the list, and plays again only after
   * leaving the list and entering it anew. Under reduced motion the tint holds, then clears at once. The highlight is
   * visual only: announce the arrival yourself. Every card element carries its item's id as `data-kanban-card`, so a
   * card the person just added can be found and focused, which also makes it the board's Tab stop.
   */
  flashItemIds?: readonly string[];
};
// The board contains the absolutely positioned content inside it, such as the visually hidden card descriptions, so
// that content scrolls and clips with the board instead of overflowing the page around it.
const boardClassName = "@container relative overflow-x-auto scroll-p-1";
// A filling board is the scroller itself, so its sticky column headings stay in view as its cards scroll.
const fillClassName =
  "h-full min-h-0 overflow-y-auto scroll-py-3 scroll-fade-y [--scroll-fade-size:0.75rem] [--scroll-fade-reveal:1rem]";
/** How long a touch holds still on a card before its tooltip opens. */
const LONG_PRESS_MS = 500;
/** How far a touch may move, in CSS pixels, before it counts as a scroll rather than a long-press. */
const LONG_PRESS_SLOP = 10;
// A sticky heading covers the cards scrolling under it with the column's own fill: the page background under the
// panel's translucent muted layer, reaching over the panel's padding and the gap below it. Stacked editable headings
// scroll with their cards, so the previous count does not pin above the next column during keyboard navigation.
const stickyPanelHeaderClassName =
  "@3xl:sticky @3xl:top-0 @3xl:z-10 @3xl:-mx-3 @3xl:-mt-3 @3xl:-mb-3 @3xl:rounded-t-sm @3xl:bg-background @3xl:bg-linear-to-b @3xl:from-muted/30 @3xl:to-muted/30 @3xl:px-3 @3xl:pt-3 @3xl:pb-3";
// A stacked read-only column has no panel, so its sticky heading covers cards with the page background alone.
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
const readOnlyGridClassName =
  "grid gap-6 p-px @3xl:auto-cols-[minmax(14rem,1fr)] @3xl:grid-flow-col @3xl:gap-4 @3xl:p-0";
const readOnlyColumnClassName =
  "flex min-w-0 flex-col gap-3 @3xl:rounded-sm @3xl:border @3xl:border-border @3xl:bg-muted/30 @3xl:p-3";
const readOnlyEndClassName = "@3xl:self-start";
// A sticky heading stays in view only within its column, so in a filling board side-by-side columns reach the board's
// end, however far it scrolls: the row of columns is at least the board's height and every column stretches along it.
const fillGridClassName = "@3xl:min-h-full";
// A card is a control, focusable or draggable, so its outline takes the control boundary colour, which keeps 3:1
// against the column's fill in both themes.
const cardClassName = "grid gap-3 rounded-sm border border-input bg-card p-3 text-sm";
// A card that just arrived plays the `kanban-flash` highlight once (`flashItemIds`).
const flashClassName = "data-flash:kanban-flash";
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
const readOnlyCardClassName = `${cardClassName} outline-none focus-visible:border-focus focus-visible:ring-(length:--focus-extra) focus-visible:ring-focus`;
function ColumnHeader({
  label,
  count,
  className,
  refusal,
}: {
  label: string;
  count: number;
  className?: string;
  /** Why the card being moved cannot go into this column, shown under the heading while it applies. */
  refusal?: string;
}): ReactElement {
  const heading = (
    <>
      <h2 className="text-sm font-semibold">{label}</h2>
      <Badge variant="secondary" aria-label={`${label} count`}>
        {count}
      </Badge>
    </>
  );
  if (refusal === undefined)
    return <header className={cn("flex items-center justify-between gap-2", className)}>{heading}</header>;
  // Under the heading, so it stays in view with the sticky heading of a filling board while the column scrolls.
  return (
    <header className={cn("grid gap-1", className)}>
      <div className="flex items-center justify-between gap-2">{heading}</div>
      <p data-kanban-refusal="" className="text-xs text-muted-foreground">
        {refusal}
      </p>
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
/** A refused place for the card being moved: the column that shows why, and whether a drag or a key found it. */
interface IRefusal {
  itemId: string;
  columnId: string;
  reason: string;
  source: "drag" | "key";
}
/** The keys that move a focused card, for `aria-keyshortcuts` on a board whose cards move by keys. */
const MOVE_SHORTCUTS = [
  "Control+Shift+ArrowLeft",
  "Control+Shift+ArrowRight",
  "Meta+Shift+ArrowLeft",
  "Meta+Shift+ArrowRight",
  "Alt+ArrowUp",
  "Alt+ArrowDown",
].join(" ");
// Where a dragged card would land: a line in the gap above the card it would go before, or after a column's last card.
const dropBeforeClassName =
  "relative data-drop-before:before:absolute data-drop-before:before:inset-x-0 data-drop-before:before:-top-[5px] data-drop-before:before:h-0.5 data-drop-before:before:bg-primary";
const dropEndClassName = "h-0.5 bg-primary";
/** Whether moving `item` to `target` would leave it where it already is. */
function isSamePlace<T extends KanbanItem>(cards: readonly T[], item: T, target: KanbanMoveTarget): boolean {
  if (item.columnId !== target.columnId) return false;
  if (target.beforeId === item.id) return true;
  const index = cards.indexOf(item);
  return target.beforeId === undefined ? index === cards.length - 1 : cards[index + 1]?.id === target.beforeId;
}
interface IBoardDropProps {
  /** Whether a dragged card may land here, and why not when it may not. */
  getRefusal: (data: unknown) => { item?: KanbanItem; reason?: string };
  accept: string;
  onRefused: (itemId: string, reason: string) => void;
  onAccepted: () => void;
  onDrop: (itemId: string) => void;
}
/** The drag-and-drop props of a place on a board whose cards move: a column's end, or the spot before a card. */
function useBoardDrop({ getRefusal, accept, onRefused, onAccepted, onDrop }: IBoardDropProps) {
  const drag = useContext(DragDropContext);
  const target = useDropTarget({
    accept: [accept],
    canDrop: (dragged) => {
      const { item, reason } = getRefusal(dragged.data);
      return item !== undefined && reason === undefined;
    },
    onDrop: (dragged) => {
      if (typeof dragged.data === "string") onDrop(dragged.data);
    },
  });
  return {
    isOver: target.isOver,
    props: mergeProps<"div">(target.props, {
      // The drop target refuses a place silently; the board says why under the column's heading instead.
      onDragOver: (event: DragEvent<HTMLDivElement>) => {
        if (!drag?.active || drag.active.type !== accept || !event.dataTransfer.types.includes(accept)) return;
        const { item, reason } = getRefusal(drag.active.data);
        if (!item) return;
        if (reason === undefined) onAccepted();
        else onRefused(item.id, reason);
      },
    }),
  };
}
interface ICardShellProps {
  cardProps: HTMLAttributes<HTMLDivElement> & Record<`data-${string}`, string | undefined>;
  content: ReactNode;
  tooltip?: ReactNode;
  isTooltipOpen: boolean;
  onTooltipOpenChange: (open: boolean) => void;
}
/** A card's own element, inside the board's tooltip when the board has one. */
function CardShell({ cardProps, content, tooltip, isTooltipOpen, onTooltipOpenChange }: ICardShellProps): ReactElement {
  if (tooltip === undefined) return <div {...cardProps}>{content}</div>;
  return (
    <Tooltip open={isTooltipOpen} onOpenChange={onTooltipOpenChange}>
      <TooltipTrigger render={<div {...cardProps} />}>{content}</TooltipTrigger>
      <TooltipContent>{tooltip}</TooltipContent>
    </Tooltip>
  );
}
type ICardFrameProps = Omit<ICardShellProps, "cardProps"> & {
  cardProps: ICardShellProps["cardProps"];
  description?: ReactElement;
};
/** A card that is dragged, and that a dragged card may land before. */
function MovableCard({
  item,
  disabled,
  drop,
  ...frame
}: ICardFrameProps & { item: KanbanItem; disabled?: boolean; drop: IBoardDropProps }): ReactElement {
  const source = useDragSource({ type: drop.accept, data: item.id, labels: [item.title], disabled });
  const target = useBoardDrop(drop);
  return (
    <li className={dropBeforeClassName} data-drop-before={target.isOver ? "" : undefined}>
      <CardShell
        {...frame}
        cardProps={{
          ...mergeProps<"div">(frame.cardProps, source.props, target.props),
          "data-dragging": source.isDragging ? "" : undefined,
        }}
      />
      {frame.description}
    </li>
  );
}
type IColumnProps = {
  label: string;
  className: string;
  children: ReactNode;
};
/** A column a dragged card may land in, at its end. */
function MovableColumn({ label, className, children, drop }: IColumnProps & { drop: IBoardDropProps }): ReactElement {
  const target = useBoardDrop(drop);
  return (
    <section
      {...target.props}
      aria-label={label}
      data-scroll="none"
      data-over={target.isOver ? "" : undefined}
      className={className}
    >
      {children}
      {target.isOver && <div aria-hidden="true" data-kanban-drop-end="" className={dropEndClassName} />}
    </section>
  );
}
/**
 * The board read-only and, with `onItemsChange` and `moveControls={false}`, with cards that move by dragging and by
 * keys. Both are one Tab stop with arrow keys between cards. A card that leaves the page while it has focus, because a
 * move or new data put it in another column, takes focus back in its new place.
 */
function Board<T extends KanbanItem>({
  label,
  columns,
  items,
  onItemsChange,
  renderItem,
  canMove,
  getMoveRefusal,
  onMoveRefused,
  disabled,
  emptyLabel,
  density,
  describeItem,
  fill = false,
  itemTooltip,
  flashItemIds,
}: KanbanProps<T>): ReactElement {
  const isMovable = onItemsChange !== undefined;
  const cards = columns.map((column) => items.filter((item) => item.columnId === column.id));
  const getDescription = useCardDescriptions(describeItem);
  const tooltips = useCardTooltips();
  const drag = useContext(DragDropContext);
  const boardId = useId();
  const type = `application/x-kanban-${boardId.replaceAll(":", "").toLowerCase()}`;
  const [currentId, setCurrentId] = useState<string>();
  const [refusal, setRefusal] = useState<IRefusal>();
  // The card that has focus, kept while the card is out of the page so it can take focus back in its new place.
  const focusedId = useRef<string | undefined>(undefined);
  // The card a key just moved, which takes focus in its new place and may scroll there.
  const movedId = useRef<string | undefined>(undefined);
  // The board is one Tab stop: the card last focused, or the first card while that one is gone.
  const tabStopId = items.some((item) => item.id === currentId) ? currentId : cards.flat()[0]?.id;
  const findCard = (id: string) =>
    tooltips.boardRef.current?.querySelector<HTMLElement>(`[data-kanban-card="${CSS.escape(id)}"]`);
  useLayoutEffect(() => {
    const moved = movedId.current;
    movedId.current = undefined;
    const id = moved ?? focusedId.current;
    if (!id) return;
    const card = findCard(id);
    // Only when nothing else has focus: a card never takes focus from another control.
    if (!card || card === document.activeElement) return;
    if (document.activeElement && document.activeElement !== document.body) return;
    card.focus({ preventScroll: true });
    card.scrollIntoView({ block: "nearest", inline: "nearest" });
  });
  const dragging = drag?.active;
  // What the end of a drag reads: the refusal it ended over, the cards and the callback as they are then.
  const latest = useRef({ refusal, items, onMoveRefused });
  latest.current = { refusal, items, onMoveRefused };
  // A drag that ends over a refused place drops nothing; the consumer hears why once.
  useEffect(() => {
    if (dragging) return;
    const { refusal: ended, items: current, onMoveRefused: report } = latest.current;
    if (ended?.source !== "drag") return;
    setRefusal(undefined);
    const item = current.find((candidate) => candidate.id === ended.itemId);
    if (item) report?.(item, ended.reason);
  }, [dragging]);
  const getRefusal = (item: T, target: KanbanMoveTarget): string | undefined => {
    const reason = getMoveRefusal?.(item, target);
    if (reason !== undefined) return reason;
    if (canMove && !canMove(item, target.columnId)) {
      const column = columns.find((candidate) => candidate.id === target.columnId);
      return `${item.title} can't move to ${column?.label ?? target.columnId}`;
    }
    return undefined;
  };
  const apply = (item: T, target: KanbanMoveTarget): void => {
    if (!onItemsChange || disabled) return;
    const remaining = items.filter((candidate) => candidate.id !== item.id);
    const index = target.beforeId
      ? remaining.findIndex((candidate) => candidate.id === target.beforeId)
      : remaining.length;
    remaining.splice(index < 0 ? remaining.length : index, 0, { ...item, columnId: target.columnId });
    onItemsChange(remaining, { item, ...target });
  };
  const moveByKey = (item: T, target: KanbanMoveTarget): void => {
    const reason = getRefusal(item, target);
    if (reason !== undefined) {
      setRefusal({ itemId: item.id, columnId: target.columnId, reason, source: "key" });
      onMoveRefused?.(item, reason);
      return;
    }
    setRefusal(undefined);
    if (disabled) return;
    movedId.current = item.id;
    apply(item, target);
  };
  const getDrop = (target: KanbanMoveTarget): IBoardDropProps => ({
    accept: type,
    getRefusal: (data) => {
      const item = items.find((candidate) => candidate.id === data);
      if (!item || disabled) return {};
      // Landing where it already is is no move, and no refusal either.
      if (isSamePlace(cards[columns.findIndex((column) => column.id === item.columnId)] ?? [], item, target))
        return { item };
      return { item, reason: getRefusal(item, target) };
    },
    onRefused: (itemId, reason) =>
      setRefusal((current) =>
        current?.source === "drag" && current.itemId === itemId && current.columnId === target.columnId
          ? current
          : { itemId, columnId: target.columnId, reason, source: "drag" },
      ),
    onAccepted: () => setRefusal((current) => (current?.source === "drag" ? undefined : current)),
    onDrop: (itemId) => {
      setRefusal(undefined);
      const item = items.find((candidate) => candidate.id === itemId);
      if (!item) return;
      const columnCards = cards[columns.findIndex((column) => column.id === item.columnId)] ?? [];
      if (!isSamePlace(columnCards, item, target)) apply(item, target);
    },
  });
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>, item: T, columnIndex: number): void => {
    if (event.target !== event.currentTarget) return;
    const list = cards[columnIndex]!;
    if (isMovable) {
      const isMod = event.metaKey || event.ctrlKey;
      if (isMod && event.shiftKey && !event.altKey && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
        event.preventDefault();
        const column = columns[columnIndex + (event.key === "ArrowRight" ? 1 : -1)];
        if (column) moveByKey(item, { columnId: column.id });
        return;
      }
      if (event.altKey && !isMod && !event.shiftKey && (event.key === "ArrowUp" || event.key === "ArrowDown")) {
        event.preventDefault();
        const index = list.indexOf(item);
        const columnId = columns[columnIndex]!.id;
        if (event.key === "ArrowUp" && index > 0) moveByKey(item, { columnId, beforeId: list[index - 1]!.id });
        if (event.key === "ArrowDown" && index < list.length - 1)
          moveByKey(item, { columnId, beforeId: list[index + 2]?.id });
        return;
      }
    }
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (refusal?.source === "key") setRefusal(undefined);
    if (event.key === "Enter") {
      event.preventDefault();
      event.currentTarget.querySelector<HTMLElement>("a[href], button:not(:disabled)")?.click();
      return;
    }
    const next = getNextCard(cards, item, event.key);
    if (!next) return;
    event.preventDefault();
    findCard(next.id)?.focus();
  };
  const shownRefusal = refusal && (refusal.source === "key" || dragging) ? refusal : undefined;
  return (
    <div
      ref={tooltips.boardRef}
      role="region"
      aria-label={label}
      data-density={density}
      data-kanban-board=""
      data-fill={fill ? "" : undefined}
      className={cn(boardClassName, fill && fillClassName)}
      onDragLeave={(event) => {
        // A drag that leaves the board is over no refused place any more.
        if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget))
          setRefusal((current) => (current?.source === "drag" ? undefined : current));
      }}
      onBlur={(event) => {
        if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget))
          setRefusal((current) => (current?.source === "key" ? undefined : current));
      }}
    >
      <div className={cn(readOnlyGridClassName, fill && fillGridClassName)}>
        {columns.map((column, columnIndex) => {
          const list = cards[columnIndex]!;
          const header = (
            <ColumnHeader
              label={column.label}
              count={list.length}
              className={fill ? stickyReadOnlyHeaderClassName : undefined}
              refusal={shownRefusal?.columnId === column.id ? shownRefusal.reason : undefined}
            />
          );
          const body = (
            <>
              {header}
              <ol className="grid gap-2">
                {list.map((item, index) => {
                  const description = getDescription(item, `${columnIndex}-${index}`);
                  const content = renderItem ? renderItem(item) : <h3 className="font-medium">{item.title}</h3>;
                  const cardProps = {
                    role: "group",
                    "aria-label": item.title,
                    "aria-describedby": description.describedBy,
                    "aria-keyshortcuts": isMovable && !disabled ? MOVE_SHORTCUTS : undefined,
                    tabIndex: item.id === tabStopId ? 0 : -1,
                    "data-kanban-card": item.id,
                    "data-flash": flashItemIds?.includes(item.id) ? "" : undefined,
                    "data-scroll": "none",
                    // A long-press shows the tooltip, so touch devices keep the browser's callout and selection off it.
                    className: cn(
                      readOnlyCardClassName,
                      flashClassName,
                      isMovable && "data-dragging:opacity-50",
                      itemTooltip && "[-webkit-touch-callout:none] pointer-coarse:select-none",
                    ),
                    onFocus: () => {
                      focusedId.current = item.id;
                      setCurrentId(item.id);
                    },
                    onBlur: (event: FocusEvent<HTMLDivElement>) => {
                      const card = event.currentTarget;
                      // A card removed from the page while focused keeps its claim until it returns in its new place.
                      queueMicrotask(() => {
                        if (card.isConnected && focusedId.current === item.id) focusedId.current = undefined;
                      });
                    },
                    onKeyDown: (event: KeyboardEvent<HTMLDivElement>) => onKeyDown(event, item, columnIndex),
                    ...(itemTooltip ? tooltips.getPressProps(item.id) : {}),
                  };
                  const frame = {
                    cardProps,
                    content,
                    tooltip: itemTooltip?.(item),
                    isTooltipOpen: tooltips.openId === item.id && !dragging,
                    onTooltipOpenChange: (open: boolean) => tooltips.onOpenChange(item.id, open),
                    description: description.element,
                  };
                  if (isMovable)
                    return (
                      <MovableCard
                        key={item.id}
                        item={item}
                        disabled={disabled}
                        drop={getDrop({ columnId: column.id, beforeId: item.id })}
                        {...frame}
                      />
                    );
                  return (
                    <li key={item.id}>
                      <CardShell {...frame} />
                      {description.element}
                    </li>
                  );
                })}
              </ol>
              {!list.length && <EmptyColumn>{emptyLabel}</EmptyColumn>}
            </>
          );
          // A column cards land in reaches the end of the row of columns, so a short column takes drops below its cards.
          if (isMovable)
            return (
              <MovableColumn
                key={column.id}
                label={column.label}
                className={readOnlyColumnClassName}
                drop={getDrop({ columnId: column.id })}
              >
                {body}
              </MovableColumn>
            );
          return (
            <section
              key={column.id}
              aria-label={column.label}
              data-scroll="none"
              className={cn(readOnlyColumnClassName, !fill && readOnlyEndClassName)}
            >
              {body}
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
    moveControls = true,
  } = props;
  const boardId = useId();
  const getDescription = useCardDescriptions(describeItem);
  if (!onItemsChange) return <Board {...props} emptyLabel={emptyLabel} />;
  // The consumer announces moves and refusals, so the provider's own drag status stays silent.
  if (!moveControls)
    return (
      <DragDropProvider announce={false}>
        <Board {...props} emptyLabel={emptyLabel} />
      </DragDropProvider>
    );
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
    onItemsChange(remaining, { item, columnId, beforeId });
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
                            className={cn(cardClassName, flashClassName, "data-dragging:opacity-50")}
                            role="group"
                            aria-label={item.title}
                            aria-describedby={description.describedBy}
                            data-kanban-card={item.id}
                            data-flash={props.flashItemIds?.includes(item.id) ? "" : undefined}
                            data-scroll="none"
                          >
                            <div>{renderItem ? renderItem(item) : <h3 className="font-medium">{item.title}</h3>}</div>
                            <div
                              className={cn(
                                "flex flex-wrap items-center gap-1",
                                fill && "@max-3xl:[&_button]:scroll-mt-10",
                              )}
                            >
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
                              <span className="inline-flex gap-1">
                                <Button
                                  type="button"
                                  variant="outline"
                                  size="icon-sm"
                                  hitArea="large"
                                  aria-label={`Move ${item.title} up`}
                                  disabled={disabled || index === 0}
                                  onClick={() => move(item.id, column.id, cards[index - 1]?.id)}
                                >
                                  <ArrowUpIcon />
                                </Button>
                                <Button
                                  type="button"
                                  variant="outline"
                                  size="icon-sm"
                                  hitArea="large"
                                  aria-label={`Move ${item.title} down`}
                                  disabled={disabled || index === cards.length - 1}
                                  onClick={() => move(cards[index + 1]!.id, column.id, item.id)}
                                >
                                  <ArrowDownIcon />
                                </Button>
                              </span>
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
export type { KanbanProps, KanbanColumn, KanbanItem, KanbanMove, KanbanMoveTarget };
