import type { RelativeTimeUnit } from "./types.js";

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

interface IRelativeUnit {
  /** The shortest distance counted in this unit. */
  from: number;
  size: number;
  /** Written straight after the count, as in "5m". */
  label: string;
}

const MINUTE_UNITS: readonly IRelativeUnit[] = [
  { from: 365 * DAY, size: 365 * DAY, label: "y" },
  { from: 60 * DAY, size: 30 * DAY, label: "mo" },
  { from: 14 * DAY, size: 7 * DAY, label: "w" },
  { from: DAY, size: DAY, label: "d" },
  { from: HOUR, size: HOUR, label: "h" },
  { from: MINUTE, size: MINUTE, label: "m" },
];

/** Under the shortest unit a distance reads "just now". */
const JUST_NOW = { minute: MINUTE, second: 5 * SECOND };

const UNITS: Record<RelativeTimeUnit, readonly IRelativeUnit[]> = {
  minute: MINUTE_UNITS,
  second: [...MINUTE_UNITS, { from: JUST_NOW.second, size: SECOND, label: "s" }],
};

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
export function describeRelativeTime(
  time: number,
  now: number,
  smallestUnit: RelativeTimeUnit = "minute",
): IRelativeTime {
  const units = UNITS[smallestUnit];
  const elapsed = now - time;
  const distance = Math.abs(elapsed);
  const isPast = elapsed >= 0;
  const unit = units.find((candidate) => distance >= candidate.from);
  if (!unit) {
    const shortest = JUST_NOW[smallestUnit];
    return { text: "just now", changesIn: isPast ? shortest - distance : distance + shortest };
  }

  const count = Math.floor(distance / unit.size);
  const label = `${count}${unit.label}`;
  if (!isPast)
    return { text: `in ${label}`, changesIn: Math.max(1, distance - Math.max(unit.from, count * unit.size) + 1) };

  const larger = units[units.indexOf(unit) - 1];
  const nextCount = (count + 1) * unit.size;
  return { text: `${label} ago`, changesIn: Math.min(nextCount, larger?.from ?? nextCount) - distance };
}
