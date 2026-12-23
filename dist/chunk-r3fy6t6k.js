import {
  useAnalyticsInput
} from "./chunk-7jpsybag.js";
import {
  cn2
} from "./chunk-en44w1pn.js";

// src/components/Input.tsx
import { Input as InputPrimitive } from "@base-ui/react/input";
import { jsx } from "react/jsx-runtime";
function Input2({ analytics, density, className, type, ...props }) {
  const analyticsInput = useAnalyticsInput("Input", analytics, props);
  return /* @__PURE__ */ jsx(InputPrimitive, {
    type,
    "data-density": density,
    "data-slot": "input",
    className: (state) => cn2("h-control w-full min-w-0 rounded-sm border border-input bg-background px-control-x py-1 text-base transition-colors outline-none file:inline-flex file:h-control-xs file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-faint-foreground focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-60 [&[readonly]]:bg-muted [&[readonly]]:text-muted-foreground aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive dark:bg-secondary dark:[&[readonly]]:bg-muted", typeof className === "function" ? className(state) : className),
    ...props,
    ...analyticsInput
  });
}

export { Input2 };
