import {
  cn2
} from "./chunk-sz57pn6b.js";

// src/components/IconText.tsx
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
var GAP_CLASSES = {
  xs: "gap-1",
  sm: "gap-1.5",
  default: "gap-control-gap",
  md: "gap-2"
};
function hasEnhancer(node) {
  return node !== undefined && node !== null && typeof node !== "boolean";
}
function IconText2({
  startEnhancer,
  endEnhancer,
  align = "first-line",
  gap = "default",
  truncate = false,
  inline = true,
  density,
  className,
  render,
  children,
  ...props
}) {
  const iconClassName = cn2("inline-flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[1em]", align === "first-line" && "h-[1cap]");
  return useRender({
    defaultTagName: "span",
    props: mergeProps({
      className: cn2(inline ? "inline-flex max-w-full" : "flex w-full", "min-w-0", align === "first-line" ? "items-start" : "items-center", GAP_CLASSES[gap], className),
      children: /* @__PURE__ */ jsxs(Fragment, {
        children: [
          hasEnhancer(startEnhancer) && /* @__PURE__ */ jsx("span", {
            "data-slot": "icon-text-icon",
            className: iconClassName,
            children: startEnhancer
          }),
          /* @__PURE__ */ jsx("span", {
            "data-slot": "icon-text-content",
            className: cn2("min-w-0 flex-1 text-trim-cap", truncate ? "truncate" : "wrap-break-word"),
            children
          }),
          hasEnhancer(endEnhancer) && /* @__PURE__ */ jsx("span", {
            "data-slot": "icon-text-icon",
            className: iconClassName,
            children: endEnhancer
          })
        ]
      })
    }, props),
    render,
    state: { slot: "icon-text", align, density }
  });
}

export { IconText2 };
