import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, test, vi } from "@alexgorbatchev/bun-browser-test/runtime";
import { useCopy } from "../useCopy.js";

const denied = new DOMException("Denied", "NotAllowedError");

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

test("keeps a failure until the next attempt and lets a success expire", async () => {
  vi.useFakeTimers();
  vi.spyOn(navigator.clipboard, "writeText").mockRejectedValueOnce(denied).mockResolvedValue();
  const hook = renderHook(() => useCopy({ copiedDuration: 100 }));
  await act(async () => {
    await expect(hook.result.current.copy("first")).resolves.toBe(false);
  });
  await act(async () => {
    await vi.advanceTimersByTimeAsync(10_000);
  });
  expect(hook.result.current.status).toBe("failed");
  await act(async () => {
    await expect(hook.result.current.copy("second")).resolves.toBe(true);
  });
  expect(hook.result.current.status).toBe("copied");
  await act(async () => {
    await vi.advanceTimersByTimeAsync(100);
  });
  expect(hook.result.current.status).toBe("idle");
});

test("a failure after a success is not cleared by the success's timer", async () => {
  vi.useFakeTimers();
  vi.spyOn(navigator.clipboard, "writeText").mockResolvedValueOnce().mockRejectedValue(denied);
  const hook = renderHook(() => useCopy({ copiedDuration: 100 }));
  await act(async () => {
    await hook.result.current.copy("first");
    await hook.result.current.copy("second");
  });
  await act(async () => {
    await vi.advanceTimersByTimeAsync(200);
  });
  expect(hook.result.current.status).toBe("failed");
});

test("shows the outcome of the latest attempt when an earlier one finishes last", async () => {
  const slow = Promise.withResolvers<void>();
  vi.spyOn(navigator.clipboard, "writeText").mockReturnValueOnce(slow.promise).mockResolvedValue();
  const hook = renderHook(() => useCopy());
  await act(async () => {
    const first = hook.result.current.copy("first");
    await hook.result.current.copy("second");
    slow.reject(denied);
    await first;
  });
  expect(hook.result.current.status).toBe("copied");
});
