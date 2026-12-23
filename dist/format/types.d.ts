/** A point in time: a `Date`, epoch milliseconds, or a string `Date` can parse, such as an ISO timestamp. */
export type TimeValue = Date | number | string;
/** The smallest unit a relative time counts in. */
export type RelativeTimeUnit = "second" | "minute";
export type RelativeTimeOptions = {
    /** The time the value is relative to; the current time by default. */
    now?: TimeValue;
    /**
     * `minute` (the default) reads "just now" for anything within a minute. `second` counts the first minute too, as
     * "12s ago", and reads "just now" only within 5 seconds; use it where the time is a few seconds old, such as a save.
     */
    smallestUnit?: RelativeTimeUnit;
};
/** `short` reads "1 hr 5 min", `narrow` reads "1h 5m", and `clock` reads "1:05:00". */
export type DurationStyle = "short" | "narrow" | "clock";
export type DurationOptions = {
    style?: DurationStyle;
    /**
     * The smallest unit `short` and `narrow` show. A shorter duration reads "< 1 min". `clock` always shows seconds.
     */
    smallestUnit?: "second" | "minute";
};
export type ByteOptions = {
    /**
     * `decimal` (the default) counts in thousands and reads "1.5 MB", as disks and downloads are labelled. `binary` counts
     * in 1024s and reads "1.4 MiB", as memory is.
     */
    system?: "decimal" | "binary";
};
