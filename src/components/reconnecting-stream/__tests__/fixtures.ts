import type { StreamSource } from "../types.js";

export class FakeEventSource extends EventTarget {
  readonly CONNECTING = 0;
  readonly OPEN = 1;
  readonly CLOSED = 2;
  readyState = 0;
  constructor(readonly url: string) {
    super();
  }
  close(): void {
    this.readyState = this.CLOSED;
  }
  accept(): void {
    this.readyState = this.OPEN;
    this.dispatchEvent(new Event("open"));
  }
  /** The browser retries by itself after a dropped connection, and gives up after an error response. */
  fail(isFinal: boolean): void {
    this.readyState = isFinal ? this.CLOSED : this.CONNECTING;
    this.dispatchEvent(new Event("error"));
  }
  emit(name: string, data: string): void {
    this.dispatchEvent(new MessageEvent(name, { data }));
  }
}

export class FakeWebSocket extends EventTarget implements WebSocket {
  readonly CONNECTING = 0;
  readonly OPEN = 1;
  readonly CLOSING = 2;
  readonly CLOSED = 3;
  readonly bufferedAmount = 0;
  readonly extensions = "";
  readonly protocol = "";
  binaryType: BinaryType = "blob";
  onclose: WebSocket["onclose"] = null;
  onerror: WebSocket["onerror"] = null;
  onmessage: WebSocket["onmessage"] = null;
  onopen: WebSocket["onopen"] = null;
  readyState: WebSocket["readyState"] = 0;
  closeCode: number | undefined;
  closeReason: string | undefined;
  readonly sent: unknown[] = [];
  constructor(readonly url: string) {
    super();
  }
  close(code?: number, reason?: string): void {
    this.readyState = this.CLOSING;
    this.closeCode = code;
    this.closeReason = reason;
  }
  send(data: unknown): void {
    this.sent.push(data);
  }
  accept(): void {
    this.readyState = this.OPEN;
    this.dispatchEvent(new Event("open"));
  }
  drop(code: number): void {
    this.readyState = this.CLOSED;
    if (code !== 1000) this.dispatchEvent(new Event("error"));
    this.dispatchEvent(new CloseEvent("close", { code }));
  }
  emit(data: string): void {
    this.dispatchEvent(new MessageEvent("message", { data }));
  }
}

/** A server the test drives: what each connection attempt opened, in order. */
export interface IFakeServer<TFake, TSource extends StreamSource> {
  sources: TFake[];
  connect: (url: string) => TSource;
  latest: () => TFake;
}

function latestOf<TFake>(sources: TFake[]): TFake {
  const source = sources.at(-1);
  if (source === undefined) throw new Error("No connection was made");
  return source;
}

export function factory_webSocketServer(): IFakeServer<FakeWebSocket, FakeWebSocket> {
  const sources: FakeWebSocket[] = [];
  return {
    sources,
    connect: (url) => {
      const source = new FakeWebSocket(url);
      sources.push(source);
      return source;
    },
    latest: () => latestOf(sources),
  };
}

export function factory_eventSourceServer(): IFakeServer<FakeEventSource, EventSource> {
  const sources: FakeEventSource[] = [];
  return {
    sources,
    connect: (url) => {
      const source = new FakeEventSource(url);
      sources.push(source);
      // EventTarget types every listener's event as Event, which EventSource narrows to MessageEvent.
      return source as unknown as EventSource;
    },
    latest: () => latestOf(sources),
  };
}
