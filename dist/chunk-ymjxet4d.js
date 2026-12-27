import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  GAP_CLASSES,
  hasEnhancer,
  IconTextParts
} from "./chunk-823emc7r.js";

// src/components/Text.tsx
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { jsx } from "react/jsx-runtime";
var SIZE_CLASSES = {
  xs: "text-xs",
  sm: "text-sm",
  base: "text-base",
  lg: "text-lg",
  xl: "text-xl",
  "2xl": "text-2xl tracking-tight",
  "3xl": "text-3xl tracking-tight"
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
function Text2({
  size = "base",
  tone = "default",
  weight = "normal",
  align = "start",
  truncate = false,
  lines,
  preserveBreaks = false,
  tabular = false,
  startEnhancer,
  endEnhancer,
  iconAlign = "first-line",
  iconLine = "cap",
  iconGap = "default",
  density,
  className,
  render,
  children,
  ...props
}) {
  const withEnhancers = hasEnhancer(startEnhancer) || hasEnhancer(endEnhancer);
  return useRender({
    defaultTagName: "p",
    props: mergeProps({
      className: cn2("min-w-0", SIZE_CLASSES[size], TONE_CLASSES[tone], WEIGHT_CLASSES[weight], ALIGN_CLASSES[align], preserveBreaks && !truncate && "whitespace-pre-wrap", tabular && "tabular-nums", withEnhancers ? [
        "flex",
        GAP_CLASSES[iconGap],
        iconAlign === "first-line" ? "items-start" : "items-center",
        align === "center" && "justify-center",
        align === "end" && "justify-end"
      ] : [truncate ? "truncate" : "break-words", !truncate && lines !== undefined && LINES_CLASSES[lines]], className),
      children: withEnhancers ? /* @__PURE__ */ jsx(IconTextParts, {
        startEnhancer,
        endEnhancer,
        align: iconAlign,
        line: iconLine,
        contentClassName: cn2(truncate ? "truncate" : "break-words", !truncate && lines !== undefined && LINES_CLASSES[lines]),
        children
      }) : children
    }, props),
    render,
    state: { slot: "text", density, clamp: truncate || lines !== undefined }
  });
}

export { Text2 };
