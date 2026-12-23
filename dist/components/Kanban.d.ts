import { type ReactElement, type ReactNode } from "react";
import type { IDensityProps } from "../density/types.js";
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
declare function Kanban<T extends KanbanItem>(props: KanbanProps<T>): ReactElement;
export { Kanban };
export type { KanbanProps, KanbanColumn, KanbanItem, KanbanMove, KanbanMoveTarget };
