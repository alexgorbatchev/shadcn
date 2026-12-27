import { useAnalyticsCallback } from "../../hooks/useAnalyticsCallback.js";
import type { ChangeEvent, ComponentProps, ReactElement } from "react";
import type { CalendarProps } from "./types.js";
import { getCalendarClassNames } from "./getCalendarClassNames.js";
import { getCalendarMarkProps } from "./getCalendarMarkProps.js";
import { DayButton, DayPicker, type DropdownProps } from "@daypicker/react";
import { cn } from "../../utils/cn.js";
import { buttonVariants } from "../Button.js";
import { OptionSelect } from "../OptionSelect.js";

function Calendar({
  analytics,
  density,
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = "label",
  buttonVariant = "ghost",
  locale,
  formatters,
  components,
  marks,
  modifiers,
  modifiersClassNames,
  ...props
}: CalendarProps): ReactElement {
  const onDayClick = useAnalyticsCallback("Calendar", analytics, { name: "ui.change-request" }, props.onDayClick);
  const onMonthChange = useAnalyticsCallback("Calendar", analytics, { name: "ui.navigate" }, props.onMonthChange);
  return (
    <DayPicker
      data-density={density}
      data-slot="calendar"
      showOutsideDays={showOutsideDays}
      captionLayout={captionLayout}
      locale={locale}
      className={cn(
        "group/calendar bg-background p-panel [--cell-size:max(var(--ag-control-h),var(--ag-target-min))]",
        className,
      )}
      formatters={{
        formatMonthDropdown: (date) => date.toLocaleString(locale?.code, { month: "short" }),
        ...formatters,
      }}
      classNames={getCalendarClassNames({ buttonVariant, classNames })}
      components={{
        DayButton: CalendarDayButton,
        Dropdown: CalendarDropdown,
        ...components,
      }}
      {...getCalendarMarkProps({ marks, modifiers, modifiersClassNames })}
      {...props}
      onDayClick={onDayClick}
      onMonthChange={onMonthChange}
    />
  );
}

function CalendarDayButton({ className, day, modifiers, ...props }: ComponentProps<typeof DayButton>): ReactElement {
  return (
    <DayButton
      day={day}
      modifiers={modifiers}
      data-selected-single={
        modifiers.selected && !modifiers.range_start && !modifiers.range_end && !modifiers.range_middle
      }
      data-range-start={modifiers.range_start}
      data-range-end={modifiers.range_end}
      data-range-middle={modifiers.range_middle}
      className={cn(
        buttonVariants({ variant: "ghost", size: "icon" }),
        "relative h-(--cell-size) w-full border-0 p-0 font-normal focus-visible:z-10 focus-visible:ring-(length:--focus-line) focus-visible:ring-offset-1 focus-visible:ring-offset-background data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground data-[range-middle=true]:bg-transparent data-[range-middle=true]:text-foreground",
        className,
      )}
      {...props}
    />
  );
}

function CalendarDropdown({
  options,
  value,
  onChange,
  disabled,
  "aria-label": ariaLabel,
}: DropdownProps): ReactElement {
  return (
    <OptionSelect
      aria-label={ariaLabel}
      disabled={disabled}
      size="sm"
      value={String(value)}
      options={(options ?? []).map((option) => ({ ...option, value: String(option.value) }))}
      // DayPicker reads only `target.value` from the change event its dropdown slot reports.
      onValueChange={(next) => onChange?.({ target: { value: next } } as ChangeEvent<HTMLSelectElement>)}
    />
  );
}

export { Calendar, CalendarDayButton, CalendarDropdown };
