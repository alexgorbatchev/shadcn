import {
  cn2
} from "./chunk-hfz4zr92.js";

// src/components/Text.tsx
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
var SIZE_CLASSES = {
  xs: "text-xs",
  sm: "text-sm",
  base: "text-base",
  lg: "text-lg"
};
var TONE_CLASSES = {
  default: "text-foreground",
  muted: "text-muted-foreground",
  faint: "text-faint-foreground",
  primary: "text-primary",
  success: "text-success",
  warning: "text-warning",
  destructive: "text-destructive"
};
var WEIGHT_CLASSES = {
  normal: "font-normal",
  medium: "font-medium",
  semibold: "font-semibold"
};
var ALIGN_CLASSES = {
  start: "text-start",
  center: "text-center",
  end: "text-end"
};
var LINES_CLASSES = {
  2: "line-clamp-2",
  3: "line-clamp-3",
  4: "line-clamp-4",
  5: "line-clamp-5",
  6: "line-clamp-6"
};
function hasEnhancer(node) {
  return node !== undefined && node !== null && typeof node !== "boolean";
}
function Text2({
  size = "base",
  tone = "default",
  weight = "normal",
  align = "start",
  truncate = false,
  lines,
  tabular = false,
  startEnhancer,
  endEnhancer,
  iconAlign = "first-line",
  density,
  className,
  render,
  children,
  ...props
}) {
  const withEnhancers = hasEnhancer(startEnhancer) || hasEnhancer(endEnhancer);
  const iconClassName = cn2("inline-flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[1em]", iconAlign === "first-line" && "h-[1cap]");
  return useRender({
    defaultTagName: "p",
    props: mergeProps({
      className: cn2("min-w-0", SIZE_CLASSES[size], TONE_CLASSES[tone], WEIGHT_CLASSES[weight], ALIGN_CLASSES[align], tabular && "tabular-nums", withEnhancers ? [
        "flex gap-control-gap",
        iconAlign === "first-line" ? "items-start" : "items-center",
        align === "center" && "justify-center",
        align === "end" && "justify-end"
      ] : [truncate ? "truncate" : "break-words", !truncate && lines !== undefined && LINES_CLASSES[lines]], className),
      children: withEnhancers ? /* @__PURE__ */ jsxs(Fragment, {
        children: [
          hasEnhancer(startEnhancer) && /* @__PURE__ */ jsx("span", {
            "data-slot": "icon-text-icon",
            className: iconClassName,
            children: startEnhancer
          }),
          /* @__PURE__ */ jsx("span", {
            "data-slot": "icon-text-content",
            className: cn2("min-w-0 flex-1 text-trim-cap", truncate ? "truncate" : "break-words", !truncate && lines !== undefined && LINES_CLASSES[lines]),
            children
          }),
          hasEnhancer(endEnhancer) && /* @__PURE__ */ jsx("span", {
            "data-slot": "icon-text-icon",
            className: iconClassName,
            children: endEnhancer
          })
        ]
      }) : children
    }, props),
    render,
    state: { slot: "text", density, clamp: truncate || lines !== undefined }
  });
}

export { Text2 };
