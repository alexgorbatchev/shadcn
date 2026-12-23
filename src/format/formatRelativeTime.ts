import { describeRelativeTime } from "./describeRelativeTime.js";
import { parseTime } from "./parseTime.js";
import type { RelativeTimeOptions, TimeValue } from "./types.js";

/**
 * How long ago or until a time, such as "just now", "5m ago", "3h ago" or "in 2d". `smallestUnit: "second"` also counts
 * the first minute, as "12s ago". Returns an empty string for a value that is not a time. `RelativeTime` shows the same
 * words and keeps them current.
 */
export function formatRelativeTime(
  value: TimeValue,
  { now = Date.now(), smallestUnit }: RelativeTimeOptions = {},
): string {
  const time = parseTime(value);
  const reference = parseTime(now);
  return time === undefined || reference === undefined ? "" : describeRelativeTime(time, reference, smallestUnit).text;
}
