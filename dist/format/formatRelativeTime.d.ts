import type { RelativeTimeOptions, TimeValue } from "./types.js";
/**
 * How long ago or until a time, such as "just now", "5 min ago", "3 hr ago" or "in 2 days". Returns an empty string for
 * a value that is not a time. `RelativeTime` shows the same words and keeps them current.
 */
export declare function formatRelativeTime(value: TimeValue, { now }?: RelativeTimeOptions): string;
