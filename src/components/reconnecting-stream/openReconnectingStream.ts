import type {
  IReconnectingStream,
  IReconnectingStreamOptions,
  StreamRetryDelay,
  StreamSource,
  StreamState,
} from "./types.js";

const INITIAL_RETRY_DELAY_MS = 1_000;
const MAXIMUM_RETRY_DELAY_MS = 30_000;
const NORMAL_CLOSURE_CODE = 1_000;
// The value of `EventSource.CLOSED`, readable without the global, which a caller may have replaced.
const EVENT_SOURCE_CLOSED = 2;

const defaultRetryDelay: StreamRetryDelay = (failureCount) =>
  Math.min(INITIAL_RETRY_DELAY_MS * 2 ** (failureCount - 1), MAXIMUM_RETRY_DELAY_MS);

// Told apart by shape: a socket made by another window's constructor is not an instance of this window's `WebSocket`.
function isWebSocket(source: StreamSource): source is WebSocket {
  return "send" in source;
}

// By shape for the same reason: another window's sources dispatch that window's events.
function isMessageEvent(event: Event): event is MessageEvent<unknown> {
  return "data" in event;
}

function closeSource(source: StreamSource, reason?: string): void {
  if (isWebSocket(source)) source.close(NORMAL_CLOSURE_CODE, reason);
  else source.close();
}

/**
 * Opens server-sent events or a WebSocket and keeps the connection open, without React. The browser's own `EventSource`
 * retry is left to work, so the server's `retry:` interval and `Last-Event-ID` still apply; the stream takes over when
 * the browser gives up, such as after an error response, and always for a WebSocket, which has no retry.
 */
export function openReconnectingStream<TSource extends StreamSource>({
  connect,
  events,
  onOpen,
  onStateChange,
  retryDelay = defaultRetryDelay,
}: IReconnectingStreamOptions<TSource>): IReconnectingStream<TSource> {
  let source: TSource | null = null;
  let retryTimer: ReturnType<typeof setTimeout> | null = null;
  let failureCount = 0;
  let hasFailed = false;
  let isClosed = false;
  let state: StreamState = "connecting";

  const changeState = (next: StreamState): void => {
    if (state === next) return;
    state = next;
    onStateChange?.(next);
  };
  const cancelRetry = (): void => {
    if (retryTimer !== null) clearTimeout(retryTimer);
    retryTimer = null;
  };
  const scheduleRetry = (): void => {
    source = null;
    // A handler of this change may close or retry the stream, which settles what happens next.
    changeState("reconnecting");
    if (isClosed || source !== null || retryTimer !== null) return;
    failureCount += 1;
    retryTimer = setTimeout(open, retryDelay(failureCount));
  };

  function open(): void {
    cancelRetry();
    const opened = connect();
    source = opened;
    const isCurrent = (): boolean => !isClosed && source === opened;

    opened.addEventListener("open", () => {
      if (!isCurrent()) return;
      const isReconnect = hasFailed;
      hasFailed = false;
      failureCount = 0;
      changeState("open");
      if (isCurrent()) onOpen?.({ isReconnect });
    });
    for (const [name, handle] of Object.entries(events)) {
      opened.addEventListener(name, (event) => {
        // A socket still delivers messages between `close()` and its close event.
        if (isCurrent() && isMessageEvent(event)) handle(event);
      });
    }
    if (isWebSocket(opened)) {
      opened.addEventListener("close", (event) => {
        if (!isCurrent()) return;
        hasFailed = true;
        if (event.code === NORMAL_CLOSURE_CODE) {
          source = null;
          changeState("ended");
          return;
        }
        scheduleRetry();
      });
      return;
    }
    opened.addEventListener("error", () => {
      if (!isCurrent()) return;
      hasFailed = true;
      if (opened.readyState === EVENT_SOURCE_CLOSED) scheduleRetry();
      else changeState("reconnecting");
    });
  }

  open();

  return {
    close: (reason) => {
      isClosed = true;
      cancelRetry();
      if (source !== null) closeSource(source, reason);
      source = null;
    },
    retry: () => {
      if (isClosed || state === "open") return;
      const stale = source;
      source = null;
      if (stale !== null) closeSource(stale);
      failureCount = 0;
      changeState(hasFailed ? "reconnecting" : "connecting");
      if (!isClosed && source === null) open();
    },
    getSource: () => source,
  };
}
