import {
  cn2
} from "./chunk-sz57pn6b.js";

// src/components/Progress.tsx
import { Progress as ProgressPrimitive } from "@base-ui/react/progress";
import { jsx, jsxs } from "react/jsx-runtime";
var progressToneClasses = {
  primary: "[--progress-color:var(--track-primary)]",
  success: "[--progress-color:var(--track-success)]",
  warning: "[--progress-color:var(--track-warning)]",
  destructive: "[--progress-color:var(--track-destructive)]",
  muted: "[--progress-color:var(--track-muted)]"
};
function Progress2({ density, className, children, value, tone = "primary", ...props }) {
  return /* @__PURE__ */ jsxs(ProgressPrimitive.Root, {
    value,
    "data-density": density,
    "data-slot": "progress",
    className: (state) => cn2("flex flex-wrap gap-3", progressToneClasses[tone], typeof className === "function" ? className(state) : className),
    ...props,
    children: [
      children,
      /* @__PURE__ */ jsx(ProgressTrack2, {
        children: /* @__PURE__ */ jsx(ProgressIndicator2, {})
      })
    ]
  });
}
function ProgressTrack2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx(ProgressPrimitive.Track, {
    className: (state) => cn2("relative flex h-1 w-full items-center overflow-x-hidden rounded-sm bg-track", typeof className === "function" ? className(state) : className),
    "data-density": density,
    "data-slot": "progress-track",
    ...props
  });
}
function ProgressIndicator2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx(ProgressPrimitive.Indicator, {
    "data-density": density,
    "data-slot": "progress-indicator",
    className: (state) => cn2("h-full bg-[var(--progress-color,var(--track-primary))] transition-[width] motion-reduce:transition-none", "data-indeterminate:ms-[100%] data-indeterminate:w-1/3 data-indeterminate:shrink-0 data-indeterminate:animate-in data-indeterminate:slide-in-from-start-[400%] data-indeterminate:repeat-infinite data-indeterminate:duration-1500 data-indeterminate:ease-in-out", "motion-reduce:data-indeterminate:ms-0 motion-reduce:data-indeterminate:w-full motion-reduce:data-indeterminate:animate-none motion-reduce:data-indeterminate:bg-transparent motion-reduce:data-indeterminate:bg-[repeating-linear-gradient(90deg,var(--progress-color,var(--track-primary))_0_8px,transparent_8px_16px)]", typeof className === "function" ? className(state) : className),
    ...props
  });
}
function ProgressLabel2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx(ProgressPrimitive.Label, {
    className: (state) => cn2("text-sm font-medium", typeof className === "function" ? className(state) : className),
    "data-density": density,
    "data-slot": "progress-label",
    ...props
  });
}
function ProgressValue2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx(ProgressPrimitive.Value, {
    className: (state) => cn2("ms-auto text-sm text-muted-foreground tabular-nums", typeof className === "function" ? className(state) : className),
    "data-density": density,
    "data-slot": "progress-value",
    ...props
  });
}

export { Progress2, ProgressTrack2, ProgressIndicator2, ProgressLabel2, ProgressValue2 };
