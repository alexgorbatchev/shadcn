import { describe, expect, test } from "vitest";
import { describeRelativeTime } from "../describeRelativeTime.js";
import { formatRelativeTime } from "../formatRelativeTime.js";

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
const now = Date.UTC(2026, 2, 4, 12);

const distances: [distance: number, past: string, future: string][] = [
  [0, "just now", "just now"],
  [MINUTE - 1, "just now", "just now"],
  [MINUTE, "1 min ago", "in 1 min"],
  [HOUR - 1, "59 min ago", "in 59 min"],
  [HOUR, "1 hr ago", "in 1 hr"],
  [2 * HOUR - 1, "1 hr ago", "in 1 hr"],
  [DAY - 1, "23 hr ago", "in 23 hr"],
  [DAY, "1 day ago", "in 1 day"],
  [13 * DAY, "13 days ago", "in 13 days"],
  [14 * DAY, "2 wk ago", "in 2 wk"],
  [59 * DAY, "8 wk ago", "in 8 wk"],
  [60 * DAY, "2 mo ago", "in 2 mo"],
  [364 * DAY, "12 mo ago", "in 12 mo"],
  [365 * DAY, "1 yr ago", "in 1 yr"],
  [800 * DAY, "2 yr ago", "in 2 yr"],
];

test.each(distances)("words a distance of %i ms", (distance, past, future) => {
  expect(formatRelativeTime(now - distance, { now })).toBe(past);
  expect(formatRelativeTime(now + distance, { now })).toBe(future);
});

test("accepts dates and ISO strings, and is relative to the current time by default", () => {
  expect(formatRelativeTime(new Date(now - HOUR), { now: new Date(now) })).toBe("1 hr ago");
  expect(formatRelativeTime("2026-03-04T11:00:00Z", { now: "2026-03-04T12:00:00Z" })).toBe("1 hr ago");
  expect(formatRelativeTime(Date.now())).toBe("just now");
});

test("returns nothing for a value that is not a time", () => {
  expect(formatRelativeTime("soon", { now })).toBe("");
  expect(formatRelativeTime(now, { now: Number.NaN })).toBe("");
});

describe("the time until the text changes", () => {
  const times = distances.flatMap(([distance]) => [now - distance, now + distance]);

  test.each(times)("is exact for %i", (time) => {
    const { text, changesIn } = describeRelativeTime(time, now);
    expect(changesIn).toBeGreaterThan(0);
    expect(describeRelativeTime(time, now + changesIn - 1).text).toBe(text);
    expect(describeRelativeTime(time, now + changesIn).text).not.toBe(text);
  });
});
