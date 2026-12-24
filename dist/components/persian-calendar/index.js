import"../../chunk-7ny0vyek.js";
import"../../chunk-8ssktt4b.js";
import {
  cn2
} from "../../chunk-sz57pn6b.js";
import"../../chunk-311evavt.js";
import"../../chunk-e6hk39ev.js";
import"../../chunk-x90xmrba.js";
import"../../chunk-jpvw9xqy.js";
import"../../chunk-fm5bxy14.js";
import {
  getCalendarClassNames,
  CalendarDayButton2,
  CalendarDropdown
} from "../../chunk-c43jcvgq.js";
import"../../chunk-twez9psk.js";
import {
  useAnalyticsCallback
} from "../../chunk-5mydsjp3.js";

// src/components/persian-calendar/PersianCalendar.tsx
import { DayPicker } from "@daypicker/persian";
import { jsx } from "react/jsx-runtime";
function PersianCalendar({
  analytics,
  density,
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = "label",
  buttonVariant = "ghost",
  components,
  ...props
}) {
  const onDayClick = useAnalyticsCallback("PersianCalendar", analytics, { name: "ui.change-request" }, props.onDayClick);
  const onMonthChange = useAnalyticsCallback("PersianCalendar", analytics, { name: "ui.navigate" }, props.onMonthChange);
  return /* @__PURE__ */ jsx(DayPicker, {
    "data-density": density,
    "data-slot": "calendar",
    showOutsideDays,
    captionLayout,
    className: cn2("group/calendar bg-background p-panel [--cell-size:max(var(--ag-control-h),var(--ag-target-min))]", className),
    classNames: getCalendarClassNames({ buttonVariant, classNames }),
    components: { DayButton: CalendarDayButton2, Dropdown: CalendarDropdown, ...components },
    ...props,
    onDayClick,
    onMonthChange
  });
}
export {
  PersianCalendar
};
