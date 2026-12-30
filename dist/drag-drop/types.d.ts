import type { IAnalyticsProps } from "../analytics/types.js";
import type { DragEvent, HTMLAttributes, KeyboardEvent } from "react";
export interface IDragDropItem {
    type: string;
    data: unknown;
    labels: readonly string[];
}
export interface IActiveDrag extends IDragDropItem {
    sourceId: string;
}
export interface IDragOver {
    id: string;
    type: string;
    isAlt: boolean;
    effect: DataTransfer["dropEffect"];
    /** What the provider's status says while the item is over this target, such as the drop's effect. */
    announcement?: string;
}
export type IDragDropSourceContext = Pick<IDragDropContext, "active" | "start" | "end" | "movePreview">;
export interface IDragDropContext {
    active: IActiveDrag | null;
    over: IDragOver | null;
    start: (event: DragEvent<HTMLElement>, item: IActiveDrag, effect: DataTransfer["effectAllowed"]) => void;
    end: () => void;
    enter: (over: IDragOver) => void;
    leave: (id: string) => void;
    /** Shows the dragged items' labels beside a point of the viewport, for a drag the browser draws no image for. */
    movePreview: (x: number, y: number) => void;
}
export interface IDragSourceOptions extends Omit<IDragDropItem, "labels"> {
    /** The dragged items' labels, or a function that derives them when the drag starts, for a large selection. */
    labels: readonly string[] | (() => readonly string[]);
    effectAllowed?: DataTransfer["effectAllowed"];
    disabled?: boolean;
}
export interface IDragSource {
    props: Pick<HTMLAttributes<HTMLElement>, "draggable" | "onDragStart" | "onDragEnd">;
    isDragging: boolean;
}
export interface IDropTargetOptions extends IAnalyticsProps {
    accept: readonly string[];
    canDrop?: (item: IDragDropItem) => boolean;
    getDropEffect?: (item: IDragDropItem | null, event: DragEvent<HTMLElement>) => DataTransfer["dropEffect"];
    /** What the provider's status announces while an accepted item is over the target, such as "Move 3 tracks to Inbox". */
    getAnnouncement?: (item: IDragDropItem, event: DragEvent<HTMLElement>) => string | undefined;
    onDrop: (item: IDragDropItem, event: DragEvent<HTMLElement>) => void;
}
export interface IDropTarget {
    feedback: Pick<IDragOver, "type" | "isAlt" | "effect"> | null;
    type: string | null;
    props: Pick<HTMLAttributes<HTMLElement>, "onDragOver" | "onDragLeave" | "onDrop">;
    isOver: boolean;
    isAlt: boolean;
    effect: DataTransfer["dropEffect"];
}
/** One ordered list, as it is now. Item ids are unique across all lists of a `Reorder`. */
export interface IReorderListEntry {
    id: string;
    /** The list's name in announcements. */
    label: string;
    items: readonly IReorderEntry[];
}
/** One item of a list. Its label names it in announcements and in its handle's accessible name. */
export type IReorderEntry = Pick<IReorderListEntry, "id" | "label">;
/** Where an item goes: a list, and its index there once it has left its old place. */
export interface IReorderPlace {
    listId: string;
    position: number;
}
/** One finished move. The item always ends up somewhere other than where it was. */
export interface IReorderMove extends IReorderPlace {
    itemId: string;
    fromListId: string;
}
/** The move being made: by keys, the item stays picked up until it is dropped; by dragging, it follows the pointer. */
export interface IReorderActive extends IReorderPlace {
    itemId: string;
    source: "drag" | "key";
}
export interface IReorderContext {
    type: string;
    lists: readonly IReorderListEntry[];
    disabled: boolean;
    active: IReorderActive | null;
    instructionsId: string;
    /** Shows where a dragged item would land. */
    hover: (itemId: string, place: IReorderPlace) => void;
    clear: () => void;
    drop: (itemId: string, place: IReorderPlace) => void;
    onHandleKeyDown: (event: KeyboardEvent<HTMLElement>, itemId: string) => void;
    onHandleFocus: (itemId: string) => void;
    onHandleBlur: (element: HTMLElement, itemId: string) => void;
    setHandle: (itemId: string, element: HTMLElement | null) => void;
}
