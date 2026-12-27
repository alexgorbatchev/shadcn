import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "@alexgorbatchev/bun-browser-test/runtime";
import { RelativeTime } from "../RelativeTime.js";

const SECOND = 1000;
const MINUTE = 60 * SECOND;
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
  expect(time.textContent).toBe("1m ago");
  await advance(58 * MINUTE);
  expect(time.textContent).toBe("2m ago");
  await advance(1);
  expect(time.textContent).toBe("59m ago");
  await advance(MINUTE);
  expect(time.textContent).toBe("1h ago");
});

test("counts each second under a minute when asked to", async () => {
  render(<RelativeTime value={start} smallestUnit="second" data-testid="time" />);
  const time = screen.getByTestId("time");
  expect(time.textContent).toBe("just now");
  await advance(5 * SECOND - 1);
  expect(time.textContent).toBe("just now");
  await advance(1);
  expect(time.textContent).toBe("5s ago");
  await advance(SECOND);
  expect(time.textContent).toBe("6s ago");
});

test("counting seconds, moves to minutes after the first minute", async () => {
  render(<RelativeTime value={start - 58 * SECOND} smallestUnit="second" data-testid="time" />);
  const time = screen.getByTestId("time");
  expect(time.textContent).toBe("58s ago");
  await advance(SECOND);
  expect(time.textContent).toBe("59s ago");
  await advance(SECOND);
  expect(time.textContent).toBe("1m ago");
  await advance(MINUTE - 1);
  expect(time.textContent).toBe("1m ago");
  await advance(1);
  expect(time.textContent).toBe("2m ago");
});

test("counts down to a time that is further away than the longest timer", async () => {
  render(<RelativeTime value={start + 400 * DAY} data-testid="time" />);
  // A browser cannot wait 35 days with one timer, so the first one ends early and changes nothing.
  await advance(30 * DAY);
  expect(screen.getByTestId("time").textContent).toBe("in 1y");
  await advance(10 * DAY);
  expect(screen.getByTestId("time").textContent).toBe("in 12mo");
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
