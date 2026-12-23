import type { RelativeTimeUnit } from "./types.js";
interface IRelativeTime {
    text: string;
    /** Milliseconds until the text changes. */
    changesIn: number;
}
/**
 * Words the distance between two times, with the unit attached to the count: "5m ago", "3h ago", "in 2d". Units round
 * down, so "1h ago" never describes anything under an hour old. Anything within a minute, either way, is "just now";
 * counting to the second, anything within 5 seconds is, and the rest of the first minute reads "12s ago".
 */
export declare function describeRelativeTime(time: number, now: number, smallestUnit?: RelativeTimeUnit): IRelativeTime;
export {};
