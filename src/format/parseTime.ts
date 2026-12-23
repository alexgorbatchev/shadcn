import type { TimeValue } from "./types.js";

/** The value's epoch milliseconds, or undefined for a value that is not a time. */
export function parseTime(value: TimeValue | null | undefined): number | undefined {
  if (value === null || value === undefined) return undefined;
  const time = new Date(value).getTime();
  return Number.isNaN(time) ? undefined : time;
}
