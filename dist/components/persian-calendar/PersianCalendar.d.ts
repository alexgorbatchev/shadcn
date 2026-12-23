import type { IAnalyticsProps } from "../../analytics/types.js";
import type { ComponentProps, ReactElement } from "react";
import type { CalendarProps } from "../calendar/types.js";
import { DayPicker } from "@daypicker/persian";
type PersianCalendarProps = IAnalyticsProps & ComponentProps<typeof DayPicker> & Pick<CalendarProps, "density" | "buttonVariant">;
declare function PersianCalendar({ analytics, density, className, classNames, showOutsideDays, captionLayout, buttonVariant, components, ...props }: PersianCalendarProps): ReactElement;
export { PersianCalendar };
