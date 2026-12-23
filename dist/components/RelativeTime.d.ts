import { type ComponentProps, type ReactElement, type ReactNode } from "react";
import type { TimeValue } from "../format/types.js";
type RelativeTimeProps = Omit<ComponentProps<"time">, "children" | "dateTime" | "title"> & {
    /** Null or an unreadable value shows `fallback`. */
    value: TimeValue | null | undefined;
    /** Shown when there is no time, such as "never". */
    fallback?: ReactNode;
    /** Fixes the time the text is relative to and stops it updating. */
    now?: TimeValue;
    /** Formats the exact time shown on hover. The reader's locale and time zone by default. */
    formatTitle?: (date: Date) => string;
};
/** How long ago or until a time, such as "5 min ago". Stays current while shown; the exact time is its tooltip. */
declare function RelativeTime({ value, fallback, now, formatTitle, ...props }: RelativeTimeProps): ReactElement;
export { RelativeTime };
export type { RelativeTimeProps };
