import { type ComponentProps, type JSX, type ReactNode } from "react";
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
    /** Names the control that selects this event, such as "Museum". An event without it cannot be selected. */
    selectionLabel?: string;
}
export interface ITimelineReveal {
    id: string;
}
type TimelineProps = Omit<ComponentProps<"ol">, "children" | "onSelect"> & {
    events: readonly ITimelineEvent[];
    /** Number of leading events to show; defaults to all of them. */
    visibleCount?: number;
    /** Span the container's width instead of the compact card width. */
    fullWidth?: boolean;
    /** The event shown as pressed. */
    selectedId?: string | null;
    /** An event marked more lightly than the selected one, such as the counterpart of a hovered map marker. */
    highlightedId?: string | null;
    /** Makes events that have a `selectionLabel` selectable by click and keyboard; their other controls keep their own action. */
    onSelect?: (id: string) => void;
    /** Reports the selectable event under the pointer or holding keyboard focus, and `null` once it is left. */
    onFocusedEventChange?: (id: string | null) => void;
    /** Scrolls an event into view each time a new object arrives, such as after a click on its map marker. */
    reveal?: ITimelineReveal | null;
};
export declare function Timeline({ events, visibleCount, fullWidth, selectedId, highlightedId, onSelect, onFocusedEventChange, reveal, className, ...props }: TimelineProps): JSX.Element;
export {};
