import { expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { formatDuration } from "../formatDuration.js";

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

test.each([
  [0, "0 sec", "0s", "0:00"],
  [400, "< 1 sec", "< 1s", "0:00"],
  [59_999, "59 sec", "59s", "0:59"],
  [MINUTE, "1 min", "1m", "1:00"],
  [5 * MINUTE + 3 * SECOND, "5 min 3 sec", "5m 3s", "5:03"],
  [HOUR + 5 * MINUTE + 3 * SECOND, "1 hr 5 min", "1h 5m", "1:05:03"],
  [HOUR + 3 * SECOND, "1 hr", "1h", "1:00:03"],
  [2 * DAY + 4 * HOUR + 30 * MINUTE, "2 d 4 hr", "2d 4h", "52:30:00"],
  [-MINUTE, "0 sec", "0s", "0:00"],
])("formats %i ms", (milliseconds, short, narrow, clock) => {
  expect(formatDuration(milliseconds)).toBe(short);
  expect(formatDuration(milliseconds, { style: "narrow" })).toBe(narrow);
  expect(formatDuration(milliseconds, { style: "clock" })).toBe(clock);
});

test("stops at minutes when asked to", () => {
  expect(formatDuration(5 * MINUTE + 3 * SECOND, { smallestUnit: "minute" })).toBe("5 min");
  expect(formatDuration(30 * SECOND, { smallestUnit: "minute" })).toBe("< 1 min");
  expect(formatDuration(0, { smallestUnit: "minute", style: "narrow" })).toBe("0m");
});

test("returns nothing for a value that is not a number", () => {
  expect(formatDuration(Number.NaN)).toBe("");
  expect(formatDuration(Number.POSITIVE_INFINITY, { style: "clock" })).toBe("");
});
