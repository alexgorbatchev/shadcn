// src/components/reconnecting-stream/openReconnectingStream.ts
var INITIAL_RETRY_DELAY_MS = 1000;
var MAXIMUM_RETRY_DELAY_MS = 30000;
var NORMAL_CLOSURE_CODE = 1000;
var EVENT_SOURCE_CLOSED = 2;
var defaultRetryDelay = (failureCount) => Math.min(INITIAL_RETRY_DELAY_MS * 2 ** (failureCount - 1), MAXIMUM_RETRY_DELAY_MS);
function isWebSocket(source) {
  return "send" in source;
}
function isMessageEvent(event) {
  return "data" in event;
}
function closeSource(source, reason) {
  if (isWebSocket(source))
    source.close(NORMAL_CLOSURE_CODE, reason);
  else
    source.close();
}
function openReconnectingStream({
  connect,
  events,
  onOpen,
  onStateChange,
  retryDelay = defaultRetryDelay
}) {
  let source = null;
  let retryTimer = null;
  let failureCount = 0;
  let hasFailed = false;
  let isClosed = false;
  let state = "connecting";
  const changeState = (next) => {
    if (state === next)
      return;
    state = next;
    onStateChange?.(next);
  };
  const cancelRetry = () => {
    if (retryTimer !== null)
      clearTimeout(retryTimer);
    retryTimer = null;
  };
  const scheduleRetry = () => {
    source = null;
    changeState("reconnecting");
    if (isClosed || source !== null || retryTimer !== null)
      return;
    failureCount += 1;
    retryTimer = setTimeout(open, retryDelay(failureCount));
  };
  function open() {
    cancelRetry();
    const opened = connect();
    source = opened;
    const isCurrent = () => !isClosed && source === opened;
    opened.addEventListener("open", () => {
      if (!isCurrent())
        return;
      const isReconnect = hasFailed;
      hasFailed = false;
      failureCount = 0;
      changeState("open");
      if (isCurrent())
        onOpen?.({ isReconnect });
    });
    for (const [name, handle] of Object.entries(events)) {
      opened.addEventListener(name, (event) => {
        if (isCurrent() && isMessageEvent(event))
          handle(event);
      });
    }
    if (isWebSocket(opened)) {
      opened.addEventListener("close", (event) => {
        if (!isCurrent())
          return;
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
      if (!isCurrent())
        return;
      hasFailed = true;
      if (opened.readyState === EVENT_SOURCE_CLOSED)
        scheduleRetry();
      else
        changeState("reconnecting");
    });
  }
  open();
  return {
    close: (reason) => {
      isClosed = true;
      cancelRetry();
      if (source !== null)
        closeSource(source, reason);
      source = null;
    },
    retry: () => {
      if (isClosed || state === "open")
        return;
      const stale = source;
      source = null;
      if (stale !== null)
        closeSource(stale);
      failureCount = 0;
      changeState(hasFailed ? "reconnecting" : "connecting");
      if (!isClosed && source === null)
        open();
    },
    getSource: () => source
  };
}
// src/components/reconnecting-stream/hooks/useReconnectingStream.ts
import { useCallback, useEffect, useEffectEvent, useRef, useState } from "react";
function useReconnectingStream({
  url,
  events,
  connect,
  onOpen,
  retryDelay
}) {
  const streamRef = useRef(null);
  const [status, setStatus] = useState({ url, state: "connecting" });
  const connectTo = useEffectEvent((target) => connect ? connect(target) : new EventSource(target));
  const readEventNames = useEffectEvent(() => Object.keys(events));
  const handleEvent = useEffectEvent((name, event) => events[name]?.(event));
  const handleOpen = useEffectEvent((opening) => onOpen?.(opening));
  const readRetryDelay = useEffectEvent(() => retryDelay);
  useEffect(() => {
    if (url === null)
      return;
    setStatus({ url, state: "connecting" });
    const stream = openReconnectingStream({
      connect: () => connectTo(url),
      events: Object.fromEntries(readEventNames().map((name) => [name, (event) => handleEvent(name, event)])),
      onOpen: (opening) => handleOpen(opening),
      onStateChange: (state) => setStatus({ url, state }),
      retryDelay: readRetryDelay()
    });
    streamRef.current = stream;
    return () => {
      streamRef.current = null;
      stream.close();
    };
  }, [url]);
  const retry = useCallback(() => streamRef.current?.retry(), []);
  return { state: url === null ? "idle" : status.url === url ? status.state : "connecting", retry };
}
export {
  openReconnectingStream,
  useReconnectingStream
};
