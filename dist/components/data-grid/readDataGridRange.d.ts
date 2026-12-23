/** A range filter's bounds; `null` leaves that end open. */
type DataGridRange = readonly [min: number | null, max: number | null];
/** Reads a range filter value, treating anything other than a two-item array of finite numbers or nulls as open. */
declare function readDataGridRange(value: unknown): DataGridRange;
export { readDataGridRange };
export type { DataGridRange };
