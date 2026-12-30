import {
  cn2
} from "./chunk-0crpymmr.js";
import {
  IconSlot2
} from "./chunk-hf8tp1xr.js";

// src/components/IconText.tsx
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
var GAP_CLASSES = {
  xs: "gap-1",
  sm: "gap-1.5",
  default: "gap-control-gap",
  md: "gap-2",
  lg: "gap-3"
};
var X_HEIGHT_LABEL = /^[acegmnopqrsuvwxyz]+(?:[ '-]+[acegmnopqrsuvwxyz]+)*$/;
function hasEnhancer(node) {
  return node !== undefined && node !== null && typeof node !== "boolean";
}
function IconTextParts({
  startEnhancer,
  endEnhancer,
  align,
  line,
  contentClassName,
  children
}) {
  const alignToInk = align === "first-line" && line === "text";
  const useXHeight = typeof children === "string" && X_HEIGHT_LABEL.test(children.trim());
  const renderIcon = (icon) => hasEnhancer(icon) && /* @__PURE__ */ jsx(IconSlot2, {
    "data-slot": "icon-text-icon",
    line,
    className: cn2("w-auto [&_svg]:pointer-events-none [&:is(span)_svg:where(:not([class*='size-'],[width]:not([width='24'])))]:size-[1em]", align === "center" && "h-auto", alignToInk && "inline-grid grid-rows-[auto_1fr] items-end before:col-start-1 before:row-start-1 before:[text-box:trim-end_cap_alphabetic]"),
    children: alignToInk ? /* @__PURE__ */ jsx("span", {
      className: cn2("col-start-1 row-start-1 flex h-0 items-center", useXHeight ? "-translate-y-[0.5ex]" : "-translate-y-[0.5cap]"),
      children: icon
    }) : icon
  });
  return /* @__PURE__ */ jsxs(Fragment, {
    children: [
      renderIcon(startEnhancer),
      /* @__PURE__ */ jsx("span", {
        "data-slot": "icon-text-content",
        className: cn2("min-w-0 flex-1", line === "cap" && "text-trim-cap", contentClassName),
        children
      }),
      renderIcon(endEnhancer)
    ]
  });
}
function IconText2({
  startEnhancer,
  endEnhancer,
  align = "first-line",
  line = "cap",
  gap = "default",
  truncate = false,
  inline = true,
  density,
  className,
  render,
  children,
  ...props
}) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps({
      className: cn2(inline ? "inline-flex max-w-full" : "flex w-full", "min-w-0", align === "first-line" ? "items-start" : "items-center", GAP_CLASSES[gap], className),
      children: /* @__PURE__ */ jsx(IconTextParts, {
        startEnhancer,
        endEnhancer,
        align,
        line,
        contentClassName: truncate ? "truncate" : "wrap-break-word",
        children
      })
    }, props),
    render,
    state: { slot: "icon-text", align, density }
  });
}

export { GAP_CLASSES, hasEnhancer, IconTextParts, IconText2 };
