import type { ComponentProps, JSX, ReactNode } from "react";
export type TimelineWhen = "past" | "now" | "future";
export interface ITimelineEvent {
    id: string;
    /** Progress state; omit it for a neutral entry, such as a planned item without a current position. */
    when?: TimelineWhen;
    time?: string;
    title: ReactNode;
    detail?: ReactNode;
    /** Supplementary content below the detail, such as badges. */
    meta?: ReactNode;
    /** Controls for this event, such as a menu button. */
    actions?: ReactNode;
    /** Annotation for the segment between this event and the next visible one, such as travel time. */
    connector?: ReactNode;
}
type TimelineProps = Omit<ComponentProps<"ol">, "children"> & {
    events: readonly ITimelineEvent[];
    /** Number of leading events to show; defaults to all of them. */
    visibleCount?: number;
    /** Span the container's width instead of the compact card width. */
    fullWidth?: boolean;
};
export declare function Timeline({ events, visibleCount, fullWidth, className, ...props }: TimelineProps): JSX.Element;
export {};
