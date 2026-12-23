import type { DataGridCursorMove } from "./types.js";
/**
 * The row a cursor move lands on, in displayed order. Without a cursor, moving forward starts at the first row and
 * moving back at the last; moves stop at either end.
 */
export declare function getDataGridCursorTarget(rowIds: readonly string[], cursorRowId: string | undefined, move: DataGridCursorMove, pageSize: number): string | undefined;
