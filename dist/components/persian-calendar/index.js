import"../../chunk-7ny0vyek.js";
import"../../chunk-8ssktt4b.js";
import {
  cn2
} from "../../chunk-en44w1pn.js";
import"../../chunk-311evavt.js";
import"../../chunk-e6hk39ev.js";
import"../../chunk-x90xmrba.js";
import"../../chunk-jpvw9xqy.js";
import"../../chunk-3bh94gze.js";
import {
  getCalendarClassNames,
  CalendarDayButton2,
  CalendarDropdown
} from "../../chunk-h0c5wv8b.js";
import"../../chunk-5art8jaf.js";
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
    className: cn2("group/calendar bg-background p-panel [--cell-size:var(--ag-control-h)]", className),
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
