import { useId, useState, type KeyboardEvent, type ReactElement, type ReactNode } from "react";
import type { IDensityProps } from "../density/types.js";
import { DragDropProvider } from "./DragDropProvider.js";
import { DragSource } from "./DragSource.js";
import { DropTarget } from "./DropTarget.js";
import { Button } from "./Button.js";
import { Badge } from "./Badge.js";
import { OptionSelect } from "./OptionSelect.js";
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
   * Its columns end after their last card, and stacked columns show their heading over their cards without a panel.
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
};
const boardClassName = "@container overflow-x-auto";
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
  "flex min-w-0 flex-col gap-3 @3xl:self-start @3xl:rounded-sm @3xl:border @3xl:border-border @3xl:bg-muted/30 @3xl:p-3";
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
function ColumnHeader({ label, count }: { label: string; count: number }): ReactElement {
  return (
    <header className="flex items-center justify-between gap-2">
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
function ReadOnlyKanban<T extends KanbanItem>({
  label,
  columns,
  items,
  renderItem,
  emptyLabel,
  density,
  describeItem,
}: KanbanProps<T>): ReactElement {
  const cards = columns.map((column) => items.filter((item) => item.columnId === column.id));
  const getDescription = useCardDescriptions(describeItem);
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
    <div role="region" aria-label={label} data-density={density} data-kanban-board="" className={boardClassName}>
      <div className={readOnlyGridClassName}>
        {columns.map((column, columnIndex) => {
          const list = cards[columnIndex]!;
          return (
            <section key={column.id} aria-label={column.label} data-scroll="none" className={readOnlyColumnClassName}>
              <ColumnHeader label={column.label} count={list.length} />
              <ol className="grid gap-2">
                {list.map((item, index) => {
                  const description = getDescription(item, `${columnIndex}-${index}`);
                  return (
                    <li key={item.id}>
                      <div
                        role="group"
                        aria-label={item.title}
                        aria-describedby={description.describedBy}
                        tabIndex={item.id === tabStopId ? 0 : -1}
                        data-kanban-card={item.id}
                        data-scroll="none"
                        className={readOnlyCardClassName}
                        onFocus={() => setCurrentId(item.id)}
                        onKeyDown={(event) => onKeyDown(event, item)}
                      >
                        {renderItem ? renderItem(item) : <h3 className="font-medium">{item.title}</h3>}
                      </div>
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
      <div role="region" aria-label={label} data-density={density} className={boardClassName}>
        <div className={gridClassName}>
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
                <ColumnHeader label={column.label} count={cards.length} />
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
