import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  buttonVariants2
} from "./chunk-4qx0c2jr.js";
import {
  OptionSelect2
} from "./chunk-jsk72dne.js";
import {
  useAnalyticsCallback
} from "./chunk-7rgee5rs.js";

// src/components/calendar/getCalendarClassNames.ts
import { getDefaultClassNames } from "@daypicker/react";
function getCalendarClassNames({
  buttonVariant = "ghost",
  classNames
}) {
  const defaultClassNames = getDefaultClassNames();
  return {
    root: cn2("w-fit max-w-full", defaultClassNames.root),
    months: cn2("relative flex flex-col gap-panel md:flex-row", defaultClassNames.months),
    month: cn2("flex min-w-0 flex-col gap-control-gap", defaultClassNames.month),
    nav: cn2("absolute inset-x-0 top-0 flex items-center justify-between", defaultClassNames.nav),
    button_previous: cn2(buttonVariants2({ variant: buttonVariant, size: "icon" }), "size-(--cell-size) p-0 rtl:[&>svg]:rotate-180", defaultClassNames.button_previous),
    button_next: cn2(buttonVariants2({ variant: buttonVariant, size: "icon" }), "size-(--cell-size) p-0 rtl:[&>svg]:rotate-180", defaultClassNames.button_next),
    chevron: cn2("size-4 fill-current text-muted-foreground", defaultClassNames.chevron),
    month_caption: cn2("flex h-(--cell-size) items-center justify-center px-(--cell-size)", defaultClassNames.month_caption),
    dropdowns: cn2("flex h-(--cell-size) items-center justify-center gap-control-gap text-sm font-medium", defaultClassNames.dropdowns),
    dropdown_root: cn2("relative focus-within:ring-(length:--focus-line) focus-within:ring-focus", defaultClassNames.dropdown_root),
    dropdown: cn2("absolute inset-0 w-full cursor-pointer bg-popover opacity-0", defaultClassNames.dropdown),
    caption_label: cn2("flex items-center gap-1 text-sm font-medium select-none", defaultClassNames.caption_label),
    month_grid: cn2("block w-full *:block", defaultClassNames.month_grid),
    weekdays: cn2("flex", defaultClassNames.weekdays),
    weekday: cn2("w-(--cell-size) min-w-0 text-xs font-normal text-muted-foreground", defaultClassNames.weekday),
    week: cn2("mt-1 flex w-full", defaultClassNames.week),
    week_number_header: cn2("w-(--cell-size) min-w-0", defaultClassNames.week_number_header),
    week_number: cn2("flex w-(--cell-size) min-w-0 items-center justify-center text-xs text-muted-foreground", defaultClassNames.week_number),
    day: cn2("group/day relative size-(--cell-size) min-w-0 p-0 text-center", defaultClassNames.day),
    range_start: cn2("bg-primary/15", defaultClassNames.range_start),
    range_middle: cn2("bg-primary/15", defaultClassNames.range_middle),
    range_end: cn2("bg-primary/15", defaultClassNames.range_end),
    today: cn2("text-primary [&>button]:font-semibold [&>button]:after:absolute [&>button]:after:inset-x-1/4 [&>button]:after:bottom-px [&>button]:after:h-0.5 [&>button]:after:bg-current", defaultClassNames.today),
    outside: cn2("text-muted-foreground", defaultClassNames.outside),
    disabled: cn2("text-muted-foreground opacity-50", defaultClassNames.disabled),
    hidden: cn2("invisible", defaultClassNames.hidden),
    ...classNames
  };
}

// src/components/calendar/getCalendarMarkProps.ts
var MARK_CLASSES = {
  filled: "rounded-md bg-primary! text-primary-foreground! [--calendar-mark-ring:var(--primary-foreground)] [&>button]:text-primary-foreground [&>button:hover]:text-foreground",
  outlined: "rounded-md outline-1 -outline-offset-1 outline-primary outline-dashed",
  tinted: "rounded-md bg-primary/15",
  ringed: "rounded-md ring-2 ring-[var(--calendar-mark-ring,var(--primary))] ring-inset",
  dotted: "after:pointer-events-none after:absolute after:top-[3px] after:left-1/2 after:size-1 after:-translate-x-1/2 after:rounded-full after:bg-current has-[>button:hover]:after:bg-foreground has-[>button[data-selected-single=true]]:after:bg-primary-foreground"
};
var MARKS = ["filled", "outlined", "tinted", "ringed", "dotted"];
function getCalendarMarkProps({
  marks,
  modifiers,
  modifiersClassNames
}) {
  const marked = MARKS.filter((mark) => marks?.[mark] !== undefined);
  return {
    modifiers: { ...modifiers, ...Object.fromEntries(marked.map((mark) => [`mark_${mark}`, marks?.[mark]])) },
    modifiersClassNames: {
      ...modifiersClassNames,
      ...Object.fromEntries(marked.map((mark) => [`mark_${mark}`, MARK_CLASSES[mark]]))
    }
  };
}

// src/components/calendar/Calendar.tsx
import { DayButton, DayPicker } from "@daypicker/react";
import { jsx } from "react/jsx-runtime";
function Calendar2({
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
}) {
  const onDayClick = useAnalyticsCallback("Calendar", analytics, { name: "ui.change-request" }, props.onDayClick);
  const onMonthChange = useAnalyticsCallback("Calendar", analytics, { name: "ui.navigate" }, props.onMonthChange);
  return /* @__PURE__ */ jsx(DayPicker, {
    "data-density": density,
    "data-slot": "calendar",
    showOutsideDays,
    captionLayout,
    locale,
    className: cn2("group/calendar bg-background p-panel [--cell-size:max(var(--ag-control-h),var(--ag-target-min))]", className),
    formatters: {
      formatMonthDropdown: (date) => date.toLocaleString(locale?.code, { month: "short" }),
      ...formatters
    },
    classNames: getCalendarClassNames({ buttonVariant, classNames }),
    components: {
      DayButton: CalendarDayButton2,
      Dropdown: CalendarDropdown,
      ...components
    },
    ...getCalendarMarkProps({ marks, modifiers, modifiersClassNames }),
    ...props,
    onDayClick,
    onMonthChange
  });
}
function CalendarDayButton2({ className, day, modifiers, ...props }) {
  return /* @__PURE__ */ jsx(DayButton, {
    day,
    modifiers,
    "data-selected-single": modifiers.selected && !modifiers.range_start && !modifiers.range_end && !modifiers.range_middle,
    "data-range-start": modifiers.range_start,
    "data-range-end": modifiers.range_end,
    "data-range-middle": modifiers.range_middle,
    className: cn2(buttonVariants2({ variant: "ghost", size: "icon" }), "relative h-(--cell-size) w-full border-0 p-0 font-normal focus-visible:z-10 focus-visible:ring-(length:--focus-line) focus-visible:ring-offset-1 focus-visible:ring-offset-background data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground data-[range-middle=true]:bg-transparent data-[range-middle=true]:text-foreground", className),
    ...props
  });
}
function CalendarDropdown({
  options,
  value,
  onChange,
  disabled,
  "aria-label": ariaLabel
}) {
  return /* @__PURE__ */ jsx(OptionSelect2, {
    "aria-label": ariaLabel,
    disabled,
    size: "sm",
    value: String(value),
    options: (options ?? []).map((option) => ({ ...option, value: String(option.value) })),
    onValueChange: (next) => onChange?.({ target: { value: next } })
  });
}

export { getCalendarClassNames, Calendar2, CalendarDayButton2, CalendarDropdown };
