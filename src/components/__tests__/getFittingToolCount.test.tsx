import { expect, test } from "vitest";
import { getFittingToolCount } from "../editor/getFittingToolCount";

const metrics = { tool: 28, gap: 6, separator: 9 };
const groups = [2, 2, 2];

test("shows every tool when they fit exactly, without room for an overflow button", () => {
  // Three pairs of 62px and two 21px dividers.
  expect(getFittingToolCount(groups, { ...metrics, available: 228 })).toBe(6);
});

test("one pixel less keeps room for the overflow button, not just for the tools that remain", () => {
  expect(getFittingToolCount(groups, { ...metrics, available: 227 })).toBe(4);
});

test("breaks inside a group when only part of it fits", () => {
  // Bold, Italic, a divider, Bullet list, a divider and the overflow button.
  expect(getFittingToolCount(groups, { ...metrics, available: 160 })).toBe(3);
  expect(getFittingToolCount(groups, { ...metrics, available: 159 })).toBe(2);
});

test("keeps one tool however narrow the toolbar is", () => {
  expect(getFittingToolCount(groups, { ...metrics, available: 0 })).toBe(1);
});
