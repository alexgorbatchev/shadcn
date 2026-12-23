import { describeRelativeTime } from "./describeRelativeTime.js";
import { parseTime } from "./parseTime.js";
import type { RelativeTimeOptions, TimeValue } from "./types.js";

/**
 * How long ago or until a time, such as "just now", "5 min ago", "3 hr ago" or "in 2 days". Returns an empty string for
 * a value that is not a time. `RelativeTime` shows the same words and keeps them current.
 */
export function formatRelativeTime(value: TimeValue, { now = Date.now() }: RelativeTimeOptions = {}): string {
  const time = parseTime(value);
  const reference = parseTime(now);
  return time === undefined || reference === undefined ? "" : describeRelativeTime(time, reference).text;
}
