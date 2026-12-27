import { describe, expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { describeRelativeTime } from "../describeRelativeTime.js";
import { formatRelativeTime } from "../formatRelativeTime.js";
import type { RelativeTimeUnit } from "../types.js";

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
const now = Date.UTC(2026, 2, 4, 12);

const distances: [distance: number, past: string, future: string][] = [
  [0, "just now", "just now"],
  [MINUTE - 1, "just now", "just now"],
  [MINUTE, "1m ago", "in 1m"],
  [HOUR - 1, "59m ago", "in 59m"],
  [HOUR, "1h ago", "in 1h"],
  [2 * HOUR - 1, "1h ago", "in 1h"],
  [DAY - 1, "23h ago", "in 23h"],
  [DAY, "1d ago", "in 1d"],
  [13 * DAY, "13d ago", "in 13d"],
  [14 * DAY, "2w ago", "in 2w"],
  [59 * DAY, "8w ago", "in 8w"],
  [60 * DAY, "2mo ago", "in 2mo"],
  [364 * DAY, "12mo ago", "in 12mo"],
  [365 * DAY, "1y ago", "in 1y"],
  [800 * DAY, "2y ago", "in 2y"],
];

const secondDistances: [distance: number, past: string, future: string][] = [
  [0, "just now", "just now"],
  [5 * SECOND - 1, "just now", "just now"],
  [5 * SECOND, "5s ago", "in 5s"],
  [MINUTE - 1, "59s ago", "in 59s"],
  [MINUTE, "1m ago", "in 1m"],
  [DAY, "1d ago", "in 1d"],
];

test.each(distances)("words a distance of %i ms", (distance, past, future) => {
  expect(formatRelativeTime(now - distance, { now })).toBe(past);
  expect(formatRelativeTime(now + distance, { now })).toBe(future);
});

test.each(secondDistances)("counts seconds when asked, for a distance of %i ms", (distance, past, future) => {
  expect(formatRelativeTime(now - distance, { now, smallestUnit: "second" })).toBe(past);
  expect(formatRelativeTime(now + distance, { now, smallestUnit: "second" })).toBe(future);
});

test("accepts dates and ISO strings, and is relative to the current time by default", () => {
  expect(formatRelativeTime(new Date(now - HOUR), { now: new Date(now) })).toBe("1h ago");
  expect(formatRelativeTime("2026-03-04T11:00:00Z", { now: "2026-03-04T12:00:00Z" })).toBe("1h ago");
  expect(formatRelativeTime(Date.now())).toBe("just now");
});

test("returns nothing for a value that is not a time", () => {
  expect(formatRelativeTime("soon", { now })).toBe("");
  expect(formatRelativeTime(now, { now: Number.NaN })).toBe("");
});

describe("the time until the text changes", () => {
  const around = (smallestUnit: RelativeTimeUnit, table: typeof distances): [RelativeTimeUnit, number][] =>
    table.flatMap(([distance]): [RelativeTimeUnit, number][] => [
      [smallestUnit, now - distance],
      [smallestUnit, now + distance],
    ]);
  const cases = [...around("minute", distances), ...around("second", secondDistances)];

  test.each(cases)("is exact counting to the %s for %i", (smallestUnit, time) => {
    const { text, changesIn } = describeRelativeTime(time, now, smallestUnit);
    expect(changesIn).toBeGreaterThan(0);
    expect(describeRelativeTime(time, now + changesIn - 1, smallestUnit).text).toBe(text);
    expect(describeRelativeTime(time, now + changesIn, smallestUnit).text).not.toBe(text);
  });
});
