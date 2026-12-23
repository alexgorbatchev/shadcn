import"../../chunk-r4m2rwnx.js";
import"../../chunk-sngtcwn2.js";
import {
  cn2
} from "../../chunk-hfz4zr92.js";
import"../../chunk-311evavt.js";
import"../../chunk-e6hk39ev.js";
import"../../chunk-y27kesza.js";
import"../../chunk-jpvw9xqy.js";
import"../../chunk-j96rq7kq.js";
import {
  getCalendarClassNames,
  CalendarDayButton2,
  CalendarDropdown
} from "../../chunk-x18q5jjq.js";
import"../../chunk-b82zw2w1.js";
import {
  useAnalyticsCallback
} from "../../chunk-7rgee5rs.js";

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
