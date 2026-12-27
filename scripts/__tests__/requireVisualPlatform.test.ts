import { expect, test } from "bun:test";
import { requireVisualPlatform } from "../requireVisualPlatform";

test("visual runs stop before they write baselines for another system", () => {
  expect(() => requireVisualPlatform("visual", "darwin")).toThrow("docs/internal/visual-regression.md");
  expect(() => requireVisualPlatform("visual", "linux")).not.toThrow();
  expect(() => requireVisualPlatform("stories", "darwin")).not.toThrow();
});
