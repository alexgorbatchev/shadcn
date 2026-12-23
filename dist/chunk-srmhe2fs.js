import {
  cn2
} from "./chunk-wz4271k5.js";
import {
  useAnalyticsCallback
} from "./chunk-7rgee5rs.js";

// src/components/Checkbox.tsx
import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { CheckIcon, MinusIcon } from "lucide-react";
import { jsx } from "react/jsx-runtime";
function Checkbox2({ analytics, density, className, ...props }) {
  const trackedOnCheckedChange = useAnalyticsCallback("Checkbox", analytics, { name: "ui.change-request" }, props.onCheckedChange);
  return /* @__PURE__ */ jsx(CheckboxPrimitive.Root, {
    "data-density": density,
    "data-slot": "checkbox",
    className: (state) => cn2("peer relative flex size-4 shrink-0 items-center justify-center rounded-sm border border-input transition-colors outline-none group-has-disabled/field:opacity-50 group-has-[:focus-visible]/field-label:ring-0 group-has-[:focus-visible]/field-label:not-data-checked:border-input after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring data-disabled:cursor-not-allowed data-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive aria-invalid:aria-checked:border-primary data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground group-has-[:focus-visible]/field-label:data-checked:border-primary forced-colors:data-checked:border-[Highlight] forced-colors:data-checked:bg-[Highlight] forced-colors:data-checked:text-[HighlightText]", typeof className === "function" ? className(state) : className),
    ...props,
    onCheckedChange: trackedOnCheckedChange,
    children: /* @__PURE__ */ jsx(CheckboxPrimitive.Indicator, {
      "data-slot": "checkbox-indicator",
      className: "grid place-content-center text-current transition-none [&>svg]:size-3.5",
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
