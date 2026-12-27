import { expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { formatBytes } from "../formatBytes.js";

test.each([
  [0, "0 B", "0 B"],
  [512, "512 B", "512 B"],
  [1000, "1 kB", "1,000 B"],
  [1024, "1 kB", "1 KiB"],
  [1_500_000, "1.5 MB", "1.4 MiB"],
  [999_960, "1 MB", "976.5 KiB"],
  [25_000_000_000, "25 GB", "23.3 GiB"],
  [3e18, "3,000 PB", "2,664.5 PiB"],
  [-1, "0 B", "0 B"],
])("formats %i bytes", (bytes, decimal, binary) => {
  expect(formatBytes(bytes)).toBe(decimal);
  expect(formatBytes(bytes, { system: "binary" })).toBe(binary);
});

test("returns nothing for a value that is not a number", () => {
  expect(formatBytes(Number.NaN)).toBe("");
});
