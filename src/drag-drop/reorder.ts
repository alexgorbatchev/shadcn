import type { IReorderEntry, IReorderListEntry, IReorderPlace } from "./types.js";

export interface IReorderFound extends IReorderPlace {
  entry: IReorderEntry;
}

/** The item and where it is now, or undefined when no list has it. */
export function findReorderItem(lists: readonly IReorderListEntry[], itemId: string): IReorderFound | undefined {
  for (const list of lists) {
    const position = list.items.findIndex((item) => item.id === itemId);
    const entry = list.items[position];
    if (entry) return { entry, listId: list.id, position };
  }
  return undefined;
}

/** A list without the item being moved, which is what a place's position counts in. */
export function getReorderSiblings(list: IReorderListEntry, itemId: string): readonly IReorderEntry[] {
  return list.items.filter((item) => item.id !== itemId);
}

export function isSamePlace(a: IReorderPlace, b: IReorderPlace): boolean {
  return a.listId === b.listId && a.position === b.position;
}

/** The place one step up or down from another, running on into the neighbouring list, or undefined at either end. */
export function getNextPlace(
  lists: readonly IReorderListEntry[],
  itemId: string,
  place: IReorderPlace,
  step: 1 | -1,
): IReorderPlace | undefined {
  const index = lists.findIndex((list) => list.id === place.listId);
  const list = lists[index];
  if (!list) return undefined;
  const position = place.position + step;
  if (position >= 0 && position <= getReorderSiblings(list, itemId).length) return { listId: list.id, position };
  const neighbor = lists[index + step];
  if (!neighbor) return undefined;
  return { listId: neighbor.id, position: step === 1 ? 0 : getReorderSiblings(neighbor, itemId).length };
}

/** A place in words, such as "position 2 of 3 in Friday". */
export function describePlace(lists: readonly IReorderListEntry[], itemId: string, place: IReorderPlace): string {
  const list = lists.find((candidate) => candidate.id === place.listId);
  if (!list) return "";
  return `position ${place.position + 1} of ${getReorderSiblings(list, itemId).length + 1} in ${list.label}`;
}
