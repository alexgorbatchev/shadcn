import {
  useAnalyticsInput
} from "./chunk-7jpsybag.js";
import {
  cn2
} from "./chunk-sz57pn6b.js";

// src/components/Input.tsx
import { Input as InputPrimitive } from "@base-ui/react/input";
import { jsx } from "react/jsx-runtime";
var inputClasses = "h-control w-full min-w-0 rounded-sm border border-input bg-field px-control-x py-1 text-base text-ellipsis transition-colors outline-none file:me-2 file:my-0 file:box-border [&[type=file]]:p-[min(3px,calc((var(--ag-control-h)-16px)/2))] file:h-[max(14px,calc(var(--ag-control-h)-8px))] file:rounded-xs file:border file:border-solid file:border-input file:bg-transparent file:px-2 file:py-0 file:align-baseline file:text-xs file:leading-none file:font-medium file:text-foreground placeholder:text-faint-foreground focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:cursor-not-allowed disabled:border-dashed disabled:border-muted-foreground disabled:bg-transparent disabled:text-muted-foreground [&[readonly]:not(:disabled)]:not-focus-visible:border-border [&[readonly]:not(:disabled)]:bg-muted aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive";
function Input2({ analytics, density, className, type, ...props }) {
  const analyticsInput = useAnalyticsInput("Input", analytics, props);
  return /* @__PURE__ */ jsx(InputPrimitive, {
    type,
    "data-density": density,
    "data-slot": "input",
    className: (state) => cn2(inputClasses, typeof className === "function" ? className(state) : className),
    ...props,
    ...analyticsInput
  });
}

export { inputClasses, Input2 };
