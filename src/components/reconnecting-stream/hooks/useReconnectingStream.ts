import { useCallback, useEffect, useEffectEvent, useRef, useState } from "react";
import { openReconnectingStream } from "../openReconnectingStream.js";
import type {
  IReconnectingStream,
  IStreamOpening,
  StreamEventHandlers,
  StreamRetryDelay,
  StreamSource,
  StreamState,
} from "../types.js";

export interface IUseReconnectingStreamOptions {
  /** Where to connect. Another URL closes the stream and opens a new one; `null` keeps it closed. */
  url: string | null;
  /** Handlers by event name; the names are read when a connection opens, the handlers when an event arrives. */
  events: StreamEventHandlers;
  /** Makes a connection to the URL. Opens server-sent events unless given, such as `(url) => new WebSocket(url)`. */
  connect?: ((url: string) => StreamSource) | undefined;
  /** Called on every connection. Refetch when `isReconnect` is true: updates sent meanwhile were missed. */
  onOpen?: ((opening: IStreamOpening) => void) | undefined;
  /** Waits 1 second, doubling with each failure up to 30 seconds, unless given. */
  retryDelay?: StreamRetryDelay | undefined;
}

export interface IUseReconnectingStreamResult {
  /** For `ConnectionStatus`, or to say that what is shown may be out of date. */
  state: StreamState;
  /** Connects at once instead of waiting. Does nothing while connected. */
  retry: () => void;
}

interface IStreamStatus {
  url: string | null;
  state: StreamState;
}

/** Keeps a stream of server updates open while the component is mounted, reconnecting whenever it is lost. */
export function useReconnectingStream({
  url,
  events,
  connect,
  onOpen,
  retryDelay,
}: IUseReconnectingStreamOptions): IUseReconnectingStreamResult {
  const streamRef = useRef<IReconnectingStream<StreamSource> | null>(null);
  const [status, setStatus] = useState<IStreamStatus>({ url, state: "connecting" });

  const connectTo = useEffectEvent((target: string) => (connect ? connect(target) : new EventSource(target)));
  const readEventNames = useEffectEvent(() => Object.keys(events));
  const handleEvent = useEffectEvent((name: string, event: MessageEvent<unknown>) => events[name]?.(event));
  const handleOpen = useEffectEvent((opening: IStreamOpening) => onOpen?.(opening));
  const readRetryDelay = useEffectEvent(() => retryDelay);

  useEffect(() => {
    if (url === null) return undefined;
    setStatus({ url, state: "connecting" });
    const stream = openReconnectingStream<StreamSource>({
      connect: () => connectTo(url),
      events: Object.fromEntries(
        readEventNames().map((name) => [name, (event: MessageEvent<unknown>) => handleEvent(name, event)]),
      ),
      onOpen: (opening) => handleOpen(opening),
      onStateChange: (state) => setStatus({ url, state }),
      retryDelay: readRetryDelay(),
    });
    streamRef.current = stream;
    return () => {
      streamRef.current = null;
      stream.close();
    };
  }, [url]);

  const retry = useCallback(() => streamRef.current?.retry(), []);
  // A new URL renders once before its stream opens, so the state of the previous one must not show for it.
  return { state: url === null ? "idle" : status.url === url ? status.state : "connecting", retry };
}
