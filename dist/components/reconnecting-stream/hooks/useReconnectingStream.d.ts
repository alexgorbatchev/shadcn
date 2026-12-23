import type { IStreamOpening, StreamEventHandlers, StreamRetryDelay, StreamSource, StreamState } from "../types.js";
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
/** Keeps a stream of server updates open while the component is mounted, reconnecting whenever it is lost. */
export declare function useReconnectingStream({ url, events, connect, onOpen, retryDelay, }: IUseReconnectingStreamOptions): IUseReconnectingStreamResult;
