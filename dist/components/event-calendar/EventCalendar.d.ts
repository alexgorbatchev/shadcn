import type { IAnalyticsProps } from "../../analytics/types.js";
import { type CalendarProps, type ToolbarProps } from "react-big-calendar";
import { type ReactElement } from "react";
import type { IDensityProps } from "../../density/types.js";
declare const eventCalendarLocalizer: import("react-big-calendar").DateLocalizer;
declare function EventCalendarToolbar<T extends object, R extends object>({ label, view, views, onNavigate, onView, localizer, }: ToolbarProps<T, R>): ReactElement;
type EventCalendarProps<T extends object, R extends object = object> = Omit<CalendarProps<T, R>, "className" | "style" | "popup" | "popupOffset" | "localizer"> & IDensityProps & {
    label: string;
    height?: number | string;
    localizer?: CalendarProps<T, R>["localizer"];
};
/** Import @alexgorbatchev/shadcn/event-calendar.css. Native localizer and event APIs are preserved. */
declare function EventCalendar<T extends object, R extends object = object>({ analytics, label, height, density, components, localizer, ...props }: EventCalendarProps<T, R> & IAnalyticsProps): ReactElement;
export { EventCalendar, EventCalendarToolbar, eventCalendarLocalizer };
export type { EventCalendarProps };
export { dateFnsLocalizer } from "react-big-calendar";
export type { Event, View, SlotInfo, DateLocalizer, CalendarProps, ToolbarProps } from "react-big-calendar";
