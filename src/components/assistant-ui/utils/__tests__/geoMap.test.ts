import { describe, expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { heaviestCell, isCoordinate } from "../geoMap.js";
describe("map coordinate validation", () => {
  test("accepts real points and inclusive geographic bounds", () => {
    expect(isCoordinate(51.5, -0.12)).toBe(true);
    expect(isCoordinate(-90, -180)).toBe(true);
    expect(isCoordinate(90, 180)).toBe(true);
  });
  test("rejects nonfinite and out of range points before Leaflet receives them", () => {
    expect(isCoordinate(Number.NaN, 0)).toBe(false);
    expect(isCoordinate(0, Number.POSITIVE_INFINITY)).toBe(false);
    expect(isCoordinate(90.1, 0)).toBe(false);
    expect(isCoordinate(0, -180.1)).toBe(false);
  });
});
describe("heat cells", () => {
  test("sums the weights that share a cell and returns the heaviest", () => {
    expect(
      heaviestCell(
        [
          [1, 1, 2],
          [9, 9, 3],
          [11, 1, 4],
          [-1, -1, 1],
        ],
        10,
      ),
    ).toBe(5);
  });
  test("is zero without points", () => {
    expect(heaviestCell([], 10)).toBe(0);
  });
});
