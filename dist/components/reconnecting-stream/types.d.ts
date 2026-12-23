/** A server connection the browser opens: server-sent events or a WebSocket. */
export type StreamSource = EventSource | WebSocket;
/**
 * - `idle`: no stream is wanted.
 * - `connecting`: the first connection is being made.
 * - `open`: connected.
 * - `reconnecting`: the connection was lost or could not be made, and another is on its way.
 * - `ended`: the server closed the stream normally (WebSocket close code 1000). It stays closed until a retry.
 */
export type StreamState = "idle" | "connecting" | "open" | "reconnecting" | "ended";
export interface IStreamOpening {
    /**
     * Whether an earlier connection was lost or failed, so updates may have been missed. Refetch what the stream keeps
     * current when it is true.
     */
    isReconnect: boolean;
}
export type StreamEventHandler = (event: MessageEvent<unknown>) => void;
/** Handlers by event name. Unnamed server-sent events and every WebSocket message arrive as `message`. */
export type StreamEventHandlers = Readonly<Record<string, StreamEventHandler>>;
/** The wait in milliseconds before the next attempt, after this many failures in a row, counted from 1. */
export type StreamRetryDelay = (failureCount: number) => number;
export interface IReconnectingStreamOptions<TSource extends StreamSource> {
    /** Makes one connection. Called again for every attempt, so build the source here rather than reusing one. */
    connect: () => TSource;
    events: StreamEventHandlers;
    onOpen?: ((opening: IStreamOpening) => void) | undefined;
    /** Called when the state changes from the initial `connecting`. */
    onStateChange?: ((state: StreamState) => void) | undefined;
    /** Waits 1 second, doubling with each failure up to 30 seconds, unless given. */
    retryDelay?: StreamRetryDelay | undefined;
}
export interface IReconnectingStream<TSource extends StreamSource> {
    /** Closes the stream for good; no handler runs after it. A WebSocket server is told the reason. */
    close: (reason?: string) => void;
    /** Connects at once instead of waiting, also after the server ended the stream. Does nothing while connected. */
    retry: () => void;
    /** The current connection, such as to send over a WebSocket; `null` between connections. */
    getSource: () => TSource | null;
}
