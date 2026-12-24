import { expect } from "storybook/test";

/** Half a pixel of rounding is not a defect. */
const TOLERANCE = 0.5;

/** Fails when any part of `inner` lies outside `outer`. */
export async function expectInside(inner: Element, outer: Element): Promise<void> {
  const box = inner.getBoundingClientRect();
  const frame = outer.getBoundingClientRect();
  await expect(box.height).toBeGreaterThan(0);
  await expect(box.top).toBeGreaterThanOrEqual(frame.top - TOLERANCE);
  await expect(box.bottom).toBeLessThanOrEqual(frame.bottom + TOLERANCE);
  await expect(box.left).toBeGreaterThanOrEqual(frame.left - TOLERANCE);
  await expect(box.right).toBeLessThanOrEqual(frame.right + TOLERANCE);
}

/** Fails unless the elements, given in reading order, follow each other along the line without sharing a pixel. */
export async function expectInOrder(...elements: readonly Element[]): Promise<void> {
  const boxes = elements.map((element) => element.getBoundingClientRect());
  for (const [index, box] of boxes.entries()) {
    const next = boxes[index + 1];
    if (next) await expect(box.right).toBeLessThanOrEqual(next.left + TOLERANCE);
  }
}

/** Fails unless every element starts at the same x position. */
export async function expectSameStart(...elements: readonly Element[]): Promise<void> {
  const [first, ...rest] = elements.map((element) => element.getBoundingClientRect().left);
  for (const left of rest) await expect(Math.abs(left - (first ?? 0))).toBeLessThanOrEqual(TOLERANCE);
}

/** Fails unless an icon is vertically centred on a one-line text element, to within a pixel. */
export async function expectCentredOn(icon: Element, line: Element): Promise<void> {
  const box = icon.getBoundingClientRect();
  const text = line.getBoundingClientRect();
  await expect(Math.abs(box.top + box.height / 2 - (text.top + text.height / 2))).toBeLessThanOrEqual(1);
}

/** Fails unless every element ends at the same x position. */
export async function expectSameEnd(...elements: readonly Element[]): Promise<void> {
  const [first, ...rest] = elements.map((element) => element.getBoundingClientRect().right);
  for (const right of rest) await expect(Math.abs(right - (first ?? 0))).toBeLessThanOrEqual(TOLERANCE);
}
