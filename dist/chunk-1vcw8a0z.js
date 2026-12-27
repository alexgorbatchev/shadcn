import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  useAnalyticsCallback
} from "./chunk-7rgee5rs.js";

// src/components/Slider.tsx
import { Slider as SliderPrimitive } from "@base-ui/react/slider";
import { jsx, jsxs } from "react/jsx-runtime";
function Slider2({
  analytics,
  density,
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  getAriaLabel,
  getAriaValueText,
  indeterminate = false,
  ...props
}) {
  const trackedOnValueCommitted = useAnalyticsCallback("Slider", analytics, { name: "ui.commit" }, props.onValueCommitted);
  const values = value ?? defaultValue ?? min;
  const thumbCount = typeof values === "number" ? 1 : values.length;
  return /* @__PURE__ */ jsx(SliderPrimitive.Root, {
    className: (state) => cn2(state.orientation === "horizontal" ? "w-full" : "h-full", typeof className === "function" ? className(state) : className),
    "data-density": density,
    "data-slot": "slider",
    "data-indeterminate": indeterminate ? "" : undefined,
    defaultValue,
    value,
    min,
    max,
    thumbAlignment: "edge",
    ...props,
    onValueCommitted: trackedOnValueCommitted,
    children: /* @__PURE__ */ jsxs(SliderPrimitive.Control, {
      className: "relative flex w-full touch-none items-center select-none data-[orientation=horizontal]:min-h-slider data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-40 data-[orientation=vertical]:min-w-slider data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col",
      children: [
        /* @__PURE__ */ jsx(SliderPrimitive.Track, {
          "data-slot": "slider-track",
          className: "relative grow overflow-hidden rounded-full bg-track select-none data-[orientation=horizontal]:h-1 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1",
          children: /* @__PURE__ */ jsx(SliderPrimitive.Indicator, {
            "data-slot": "slider-range",
            "data-indeterminate": indeterminate ? "" : undefined,
            className: "bg-track-primary select-none data-disabled:bg-track-muted data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full data-indeterminate:opacity-0"
          })
        }),
        Array.from({ length: thumbCount }, (_, index) => /* @__PURE__ */ jsx(SliderPrimitive.Thumb, {
          "data-slot": "slider-thumb",
          "data-indeterminate": indeterminate ? "" : undefined,
          index,
          getAriaLabel,
          getAriaValueText,
          className: "touch-target relative block size-(--ag-slider-thumb) shrink-0 rounded-full border border-ring bg-background ring-ring transition-[color,box-shadow] select-none after:absolute after:-inset-2 hover:ring-3 has-focus-visible:ring-(length:--focus-line) has-focus-visible:ring-focus active:ring-3 data-indeterminate:size-[calc(var(--ag-slider-thumb)+2px)] data-indeterminate:border-dashed data-indeterminate:border-foreground/75 data-indeterminate:bg-background data-disabled:pointer-events-none data-disabled:border-dashed data-disabled:border-muted-foreground"
        }, index))
      ]
    })
  });
}

export { Slider2 };
