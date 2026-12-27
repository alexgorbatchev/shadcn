import { expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { formatPublishedAt } from "../formatPublishedAt";

test("preserves the month and year of calendar publication dates", () => {
  expect(formatPublishedAt("2026-01-01")).toBe("Jan 2026");
  expect(formatPublishedAt("2026-03-01")).toBe("Mar 2026");
});

test("formats a publication timestamp in the viewer's local time", () => {
  const timestamp = "2026-01-01T00:00:00Z";
  const localMonth = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric" });
  expect(formatPublishedAt(timestamp)).toBe(localMonth.format(new Date(timestamp)));
});

test("omits unavailable dates and falls back when the locale is invalid", () => {
  expect(formatPublishedAt(undefined)).toBeUndefined();
  expect(formatPublishedAt("2026-02-29")).toBeUndefined();
  expect(formatPublishedAt("invalid")).toBeUndefined();
  expect(formatPublishedAt("2026-01-01", "_")).toBe("Jan 2026");
});
