import { useContext, useEffect, useRef, type ComponentProps, type JSX, type ReactNode } from "react";
import { findReorderItem } from "../../../drag-drop/reorder.js";
import { ReorderContext } from "../../../drag-drop/ReorderContext.js";
import { AnalyticsButton } from "../../analytics/AnalyticsButton.js";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion.js";
import { cn } from "../../../utils/cn.js";
import { ReorderHandle } from "../../ReorderHandle.js";
import { ReorderItem } from "../../ReorderItem.js";
import { paper } from "./constants.js";
import { take } from "../utils/range.js";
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
// Content above the selection control lets presses through to it, except on the event's own controls. A disabled one
// takes the press too, so that pressing it never selects the event.
const RAISED =
  "pointer-events-none relative z-1 [&_:is(a,button,input,select,textarea,label,summary,[role=button])]:pointer-events-auto!";
export function Timeline({
  events,
  visibleCount = events.length,
  fullWidth = false,
  selectedId,
  highlightedId,
  onSelect,
  onFocusedEventChange,
  reveal,
  className,
  ...props
}: TimelineProps): JSX.Element {
  const shown = take(events, visibleCount);
  const reorder = useContext(ReorderContext);
  const isReorderable = (id: string) => reorder !== null && findReorderItem(reorder.lists, id) !== undefined;
  const hasTime = shown.some((event) => event.time !== undefined);
  const itemsRef = useRef(new Map<string, HTMLElement>());
  const revealedRef = useRef(reveal);
  const reducedMotion = usePrefersReducedMotion();
  useEffect(() => {
    if (reveal === revealedRef.current) return;
    revealedRef.current = reveal;
    if (!reveal) return;
    itemsRef.current
      .get(reveal.id)
      ?.scrollIntoView({ block: "nearest", behavior: reducedMotion ? "instant" : "smooth" });
  }, [reveal, reducedMotion]);
  return (
    <ol
      data-testid="Timeline"
      data-slot="timeline"
      className={cn(
        paper,
        "grid w-full gap-x-2 rounded-md p-panel-sm",
        hasTime
          ? "grid-cols-[1rem_minmax(0,1fr)] sm:grid-cols-[auto_1rem_minmax(0,1fr)]"
          : "grid-cols-[1rem_minmax(0,1fr)]",
        !fullWidth && "max-w-sm",
        className,
      )}
      {...props}
    >
      {shown.map((event, i) => {
        const isLast = i === shown.length - 1;
        const isSelectable = onSelect !== undefined && event.selectionLabel !== undefined;
        const isSelected = event.id === selectedId;
        const isHighlighted = event.id === highlightedId;
        return (
          <ReorderItem
            key={event.id}
            itemId={event.id}
            render={<li />}
            ref={(item) => {
              if (item) itemsRef.current.set(event.id, item);
              return () => {
                itemsRef.current.delete(event.id);
              };
            }}
            aria-current={event.when === "now" ? "step" : undefined}
            data-selected={isSelected || undefined}
            data-highlighted={isHighlighted || undefined}
            // A touch has no hover to end, so it would leave the event highlighted.
            onPointerEnter={
              isSelectable ? (enter) => enter.pointerType !== "touch" && onFocusedEventChange?.(event.id) : undefined
            }
            onPointerLeave={
              isSelectable ? (leave) => leave.pointerType !== "touch" && onFocusedEventChange?.(null) : undefined
            }
            // A press focuses the control too, but only keyboard focus moves the reader's place.
            onFocus={
              isSelectable
                ? (focus) => focus.target.matches(":focus-visible") && onFocusedEventChange?.(event.id)
                : undefined
            }
            onBlur={
              isSelectable
                ? (blur) => !blur.currentTarget.contains(blur.relatedTarget) && onFocusedEventChange?.(null)
                : undefined
            }
            className="group/event fade-in slide-in-from-left-1 animate-in fill-mode-both relative col-span-full grid grid-cols-subgrid scroll-my-2 duration-300"
          >
            {isSelectable && (
              // Covers the whole event; the event's own controls sit above it as their own targets.
              <AnalyticsButton
                component="Timeline"
                type="button"
                data-slot="timeline-select"
                aria-label={event.selectionLabel}
                aria-pressed={isSelected}
                onClick={() => onSelect(event.id)}
                className={cn(
                  "absolute -inset-x-1.5 -top-1.5 cursor-pointer rounded-sm border border-transparent outline-none transition-colors hover:bg-muted/60 focus-visible:border-focus focus-visible:ring-(length:--focus-extra) focus-visible:ring-focus group-data-highlighted/event:bg-muted/60 aria-pressed:border-primary aria-pressed:bg-primary/10 aria-pressed:focus-visible:ring-(length:--focus-line) motion-reduce:transition-none",
                  isLast ? "-bottom-1.5" : "bottom-1.5",
                )}
              />
            )}
            {hasTime && (
              // On a phone the time sits above the title, so it takes no width from the event.
              <span
                className={cn(
                  "col-start-2 row-start-1 text-base whitespace-nowrap sm:col-start-1 sm:text-end",
                  isSelectable && RAISED,
                )}
              >
                <span className="text-sm text-muted-foreground tabular-nums">{event.time}</span>
              </span>
            )}

            <span
              aria-hidden="true"
              className={cn(
                "col-start-1 row-start-1 flex flex-col items-center",
                isSelectable && RAISED,
                hasTime && "row-span-2 sm:col-start-2 sm:row-span-1",
              )}
            >
              <span
                className={cn(
                  "mt-[calc((1lh-0.5rem)/2)] size-2 shrink-0 rounded-full text-base",
                  event.when === "now" && "bg-primary ring-4 ring-primary/15 forced-colors:bg-[Highlight]",
                  event.when === "past" && "bg-muted-foreground forced-colors:bg-[CanvasText]",
                  event.when === "future" && "border-muted-foreground border bg-transparent",
                  event.when === undefined && "bg-foreground forced-colors:bg-[CanvasText]",
                )}
              />
              {!isLast && (
                <span
                  className={cn("w-px flex-1", event.when === "future" ? "bg-foreground/[0.08]" : "bg-foreground/15")}
                />
              )}
            </span>

            <div
              className={cn(
                "col-start-2 flex min-w-0 items-start gap-2",
                hasTime ? "row-start-2 sm:col-start-3 sm:row-start-1" : "row-start-1",
                !isLast && "pb-3",
                isSelectable && RAISED,
              )}
            >
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <div
                  className={cn(
                    "text-base break-words",
                    event.when === "future" ? "text-foreground/85" : "text-foreground",
                    event.when === "now" && "font-medium",
                  )}
                >
                  {event.title}
                </div>
                {event.detail !== undefined && (
                  <div className="text-muted-foreground text-sm leading-relaxed break-words">{event.detail}</div>
                )}
                {event.meta !== undefined && (
                  <div data-slot="timeline-meta" className="flex flex-wrap items-center gap-control-gap pt-1">
                    {event.meta}
                  </div>
                )}
                {!isLast && event.connector !== undefined && (
                  <div
                    data-slot="timeline-connector"
                    className="text-muted-foreground flex flex-wrap items-center gap-1.5 pt-2 text-xs break-words"
                  >
                    {event.connector}
                  </div>
                )}
              </div>
              {(event.actions !== undefined || isReorderable(event.id)) && (
                <div data-slot="timeline-actions" className="flex shrink-0 items-center gap-control-gap">
                  <ReorderHandle itemId={event.id} />
                  {event.actions}
                </div>
              )}
            </div>
          </ReorderItem>
        );
      })}
    </ol>
  );
}
