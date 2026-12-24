import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  ShareMeter2
} from "./chunk-8d3kcfqw.js";
import {
  pct,
  announced
} from "./chunk-v8ks0cfq.js";
import {
  paper,
  mono
} from "./chunk-4yssm9ne.js";

// src/components/assistant-ui/elements/ContextBreakdown.tsx
import { jsx, jsxs } from "react/jsx-runtime";
var fmt = (n) => n.toLocaleString("en-US");
var segmentTones = {
  primary: "bg-primary",
  success: "bg-success",
  warning: "bg-warning",
  muted: "bg-muted-foreground"
};
function ContextBreakdown2({
  segments,
  limit,
  variant = "default",
  ...props
}) {
  const used = segments.reduce((sum, segment) => sum + segment.tokens, 0);
  const pressure = limit === 0 ? 0 : used / limit;
  const share = (tokens) => pct(tokens, limit);
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "ContextBreakdown",
    "data-slot": "context-breakdown",
    className: cn2("flex w-full flex-col gap-2", variant === "default" ? cn2(paper, "max-w-sm rounded-md p-2") : "text-popover-foreground"),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "flex items-baseline justify-between",
        children: [
          /* @__PURE__ */ jsx("span", {
            className: "text-base font-medium",
            children: "Context"
          }),
          /* @__PURE__ */ jsxs("span", {
            className: cn2(mono, "tabular-nums", pressure > 0.85 ? "text-warning text-warning" : "text-muted-foreground"),
            children: [
              fmt(used),
              " / ",
              fmt(limit)
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsx("div", {
        className: "flex w-full flex-col gap-1",
        children: segments.map((segment) => {
          const width = share(segment.tokens);
          if (announced(width) === 0)
            return null;
          return /* @__PURE__ */ jsx(ShareMeter2, {
            label: `${segment.label} context usage`,
            percentage: width,
            valueText: `${fmt(segment.tokens)} of ${fmt(limit)}`,
            tone: segment.tone
          }, segment.label);
        })
      }),
      /* @__PURE__ */ jsxs("div", {
        className: "flex flex-col gap-1.5",
        children: [
          segments.map((segment) => /* @__PURE__ */ jsxs("div", {
            className: "flex items-center gap-2",
            children: [
              /* @__PURE__ */ jsx("span", {
                "aria-hidden": true,
                className: cn2("size-2 shrink-0 rounded-full forced-color-adjust-none", segmentTones[segment.tone])
              }),
              /* @__PURE__ */ jsx("span", {
                className: "text-foreground/70 min-w-0 flex-1 truncate text-base",
                children: segment.label
              }),
              /* @__PURE__ */ jsx("span", {
                className: cn2(mono, "text-muted-foreground shrink-0 tabular-nums"),
                children: fmt(segment.tokens)
              })
            ]
          }, segment.label)),
          /* @__PURE__ */ jsxs("div", {
            className: "flex items-center gap-2",
            children: [
              /* @__PURE__ */ jsx("span", {
                "aria-hidden": true,
                className: "bg-foreground/[0.08] inset-ring-border size-2 shrink-0 rounded-full inset-ring forced-colors:border"
              }),
              /* @__PURE__ */ jsx("span", {
                className: "text-muted-foreground min-w-0 flex-1 truncate text-base",
                children: "Headroom"
              }),
              /* @__PURE__ */ jsx("span", {
                className: cn2(mono, "text-muted-foreground shrink-0 tabular-nums"),
                children: fmt(Math.max(0, limit - used))
              })
            ]
          })
        ]
      })
    ]
  });
}

export { ContextBreakdown2 };
