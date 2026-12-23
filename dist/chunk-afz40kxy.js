import {
  cn2
} from "./chunk-en44w1pn.js";
import {
  useAnalyticsCallback
} from "./chunk-5mydsjp3.js";

// src/components/RadioGroup.tsx
import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";
import { jsx } from "react/jsx-runtime";
"use client";
function RadioGroup2({ analytics, density, className, ...props }) {
  const trackedOnValueChange = useAnalyticsCallback("RadioGroup", analytics, { name: "ui.change-request" }, props.onValueChange);
  return /* @__PURE__ */ jsx(RadioGroupPrimitive, {
    "data-density": density,
    "data-slot": "radio-group",
    className: (state) => cn2("grid w-full gap-2", typeof className === "function" ? className(state) : className),
    ...props,
    onValueChange: trackedOnValueChange
  });
}
function RadioGroupItem2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx(RadioPrimitive.Root, {
    "data-density": density,
    "data-slot": "radio-group-item",
    className: (state) => cn2("group/radio-group-item peer relative flex aspect-square size-4 shrink-0 rounded-full border border-input outline-none group-has-[:focus-visible]/field-label:ring-0 group-has-[:focus-visible]/field-label:not-data-checked:border-input after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring data-disabled:cursor-not-allowed data-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive aria-invalid:aria-checked:border-primary data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground group-has-[:focus-visible]/field-label:data-checked:border-primary forced-colors:data-checked:border-[Highlight] forced-colors:data-checked:bg-[Highlight]", typeof className === "function" ? className(state) : className),
    ...props,
    children: /* @__PURE__ */ jsx(RadioPrimitive.Indicator, {
      "data-slot": "radio-group-indicator",
      className: "flex size-4 items-center justify-center",
      children: /* @__PURE__ */ jsx("span", {
        className: "absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-foreground forced-colors:bg-[HighlightText]"
      })
    })
  });
}

export { RadioGroup2, RadioGroupItem2 };
