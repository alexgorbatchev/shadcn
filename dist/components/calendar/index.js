import"../../chunk-7ny0vyek.js";
import"../../chunk-8ssktt4b.js";
import"../../chunk-sz57pn6b.js";
import"../../chunk-311evavt.js";
import"../../chunk-e6hk39ev.js";
import"../../chunk-x90xmrba.js";
import"../../chunk-jpvw9xqy.js";
import {
  Button2
} from "../../chunk-6w7x45f2.js";
import {
  Calendar2,
  CalendarDayButton2
} from "../../chunk-jbbhrsay.js";
import"../../chunk-twez9psk.js";
import {
  Popover2,
  PopoverTrigger2,
  PopoverContent2,
  PopoverTitle2
} from "../../chunk-h9p7zgmt.js";
import"../../chunk-5mydsjp3.js";
// src/components/calendar/DatePicker.tsx
import { useState } from "react";
import { CalendarIcon } from "lucide-react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
function dateInputValue(date) {
  return date ? `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}` : "";
}
function DatePicker(props) {
  const {
    label,
    value,
    defaultValue,
    onValueChange,
    disabled,
    name,
    placeholder = "Choose date",
    locale,
    density,
    calendarProps
  } = props;
  const [draft, setDraft] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const selected = Object.hasOwn(props, "value") ? value : draft;
  const format = new Intl.DateTimeFormat(locale?.code ?? "en-US", { dateStyle: "medium" });
  return /* @__PURE__ */ jsxs(Fragment, {
    children: [
      /* @__PURE__ */ jsxs(Popover2, {
        open,
        onOpenChange: setOpen,
        children: [
          /* @__PURE__ */ jsxs(PopoverTrigger2, {
            render: /* @__PURE__ */ jsx(Button2, {
              variant: "outline",
              align: "start",
              density,
              disabled
            }),
            "aria-label": label,
            children: [
              /* @__PURE__ */ jsx(CalendarIcon, {
                "data-icon": "inline-start"
              }),
              selected ? format.format(selected) : placeholder
            ]
          }),
          /* @__PURE__ */ jsxs(PopoverContent2, {
            density,
            align: "start",
            fit: "content",
            children: [
              /* @__PURE__ */ jsx(PopoverTitle2, {
                className: "sr-only",
                children: label
              }),
              /* @__PURE__ */ jsx(Calendar2, {
                ...calendarProps,
                density,
                locale,
                defaultMonth: selected ?? calendarProps?.defaultMonth,
                mode: "single",
                selected,
                onSelect: (next) => {
                  if (!Object.hasOwn(props, "value"))
                    setDraft(next);
                  onValueChange?.(next);
                  setOpen(false);
                },
                autoFocus: true
              })
            ]
          })
        ]
      }),
      name && /* @__PURE__ */ jsx("input", {
        type: "hidden",
        disabled,
        name,
        value: dateInputValue(selected)
      })
    ]
  });
}
function DateRangePicker(props) {
  const {
    label,
    value,
    defaultValue,
    onValueChange,
    disabled,
    startName,
    endName,
    placeholder = "Choose dates",
    locale,
    density,
    calendarProps
  } = props;
  const [draft, setDraft] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const selected = Object.hasOwn(props, "value") ? value : draft;
  const format = new Intl.DateTimeFormat(locale?.code ?? "en-US", { dateStyle: "medium" });
  const text = selected?.from ? selected.to ? format.formatRange(selected.from, selected.to) : format.format(selected.from) : placeholder;
  return /* @__PURE__ */ jsxs(Fragment, {
    children: [
      /* @__PURE__ */ jsxs(Popover2, {
        open,
        onOpenChange: setOpen,
        children: [
          /* @__PURE__ */ jsxs(PopoverTrigger2, {
            render: /* @__PURE__ */ jsx(Button2, {
              variant: "outline",
              align: "start",
              density,
              disabled
            }),
            "aria-label": label,
            children: [
              /* @__PURE__ */ jsx(CalendarIcon, {
                "data-icon": "inline-start"
              }),
              text
            ]
          }),
          /* @__PURE__ */ jsxs(PopoverContent2, {
            density,
            align: "start",
            fit: "content",
            children: [
              /* @__PURE__ */ jsx(PopoverTitle2, {
                className: "sr-only",
                children: label
              }),
              /* @__PURE__ */ jsx(Calendar2, {
                ...calendarProps,
                density,
                locale,
                defaultMonth: selected?.from ?? calendarProps?.defaultMonth,
                mode: "range",
                selected,
                onSelect: (next) => {
                  if (!Object.hasOwn(props, "value"))
                    setDraft(next);
                  onValueChange?.(next);
                },
                autoFocus: true
              })
            ]
          })
        ]
      }),
      startName && /* @__PURE__ */ jsx("input", {
        type: "hidden",
        disabled,
        name: startName,
        value: dateInputValue(selected?.from)
      }),
      endName && /* @__PURE__ */ jsx("input", {
        type: "hidden",
        disabled,
        name: endName,
        value: dateInputValue(selected?.to)
      })
    ]
  });
}
export {
  Calendar2 as Calendar,
  CalendarDayButton2 as CalendarDayButton,
  DatePicker,
  DateRangePicker
};
