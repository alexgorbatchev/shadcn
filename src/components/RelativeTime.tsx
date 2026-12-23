import { useEffect, useState, type ComponentProps, type ReactElement, type ReactNode } from "react";
import { describeRelativeTime } from "../format/describeRelativeTime.js";
import { parseTime } from "../format/parseTime.js";
import type { RelativeTimeUnit, TimeValue } from "../format/types.js";

/** Browsers fire a longer timer at once, so a far-off change is reached in steps. */
const LONGEST_TIMER = 2 ** 31 - 1;

type RelativeTimeProps = Omit<ComponentProps<"time">, "children" | "dateTime" | "title"> & {
  /** Null or an unreadable value shows `fallback`. */
  value: TimeValue | null | undefined;
  /** Shown when there is no time, such as "never". */
  fallback?: ReactNode;
  /** Fixes the time the text is relative to and stops it updating. */
  now?: TimeValue;
  /**
   * `second` counts the first minute, as "12s ago", and updates every second until then; `minute` (the default) reads
   * "just now" for that minute.
   */
  smallestUnit?: RelativeTimeUnit;
  /** Formats the exact time shown on hover. The reader's locale and time zone by default. */
  formatTitle?: (date: Date) => string;
};

const formatExactTime = (date: Date): string =>
  date.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });

interface IRelativeTextOptions {
  time: number;
  /** Set to stop the clock at this time. */
  fixedNow: number | undefined;
  smallestUnit: RelativeTimeUnit | undefined;
}

/** The words for a time, refreshed exactly when they change. */
function useRelativeText({ time, fixedNow, smallestUnit }: IRelativeTextOptions): string {
  const [currentTime, setCurrentTime] = useState(Date.now);
  const { text, changesIn } = describeRelativeTime(time, fixedNow ?? currentTime, smallestUnit);

  useEffect(() => {
    if (fixedNow !== undefined) return;
    // Counts from the clock rather than from this render, which a busy or background page can run late.
    const delay = currentTime + changesIn - Date.now();
    const timer = setTimeout(() => setCurrentTime(Date.now()), Math.min(delay, LONGEST_TIMER));
    return () => clearTimeout(timer);
  }, [changesIn, currentTime, fixedNow]);

  return text;
}

type RelativeTimeTextProps = ComponentProps<"time"> & IRelativeTextOptions;

function RelativeTimeText({ time, fixedNow, smallestUnit, ...props }: RelativeTimeTextProps): ReactElement {
  return (
    <time data-slot="relative-time" {...props} dateTime={new Date(time).toISOString()}>
      {useRelativeText({ time, fixedNow, smallestUnit })}
    </time>
  );
}

/**
 * How long ago or until a time, such as "5m ago" or "in 2d". Stays current while shown; the exact time is its tooltip.
 */
function RelativeTime({
  value,
  fallback = "never",
  now,
  smallestUnit,
  formatTitle = formatExactTime,
  ...props
}: RelativeTimeProps): ReactElement {
  const time = parseTime(value);
  if (time === undefined) return <>{fallback}</>;
  return (
    // A new time starts from the current clock; the last tick may be older than the new time, which would then read as
    // the future.
    <RelativeTimeText
      key={time}
      {...props}
      time={time}
      fixedNow={parseTime(now)}
      smallestUnit={smallestUnit}
      title={formatTitle(new Date(time))}
    />
  );
}

export { RelativeTime };
export type { RelativeTimeProps };
