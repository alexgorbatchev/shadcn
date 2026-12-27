import type { ComponentProps, ReactElement } from "react";
import type { CalendarProps } from "./types.js";
import { DayButton, type DropdownProps } from "@daypicker/react";
declare function Calendar({ analytics, density, className, classNames, showOutsideDays, captionLayout, buttonVariant, locale, formatters, components, marks, modifiers, modifiersClassNames, ...props }: CalendarProps): ReactElement;
declare function CalendarDayButton({ className, day, modifiers, ...props }: ComponentProps<typeof DayButton>): ReactElement;
declare function CalendarDropdown({ options, value, onChange, disabled, "aria-label": ariaLabel, }: DropdownProps): ReactElement;
export { Calendar, CalendarDayButton, CalendarDropdown };
