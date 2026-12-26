import {
  cn2
} from "./chunk-sz57pn6b.js";

// src/components/Meter.tsx
import { Meter as MeterPrimitive } from "@base-ui/react/meter";
import { jsx } from "react/jsx-runtime";
function Meter2({ density, className, tone = "default", ...props }) {
  return /* @__PURE__ */ jsx(MeterPrimitive.Root, {
    "data-density": density,
    "data-slot": "meter",
    "data-tone": tone === "default" ? undefined : tone,
    className: (state) => cn2("group/meter flex min-w-0 flex-wrap items-center gap-x-field-gap gap-y-1.5", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function MeterLabel2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx(MeterPrimitive.Label, {
    "data-density": density,
    "data-slot": "meter-label",
    className: (state) => cn2("text-sm font-medium", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function MeterValue2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx(MeterPrimitive.Value, {
    "data-density": density,
    "data-slot": "meter-value",
    className: (state) => cn2("ms-auto text-sm text-muted-foreground tabular-nums", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function MeterTrack2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx(MeterPrimitive.Track, {
    "data-density": density,
    "data-slot": "meter-track",
    className: (state) => cn2("h-1 w-full overflow-hidden rounded-sm bg-track", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function MeterIndicator2({
  density,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(MeterPrimitive.Indicator, {
    "data-density": density,
    "data-slot": "meter-indicator",
    className: (state) => cn2("h-full bg-track-primary transition-[width] motion-reduce:transition-none group-data-[tone=destructive]/meter:bg-track-destructive", typeof className === "function" ? className(state) : className),
    ...props
  });
}

export { Meter2, MeterLabel2, MeterValue2, MeterTrack2, MeterIndicator2 };
