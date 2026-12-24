import type { IAnalyticsProps } from "../../analytics/types.js";
import { useAnalyticsCallback } from "../../hooks/useAnalyticsCallback.js";
import {
  Calendar as NativeCalendar,
  dateFnsLocalizer,
  type CalendarProps,
  type ToolbarProps,
  type EventWrapperProps,
} from "react-big-calendar";
import { format, parse, startOfWeek, getDay } from "date-fns";
import { enUS } from "date-fns/locale";
import {
  createElement,
  isValidElement,
  useEffect,
  useRef,
  type ComponentProps,
  type PropsWithChildren,
  type ReactElement,
} from "react";
import { ArrowLeftIcon, ArrowRightIcon, CalendarDaysIcon } from "lucide-react";
import type { IDensityProps } from "../../density/types.js";
import { Button } from "../Button.js";
import { ToggleGroup, ToggleGroupItem } from "../ToggleGroup.js";
import { cn } from "../../utils/cn.js";

const eventCalendarLocalizer = dateFnsLocalizer({ format, parse, startOfWeek, getDay, locales: { "en-US": enUS } });
const VIEWS = ["month", "week", "work_week", "day", "agenda"] as const;

/** Scrolls a week too wide for its container so today, when the week holds it, follows the hours column. */
function revealToday(calendar: Element | null | undefined): void {
  const days = calendar?.querySelector(".rbc-time-content");
  const today = days?.querySelector(":scope > .rbc-day-slot.rbc-today")?.getBoundingClientRect();
  const hours = days?.querySelector(":scope > .rbc-time-gutter")?.getBoundingClientRect();
  if (!days || !today || !hours) return;
  const frame = days.getBoundingClientRect();
  const isRtl = getComputedStyle(days).direction === "rtl";
  days.scrollLeft += isRtl ? today.right - (frame.right - hours.width) : today.left - (frame.left + hours.width);
}

function EventCalendarToolbar<T extends object, R extends object>({
  label,
  view,
  views,
  onNavigate,
  onView,
  localizer,
}: ToolbarProps<T, R>): ReactElement {
  const toolbarRef = useRef<HTMLDivElement>(null);
  useEffect(() => revealToday(toolbarRef.current?.closest(".ag-event-calendar")), [view, label]);
  const names: readonly string[] = Array.isArray(views) ? views : Object.keys(views ?? {});
  return (
    <div ref={toolbarRef} className="@container/toolbar mb-3 flex flex-wrap items-center justify-between gap-2">
      <div className="flex flex-wrap gap-1">
        <Button type="button" variant="outline" size="icon-sm" onClick={() => onNavigate("PREV")}>
          <ArrowLeftIcon aria-hidden="true" className="rtl:rotate-180" />
          <span className="sr-only">{localizer.messages.previous}</span>
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={() => onNavigate("TODAY")}>
          <CalendarDaysIcon data-icon="inline-start" />
          {localizer.messages.today}
        </Button>
        <Button type="button" variant="outline" size="icon-sm" onClick={() => onNavigate("NEXT")}>
          <ArrowRightIcon aria-hidden="true" className="rtl:rotate-180" />
          <span className="sr-only">{localizer.messages.next}</span>
        </Button>
      </div>
      <h2 aria-live="polite" className="text-sm font-semibold">
        {label}
      </h2>
      <ToggleGroup
        required
        analytics={false}
        variant="outline"
        size="sm"
        spacing={1}
        value={[view]}
        aria-label="Calendar views"
        className="@max-md/toolbar:w-full"
        onValueChange={([name]) => {
          const next = VIEWS.find((candidate) => candidate === name);
          if (next) onView(next);
        }}
      >
        {VIEWS.filter((name) => names.includes(name)).map((name) => (
          <ToggleGroupItem key={name} value={name} className="@max-md/toolbar:flex-1 @max-md/toolbar:px-2">
            {localizer.messages[name] ?? name}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}
/** RBC's eventWrapper extension replaces its clickable div with a native button. */
function EventButton<T extends object>({ children }: PropsWithChildren<EventWrapperProps<T>>): ReactElement {
  if (!isValidElement<ComponentProps<"button">>(children))
    throw new Error("An event wrapper requires one event element.");
  return createElement("button", { ...children.props, type: "button" }, children.props.children);
}
type EventCalendarProps<T extends object, R extends object = object> = Omit<
  CalendarProps<T, R>,
  "className" | "style" | "popup" | "popupOffset" | "localizer"
> &
  IDensityProps & { label: string; height?: number | string; localizer?: CalendarProps<T, R>["localizer"] };
/** Import @alexgorbatchev/shadcn/event-calendar.css. Native localizer and event APIs are preserved. */
function EventCalendar<T extends object, R extends object = object>({
  analytics,
  label,
  height = 640,
  density,
  components,
  localizer = eventCalendarLocalizer,
  ...props
}: EventCalendarProps<T, R> & IAnalyticsProps): ReactElement {
  const onSelectEvent = useAnalyticsCallback("EventCalendar", analytics, { name: "ui.activate" }, props.onSelectEvent);
  const onSelectSlot = useAnalyticsCallback(
    "EventCalendar",
    analytics,
    { name: "ui.change-request" },
    props.onSelectSlot,
  );
  const onNavigate = useAnalyticsCallback("EventCalendar", analytics, { name: "ui.navigate" }, props.onNavigate);
  return (
    <section
      aria-label={label}
      data-density={density}
      data-scroll="none"
      className="min-w-0 rounded-sm border border-border bg-card p-3"
    >
      <NativeCalendar<T, R>
        {...props}
        onSelectEvent={onSelectEvent}
        onSelectSlot={onSelectSlot}
        onNavigate={onNavigate}
        localizer={localizer}
        popup={false}
        className={cn("ag-event-calendar")}
        style={{ height }}
        components={{ toolbar: EventCalendarToolbar, eventWrapper: EventButton, ...components }}
      />
    </section>
  );
}
export { EventCalendar, EventCalendarToolbar, eventCalendarLocalizer };
export type { EventCalendarProps };
export { dateFnsLocalizer } from "react-big-calendar";
export type { Event, View, SlotInfo, DateLocalizer, CalendarProps, ToolbarProps } from "react-big-calendar";
