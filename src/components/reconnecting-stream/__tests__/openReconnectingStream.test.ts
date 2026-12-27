import { afterEach, beforeEach, describe, expect, test, vi } from "@alexgorbatchev/bun-browser-test/runtime";
import { openReconnectingStream } from "../openReconnectingStream.js";
import type { IReconnectingStream, IStreamOpening, StreamState } from "../types.js";
import { factory_eventSourceServer, factory_webSocketServer, type FakeWebSocket } from "./fixtures.js";

beforeEach(() => void vi.useFakeTimers());
afterEach(() => void vi.useRealTimers());

describe("over a WebSocket", () => {
  const open = (handlers: { onStateChange?: (state: StreamState) => void; retryDelay?: () => number } = {}) => {
    const server = factory_webSocketServer();
    const states: StreamState[] = [];
    const openings: IStreamOpening[] = [];
    const messages: unknown[] = [];
    const stream = openReconnectingStream({
      connect: () => server.connect("ws://devbox.test/logs"),
      events: { message: (event) => messages.push(event.data) },
      onOpen: (opening) => openings.push(opening),
      retryDelay: handlers.retryDelay,
      onStateChange: (state) => {
        states.push(state);
        handlers.onStateChange?.(state);
      },
    });
    return { server, states, openings, messages, stream };
  };

  test("reopens a lost connection and reports that updates may have been missed", () => {
    const { server, states, openings, messages } = open();
    server.latest().accept();
    server.latest().emit("first");
    server.latest().drop(1006);
    expect(states).toEqual(["open", "reconnecting"]);
    vi.advanceTimersByTime(999);
    expect(server.sources).toHaveLength(1);
    vi.advanceTimersByTime(1);
    expect(server.sources).toHaveLength(2);
    server.latest().accept();
    server.latest().emit("second");
    expect(states).toEqual(["open", "reconnecting", "open"]);
    expect(openings).toEqual([{ isReconnect: false }, { isReconnect: true }]);
    expect(messages).toEqual(["first", "second"]);
  });

  test("doubles the wait up to 30 seconds and starts over once connected", () => {
    const { server } = open();
    for (const wait of [1000, 2000, 4000, 8000, 16_000, 30_000, 30_000]) {
      const count = server.sources.length;
      server.latest().drop(1006);
      vi.advanceTimersByTime(wait - 1);
      expect(server.sources).toHaveLength(count);
      vi.advanceTimersByTime(1);
      expect(server.sources).toHaveLength(count + 1);
    }
    server.latest().accept();
    const count = server.sources.length;
    server.latest().drop(1006);
    vi.advanceTimersByTime(1000);
    expect(server.sources).toHaveLength(count + 1);
  });

  test("takes the wait from the caller", () => {
    const { server } = open({ retryDelay: () => 50 });
    server.latest().drop(1006);
    vi.advanceTimersByTime(50);
    expect(server.sources).toHaveLength(2);
  });

  test("stays closed after the server ends it normally, until a retry", () => {
    const { server, states, stream } = open();
    server.latest().accept();
    server.latest().drop(1000);
    vi.advanceTimersByTime(60_000);
    expect(server.sources).toHaveLength(1);
    expect(stream.getSource()).toBeNull();
    expect(states).toEqual(["open", "ended"]);
    stream.retry();
    expect(server.sources).toHaveLength(2);
    expect(states).toEqual(["open", "ended", "reconnecting"]);
  });

  test("runs no handler after it is closed, though the socket still delivers", () => {
    const { server, states, messages, stream } = open();
    const socket = server.latest();
    socket.accept();
    stream.close("page closed");
    expect([socket.closeCode, socket.closeReason]).toEqual([1000, "page closed"]);
    socket.emit("late");
    socket.drop(1006);
    stream.retry();
    vi.advanceTimersByTime(60_000);
    expect(messages).toEqual([]);
    expect(states).toEqual(["open"]);
    expect(server.sources).toHaveLength(1);
  });

  test("can be closed by the handler that hears the connection was lost", () => {
    const opened: { stream?: IReconnectingStream<FakeWebSocket> } = {};
    const { server, stream } = open({
      onStateChange: (state) => {
        if (state === "reconnecting") opened.stream?.close();
      },
    });
    opened.stream = stream;
    server.latest().accept();
    server.latest().drop(1006);
    vi.advanceTimersByTime(60_000);
    expect(server.sources).toHaveLength(1);
    expect(vi.getTimerCount()).toBe(0);
  });

  test("retries at once instead of waiting, and leaves a working connection alone", () => {
    const { server, stream } = open();
    server.latest().accept();
    stream.retry();
    expect(server.sources).toHaveLength(1);
    server.latest().drop(1006);
    stream.retry();
    expect(server.sources).toHaveLength(2);
    server.latest().accept();
    vi.advanceTimersByTime(60_000);
    expect(server.sources).toHaveLength(2);
    expect(stream.getSource()).toBe(server.latest());
  });

  test("ignores a connection a retry replaced", () => {
    const { server, states, stream } = open();
    const slow = server.latest();
    stream.retry();
    expect(server.sources).toHaveLength(2);
    slow.accept();
    slow.drop(1006);
    expect(states).toEqual([]);
    server.latest().accept();
    expect(states).toEqual(["open"]);
  });

  // An embedded script can take the constructor from a clean iframe because the page patched its own. That window's
  // sockets and events are not instances of this window's classes.
  test("works with a socket and events from another window", () => {
    const frame = document.createElement("iframe");
    document.body.append(frame);
    try {
      const ForeignMessageEvent: unknown = Reflect.get(frame.contentWindow ?? {}, "MessageEvent");
      if (typeof ForeignMessageEvent !== "function") throw new Error("The frame has no MessageEvent");
      const { server, messages } = open();
      server.latest().accept();
      const event: unknown = Reflect.construct(ForeignMessageEvent, ["message", { data: "foreign" }]);
      expect(event).not.toBeInstanceOf(MessageEvent);
      server.latest().dispatchEvent(event as MessageEvent);
      expect(messages).toEqual(["foreign"]);
    } finally {
      frame.remove();
    }
  });
});

describe("over server-sent events", () => {
  const open = () => {
    const server = factory_eventSourceServer();
    const states: StreamState[] = [];
    const openings: IStreamOpening[] = [];
    const received: unknown[] = [];
    const stream = openReconnectingStream({
      connect: () => server.connect("/api/events"),
      events: {
        message: (event) => received.push(["message", event.data]),
        plan: (event) => received.push(["plan", event.data]),
      },
      onOpen: (opening) => openings.push(opening),
      onStateChange: (state) => states.push(state),
    });
    return { server, states, openings, received, stream };
  };

  test("delivers named and unnamed events", () => {
    const { server, received } = open();
    server.latest().accept();
    server.latest().emit("plan", "1");
    server.latest().emit("message", "2");
    server.latest().emit("other", "3");
    expect(received).toEqual([
      ["plan", "1"],
      ["message", "2"],
    ]);
  });

  test("lets the browser retry a dropped connection on the same source", () => {
    const { server, states, openings } = open();
    server.latest().accept();
    server.latest().fail(false);
    vi.advanceTimersByTime(60_000);
    expect(server.sources).toHaveLength(1);
    server.latest().accept();
    expect(states).toEqual(["open", "reconnecting", "open"]);
    expect(openings).toEqual([{ isReconnect: false }, { isReconnect: true }]);
  });

  test("takes over when the browser gives up", () => {
    const { server, states } = open();
    server.latest().fail(true);
    expect(states).toEqual(["reconnecting"]);
    vi.advanceTimersByTime(1000);
    expect(server.sources).toHaveLength(2);
  });

  test("closes the source", () => {
    const { server, stream } = open();
    stream.close();
    expect(server.latest().readyState).toBe(EventSource.CLOSED);
    expect(stream.getSource()).toBeNull();
  });
});
