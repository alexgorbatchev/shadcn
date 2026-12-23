const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

interface IRelativeUnit {
  /** The shortest distance counted in this unit. */
  from: number;
  size: number;
  one: string;
  many: string;
}

const UNITS: readonly IRelativeUnit[] = [
  { from: 365 * DAY, size: 365 * DAY, one: "yr", many: "yr" },
  { from: 60 * DAY, size: 30 * DAY, one: "mo", many: "mo" },
  { from: 14 * DAY, size: 7 * DAY, one: "wk", many: "wk" },
  { from: DAY, size: DAY, one: "day", many: "days" },
  { from: HOUR, size: HOUR, one: "hr", many: "hr" },
  { from: MINUTE, size: MINUTE, one: "min", many: "min" },
];

interface IRelativeTime {
  text: string;
  /** Milliseconds until the text changes. */
  changesIn: number;
}

/**
 * Words the distance between two times. Units round down, so "1 hr ago" never describes anything under an hour old, and
 * anything within a minute, either way, is "just now".
 */
export function describeRelativeTime(time: number, now: number): IRelativeTime {
  const elapsed = now - time;
  const distance = Math.abs(elapsed);
  const isPast = elapsed >= 0;
  const unit = UNITS.find((candidate) => distance >= candidate.from);
  if (!unit) return { text: "just now", changesIn: isPast ? MINUTE - distance : distance + MINUTE };

  const count = Math.floor(distance / unit.size);
  const label = `${count} ${count === 1 ? unit.one : unit.many}`;
  if (!isPast)
    return { text: `in ${label}`, changesIn: Math.max(1, distance - Math.max(unit.from, count * unit.size) + 1) };

  const larger = UNITS[UNITS.indexOf(unit) - 1];
  const nextCount = (count + 1) * unit.size;
  return { text: `${label} ago`, changesIn: Math.min(nextCount, larger?.from ?? nextCount) - distance };
}
