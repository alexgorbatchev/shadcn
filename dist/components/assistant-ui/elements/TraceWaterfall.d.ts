import type { JSX } from "react";
type TraceWaterfallProps = Omit<ComponentProps<"div">, "children" | "spans" | "totalMs" | "visibleCount"> & {
    spans: readonly ITraceSpan[];
    totalMs: number;
    visibleCount: number;
};
import type { ComponentProps } from "react";
export type SpanStatus = "running" | "completed" | "failed";
export interface ITraceSpan {
    id: string;
    name: string;
    depth: number;
    startMs: number;
    durationMs: number;
    status: SpanStatus;
}
export declare function TraceWaterfall({ spans, totalMs, visibleCount, className, ...props }: TraceWaterfallProps): JSX.Element;
export {};
