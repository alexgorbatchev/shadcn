import {
  useAnalyticsInput
} from "./chunk-7jpsybag.js";
import {
  cn2
} from "./chunk-hfz4zr92.js";

// src/components/Textarea.tsx
import { jsx } from "react/jsx-runtime";
function Textarea2({
  analytics,
  density,
  bounded = false,
  startHeight = "default",
  className,
  ...props
}) {
  const analyticsInput = useAnalyticsInput("Textarea", analytics, props);
  return /* @__PURE__ */ jsx("textarea", {
    "data-density": density,
    "data-slot": "textarea",
    "data-start-height": startHeight,
    rows: startHeight === "line" ? 1 : undefined,
    className: cn2("flex field-sizing-content w-full rounded-sm border border-input bg-background px-control-x text-base transition-colors outline-none placeholder:text-faint-foreground focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:resize-none disabled:border-dashed disabled:border-muted-foreground disabled:bg-transparent disabled:text-muted-foreground aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive dark:bg-secondary dark:disabled:bg-transparent [&[readonly]]:resize-none [&[readonly]]:bg-muted [&[readonly]]:text-muted-foreground dark:[&[readonly]]:bg-muted", startHeight === "line" ? "min-h-control resize-none py-1 leading-[calc(var(--ag-control-h)-10px)]" : "min-h-16 py-2", bounded && "max-h-72 overflow-y-auto", className),
    ...props,
    ...analyticsInput
  });
}

export { Textarea2 };
