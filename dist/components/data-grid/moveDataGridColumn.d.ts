/**
 * Swaps `columnId` with its neighbour among `movableIds` in `order`, leaving every other column where it is.
 * Returns `order` unchanged when the column is already at that end or is not movable.
 */
export declare function moveDataGridColumn(order: readonly string[], movableIds: readonly string[], columnId: string, offset: -1 | 1): string[];
