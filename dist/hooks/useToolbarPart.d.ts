import type { IToolbarMovedItem, ToolbarOverflowPart } from "../toolbar/types.js";
interface IToolbarPart {
    /** Attributes that let the toolbar measure the part. */
    partProps: {
        "data-overflow-part"?: ToolbarOverflowPart;
        "data-overflow-id"?: string;
    };
    /** Whether the part is out of the toolbar for lack of room. */
    isMoved: boolean;
}
/** Registers a part of a toolbar that may leave it. `isPinned` keeps the part in the toolbar. */
export declare function useToolbarPart(part: ToolbarOverflowPart, isPinned?: boolean): IToolbarPart;
/** Hands a moved control to the overflow menu, again after each render, so the menu shows its current state. */
export declare function useToolbarMovedItem({ partProps, isMoved }: IToolbarPart, item: IToolbarMovedItem): void;
export {};
