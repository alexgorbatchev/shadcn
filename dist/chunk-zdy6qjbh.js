import {
  cn2
} from "./chunk-en44w1pn.js";

// src/components/StatusDot.tsx
import { cva } from "class-variance-authority";
import { jsx, jsxs } from "react/jsx-runtime";
var statusDotVariants2 = cva("inline-flex items-center gap-1 text-xs font-medium tabular-nums", {
  variants: {
    tone: {
      primary: "text-primary",
      muted: "text-muted-foreground"
    },
    placement: {
      inline: "",
      corner: "pointer-events-none absolute -top-0.5 -end-0.5 rounded-full ring-2 ring-background"
    }
  },
  defaultVariants: { tone: "primary", placement: "inline" }
});
function StatusDot2({ tone, placement, count, className, ...props }) {
  return /* @__PURE__ */ jsxs("span", {
    "aria-hidden": "true",
    "data-slot": "status-dot",
    "data-tone": tone ?? "primary",
    className: cn2(statusDotVariants2({ tone, placement }), className),
    ...props,
    children: [
      /* @__PURE__ */ jsx("svg", {
        viewBox: "0 0 8 8",
        className: cn2("shrink-0", placement === "corner" ? "size-1.5" : "size-2"),
        focusable: "false",
        children: /* @__PURE__ */ jsx("circle", {
          cx: "4",
          cy: "4",
          r: "4",
          fill: "currentColor"
        })
      }),
      count !== undefined && /* @__PURE__ */ jsx("span", {
        "data-slot": "status-dot-count",
        className: "text-trim-cap",
        children: count
      })
    ]
  });
}

export { statusDotVariants2, StatusDot2 };
