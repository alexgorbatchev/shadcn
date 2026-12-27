import { act, cleanup, renderHook, waitFor } from "@testing-library/react";
import { StrictMode } from "react";
import { afterEach, expect, test, vi } from "@alexgorbatchev/bun-browser-test/runtime";
import { factory_eventSourceServer } from "../../__tests__/fixtures.js";
import { useReconnectingStream } from "../useReconnectingStream.js";

afterEach(cleanup);

test("reports the state and calls the handlers of the latest render", () => {
  const { sources, connect } = factory_eventSourceServer();
  const received: string[] = [];
  const opened = vi.fn();
  const { result, rerender } = renderHook(
    ({ prefix }) =>
      useReconnectingStream({
        url: "/api/events",
        connect,
        events: { plan: (event) => received.push(`${prefix}${String(event.data)}`) },
        onOpen: opened,
      }),
    { initialProps: { prefix: "a" } },
  );
  expect(result.current.state).toBe("connecting");
  act(() => sources[0]?.accept());
  expect(result.current.state).toBe("open");
  expect(opened).toHaveBeenCalledWith({ isReconnect: false });
  rerender({ prefix: "b" });
  act(() => sources[0]?.emit("plan", "1"));
  expect(received).toEqual(["b1"]);
  expect(sources).toHaveLength(1);
});

test("replaces the stream for another URL and closes it for none", () => {
  const { sources, connect } = factory_eventSourceServer();
  const initialProps: { url: string | null } = { url: "/one" };
  const { result, rerender, unmount } = renderHook(({ url }) => useReconnectingStream({ url, connect, events: {} }), {
    initialProps,
  });
  act(() => sources[0]?.accept());
  rerender({ url: "/two" });
  expect(result.current.state).toBe("connecting");
  expect(sources.map((source) => [source.url, source.readyState])).toEqual([
    ["/one", 2],
    ["/two", 0],
  ]);
  act(() => sources[1]?.accept());
  rerender({ url: null });
  expect(result.current.state).toBe("idle");
  expect(sources[1]?.readyState).toBe(2);
  rerender({ url: "/two" });
  expect(result.current.state).toBe("connecting");
  unmount();
  expect(sources[2]?.readyState).toBe(2);
});

test("retries on request", () => {
  const { sources, connect } = factory_eventSourceServer();
  const { result } = renderHook(() => useReconnectingStream({ url: "/api/events", connect, events: {} }));
  act(() => sources[0]?.fail(false));
  expect(result.current.state).toBe("reconnecting");
  act(() => result.current.retry());
  expect(sources).toHaveLength(2);
  act(() => sources[1]?.accept());
  expect(result.current.state).toBe("open");
});

test("keeps one stream open in strict mode", () => {
  const { sources, connect } = factory_eventSourceServer();
  const { result } = renderHook(() => useReconnectingStream({ url: "/api/events", connect, events: {} }), {
    wrapper: StrictMode,
  });
  expect(sources.map((source) => source.readyState)).toEqual([2, 0]);
  act(() => sources[1]?.accept());
  expect(result.current.state).toBe("open");
});

test("opens server-sent events itself and reconnects after the browser gives up", async () => {
  const { result, unmount } = renderHook(() =>
    // Not an event stream, so a real EventSource fails for good at the first response.
    useReconnectingStream({ url: "/package.json", events: {}, retryDelay: () => 20 }),
  );
  // The state follows a real response, which a busy machine can take more than the default second to deliver.
  await waitFor(() => expect(result.current.state).toBe("reconnecting"), { timeout: 10_000 });
  unmount();
});
