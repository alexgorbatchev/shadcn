import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  RadioDot
} from "./chunk-613ka4j2.js";
import {
  radioMarkClasses,
  markControlClasses
} from "./chunk-5kxcn1va.js";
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
    className: (state) => cn2(radioMarkClasses, markControlClasses, typeof className === "function" ? className(state) : className),
    ...props,
    children: /* @__PURE__ */ jsx(RadioPrimitive.Indicator, {
      "data-slot": "radio-group-indicator",
      className: "flex",
      children: /* @__PURE__ */ jsx(RadioDot, {})
    })
  });
}

export { RadioGroup2, RadioGroupItem2 };
