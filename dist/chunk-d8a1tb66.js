import {
  cn2
} from "./chunk-wz4271k5.js";

// src/components/Progress.tsx
import { Progress as ProgressPrimitive } from "@base-ui/react/progress";
import { jsx, jsxs } from "react/jsx-runtime";
var progressToneClasses = {
  primary: "[--progress-color:var(--primary)]",
  success: "[--progress-color:var(--success)]",
  warning: "[--progress-color:var(--warning)]",
  destructive: "[--progress-color:var(--destructive)]",
  muted: "[--progress-color:var(--muted-foreground)]"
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
    className: (state) => cn2("relative flex h-1 w-full items-center overflow-x-hidden rounded-sm bg-muted", typeof className === "function" ? className(state) : className),
    "data-density": density,
    "data-slot": "progress-track",
    ...props
  });
}
function ProgressIndicator2({ density, className, ...props }) {
  return /* @__PURE__ */ jsx(ProgressPrimitive.Indicator, {
    "data-density": density,
    "data-slot": "progress-indicator",
    className: (state) => cn2("h-full bg-[var(--progress-color,var(--primary))] transition-[width] motion-reduce:transition-none", typeof className === "function" ? className(state) : className),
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
