import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { RelativeTime } from "../RelativeTime.js";

const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;
const start = Date.UTC(2026, 2, 4, 12);

beforeEach(() => {
  vi.useFakeTimers({ now: start });
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

const advance = (milliseconds: number): Promise<void> =>
  act(async () => {
    await vi.advanceTimersByTimeAsync(milliseconds);
  });

test("updates when the words change and not before", async () => {
  render(<RelativeTime value={start} data-testid="time" />);
  const time = screen.getByTestId("time");
  expect(time.textContent).toBe("just now");
  await advance(MINUTE - 1);
  expect(time.textContent).toBe("just now");
  await advance(1);
  expect(time.textContent).toBe("1 min ago");
  await advance(58 * MINUTE);
  expect(time.textContent).toBe("2 min ago");
  await advance(1);
  expect(time.textContent).toBe("59 min ago");
  await advance(MINUTE);
  expect(time.textContent).toBe("1 hr ago");
});

test("counts down to a time that is further away than the longest timer", async () => {
  render(<RelativeTime value={start + 400 * DAY} data-testid="time" />);
  // A browser cannot wait 35 days with one timer, so the first one ends early and changes nothing.
  await advance(30 * DAY);
  expect(screen.getByTestId("time").textContent).toBe("in 1 yr");
  await advance(10 * DAY);
  expect(screen.getByTestId("time").textContent).toBe("in 12 mo");
});

test("a new time is relative to the current clock, not to the last update", async () => {
  const view = render(<RelativeTime value={start - 3 * 60 * MINUTE} data-testid="time" />);
  await advance(30 * MINUTE);
  view.rerender(<RelativeTime value={Date.now()} data-testid="time" />);
  expect(screen.getByTestId("time").textContent).toBe("just now");
});

test("a fixed reference time never updates", async () => {
  render(<RelativeTime value={start} now={start} data-testid="time" />);
  expect(vi.getTimerCount()).toBe(0);
  await advance(DAY);
  expect(screen.getByTestId("time").textContent).toBe("just now");
});
