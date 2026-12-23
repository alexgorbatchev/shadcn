import type { ILabelValue } from "../../options/types.js";
import type { DataGridColumnFilter } from "./DataGrid.js";
/**
 * Describes a filter value in a few words: `120–128`, `≥ 120`, or `≤ 128` for a range, and the labels of the chosen
 * `options` for an options filter. Values without a matching option read as themselves. Returns an empty string for a
 * value that filters nothing.
 */
declare function describeDataGridFilter(filter: DataGridColumnFilter, value: unknown, options: readonly ILabelValue[]): string;
export { describeDataGridFilter };
