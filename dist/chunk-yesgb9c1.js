import {
  useAnalyticsInput
} from "./chunk-gthhk560.js";
import {
  cn2
} from "./chunk-0crpymmr.js";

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
    className: cn2("flex field-sizing-content w-full rounded-sm border border-input bg-field px-control-x text-base transition-colors outline-none placeholder:text-faint-foreground focus-visible:not-aria-invalid:border-focus focus-visible:not-aria-invalid:ring-(length:--focus-extra) focus-visible:ring-focus disabled:cursor-not-allowed disabled:resize-none disabled:border-dashed disabled:border-muted-foreground disabled:bg-transparent disabled:text-muted-foreground aria-invalid:border-destructive aria-invalid:focus-visible:not-data-[slot=input-group-control]:field-error-focus [&[readonly]]:resize-none [&[readonly]:not(:disabled)]:not-focus-visible:not-aria-invalid:border-border [&[readonly]:not(:disabled)]:bg-muted", startHeight === "line" ? "min-h-control resize-none py-[max(0px,calc((var(--ag-control-h)-1lh)/2-1px))]" : "min-h-16 py-2", bounded && "max-h-72 overflow-y-auto", className),
    ...props,
    ...analyticsInput
  });
}

export { Textarea2 };
