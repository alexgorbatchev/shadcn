import type { IReorderEntry, IReorderListEntry, IReorderPlace } from "./types.js";
export interface IReorderFound extends IReorderPlace {
    entry: IReorderEntry;
}
/** The item and where it is now, or undefined when no list has it. */
export declare function findReorderItem(lists: readonly IReorderListEntry[], itemId: string): IReorderFound | undefined;
/** A list without the item being moved, which is what a place's position counts in. */
export declare function getReorderSiblings(list: IReorderListEntry, itemId: string): readonly IReorderEntry[];
export declare function isSamePlace(a: IReorderPlace, b: IReorderPlace): boolean;
/** The place one step up or down from another, running on into the neighbouring list, or undefined at either end. */
export declare function getNextPlace(lists: readonly IReorderListEntry[], itemId: string, place: IReorderPlace, step: 1 | -1): IReorderPlace | undefined;
/** A place in words, such as "position 2 of 3 in Friday". */
export declare function describePlace(lists: readonly IReorderListEntry[], itemId: string, place: IReorderPlace): string;
