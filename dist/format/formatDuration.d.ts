import type { DurationOptions } from "./types.js";
/**
 * A length of time given in milliseconds, in its two largest units: "2 d 4 hr", "1 hr 5 min", "5 min 3 sec". Rounds
 * down, so a duration never reads longer than it was. Returns an empty string for a value that is not a number, and
 * treats a negative one as zero.
 */
export declare function formatDuration(milliseconds: number, { style, smallestUnit }?: DurationOptions): string;
