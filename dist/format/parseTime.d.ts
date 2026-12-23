import type { TimeValue } from "./types.js";
/** The value's epoch milliseconds, or undefined for a value that is not a time. */
export declare function parseTime(value: TimeValue | null | undefined): number | undefined;
