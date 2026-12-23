import type { IReconnectingStream, IReconnectingStreamOptions, StreamSource } from "./types.js";
/**
 * Opens server-sent events or a WebSocket and keeps the connection open, without React. The browser's own `EventSource`
 * retry is left to work, so the server's `retry:` interval and `Last-Event-ID` still apply; the stream takes over when
 * the browser gives up, such as after an error response, and always for a WebSocket, which has no retry.
 */
export declare function openReconnectingStream<TSource extends StreamSource>({ connect, events, onOpen, onStateChange, retryDelay, }: IReconnectingStreamOptions<TSource>): IReconnectingStream<TSource>;
