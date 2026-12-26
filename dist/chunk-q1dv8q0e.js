import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  checkboxMarkClasses,
  markControlClasses
} from "./chunk-5kxcn1va.js";
import {
  useAnalyticsCallback
} from "./chunk-5mydsjp3.js";

// src/components/Checkbox.tsx
import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { CheckIcon, MinusIcon } from "lucide-react";
import { jsx } from "react/jsx-runtime";
function Checkbox2({ analytics, density, className, ...props }) {
  const trackedOnCheckedChange = useAnalyticsCallback("Checkbox", analytics, { name: "ui.change-request" }, props.onCheckedChange);
  return /* @__PURE__ */ jsx(CheckboxPrimitive.Root, {
    "data-density": density,
    "data-slot": "checkbox",
    className: (state) => cn2(checkboxMarkClasses, markControlClasses, typeof className === "function" ? className(state) : className),
    ...props,
    onCheckedChange: trackedOnCheckedChange,
    children: /* @__PURE__ */ jsx(CheckboxPrimitive.Indicator, {
      "data-slot": "checkbox-indicator",
      className: "grid place-content-center text-current transition-none",
      render: (indicatorProps, state) => /* @__PURE__ */ jsx("span", {
        ...indicatorProps,
        children: state.indeterminate ? /* @__PURE__ */ jsx(MinusIcon, {
          "data-slot": "checkbox-mixed-indicator"
        }) : /* @__PURE__ */ jsx(CheckIcon, {
          "data-slot": "checkbox-checked-indicator"
        })
      })
    })
  });
}

export { Checkbox2 };
