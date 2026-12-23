import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  useAnalyticsCallback
} from "./chunk-7rgee5rs.js";

// src/components/Switch.tsx
import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { jsx } from "react/jsx-runtime";
function Switch2({
  analytics,
  density,
  className,
  size = "default",
  indeterminate = false,
  ...props
}) {
  const trackedOnCheckedChange = useAnalyticsCallback("Switch", analytics, { name: "ui.change-request" }, props.onCheckedChange);
  return /* @__PURE__ */ jsx(SwitchPrimitive.Root, {
    "data-density": density,
    "data-slot": "switch",
    "data-size": size,
    "data-indeterminate": indeterminate ? "" : undefined,
    className: (state) => cn2("peer group/switch relative inline-flex shrink-0 items-center rounded-sm border border-input transition-colors outline-none group-has-[:focus-visible]/field-label:border-transparent group-has-[:focus-visible]/field-label:ring-0 after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive data-[size=default]:h-(--ag-switch-h) data-[size=default]:w-(--ag-switch-w) data-[size=sm]:h-(--ag-switch-sm-h) data-[size=sm]:w-(--ag-switch-sm-w) data-checked:border-primary data-checked:bg-primary data-unchecked:bg-muted data-indeterminate:border-dashed data-indeterminate:border-muted-foreground data-indeterminate:bg-secondary data-disabled:cursor-not-allowed data-disabled:opacity-50 forced-colors:data-checked:border-[Highlight] forced-colors:data-checked:bg-[Highlight]", typeof className === "function" ? className(state) : className),
    ...props,
    onCheckedChange: trackedOnCheckedChange,
    children: /* @__PURE__ */ jsx(SwitchPrimitive.Thumb, {
      "data-slot": "switch-thumb",
      "data-indeterminate": indeterminate ? "" : undefined,
      className: "pointer-events-none absolute top-1/2 start-0.5 block -translate-y-1/2 rounded-xs bg-foreground ring-0 forced-colors:bg-[CanvasText] forced-colors:data-checked:bg-[HighlightText] transition-[inset-inline-start,background-color] group-data-[size=default]/switch:size-[calc(var(--ag-switch-h)*0.75-2px)] group-data-[size=sm]/switch:size-[calc(var(--ag-switch-sm-h)-6px)] data-checked:bg-primary-foreground group-data-[size=default]/switch:data-checked:start-[calc(100%-var(--ag-switch-h)*0.75)] group-data-[size=sm]/switch:data-checked:start-[calc(100%-var(--ag-switch-sm-h)+4px)] data-indeterminate:start-1/2 data-indeterminate:h-1 data-indeterminate:-translate-x-1/2 data-indeterminate:bg-muted-foreground group-data-[size=default]/switch:data-indeterminate:w-3 group-data-[size=sm]/switch:data-indeterminate:w-2"
    })
  });
}

export { Switch2 };
