interface IRelativeTime {
    text: string;
    /** Milliseconds until the text changes. */
    changesIn: number;
}
/**
 * Words the distance between two times. Units round down, so "1 hr ago" never describes anything under an hour old, and
 * anything within a minute, either way, is "just now".
 */
export declare function describeRelativeTime(time: number, now: number): IRelativeTime;
export {};
