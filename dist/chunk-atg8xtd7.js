import {
  Chart3,
  ChartTooltipContent2,
  ChartTooltip2
} from "./chunk-s639wrdg.js";
import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  take
} from "./chunk-v8ks0cfq.js";
import {
  card
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/Chart.tsx
import { AreaChart, Area, LineChart, Line, BarChart, Bar, XAxis, YAxis } from "recharts";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
var CONFIG = { amount: { label: "Value", color: "var(--primary)" } };
function Chart2({
  label,
  value,
  delta,
  points,
  visibleCount,
  variant = "area",
  trend,
  upIsGood = true,
  ...props
}) {
  const data = take(points, visibleCount).map((amount, index) => ({ index, amount }));
  const direction = trend ?? (delta === undefined ? undefined : /\d/.test(delta) && !/[1-9]/.test(delta) ? "flat" : /^\s*[-−–]/.test(delta) ? "down" : "up");
  const isGood = direction === "up" || direction === "down" ? direction === "up" === upIsGood : undefined;
  const domain = variant === "bars" ? [-0.5, Math.max(1, points.length) - 0.5] : [0, Math.max(1, points.length - 1)];
  const axes = /* @__PURE__ */ jsxs(Fragment, {
    children: [
      /* @__PURE__ */ jsx(XAxis, {
        dataKey: "index",
        hide: true,
        domain,
        type: "number"
      }),
      /* @__PURE__ */ jsx(YAxis, {
        hide: true,
        domain: [Math.min(0, ...points), Math.max(1, ...points)]
      })
    ]
  });
  const tooltip = /* @__PURE__ */ jsx(ChartTooltip2, {
    content: /* @__PURE__ */ jsx(ChartTooltipContent2, {
      hideLabel: true
    }),
    isAnimationActive: false
  });
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "Chart",
    "data-slot": "chart-card",
    "data-scroll": "none",
    className: cn2(card, "max-w-sm gap-2"),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "flex flex-col gap-0.5",
        children: [
          /* @__PURE__ */ jsx("span", {
            className: "text-sm text-muted-foreground",
            children: label
          }),
          /* @__PURE__ */ jsx("span", {
            className: "text-base font-medium",
            children: value
          }),
          delta !== undefined && /* @__PURE__ */ jsx("span", {
            "data-trend": direction,
            className: cn2("text-sm tabular-nums", isGood === undefined ? "text-muted-foreground" : isGood ? "text-success" : "text-destructive"),
            children: delta
          })
        ]
      }),
      /* @__PURE__ */ jsx(Chart3, {
        config: CONFIG,
        className: "h-24 w-full",
        initialDimension: { width: 300, height: 96 },
        children: variant === "bars" ? /* @__PURE__ */ jsxs(BarChart, {
          accessibilityLayer: true,
          "aria-label": `${label}: ${value}`,
          data,
          children: [
            axes,
            tooltip,
            /* @__PURE__ */ jsx(Bar, {
              dataKey: "amount",
              fill: "var(--color-amount)",
              barSize: `${80 / Math.max(1, points.length)}%`,
              isAnimationActive: false
            })
          ]
        }) : variant === "line" ? /* @__PURE__ */ jsxs(LineChart, {
          accessibilityLayer: true,
          "aria-label": `${label}: ${value}`,
          data,
          children: [
            axes,
            tooltip,
            /* @__PURE__ */ jsx(Line, {
              dataKey: "amount",
              stroke: "var(--color-amount)",
              dot: false,
              isAnimationActive: false
            })
          ]
        }) : /* @__PURE__ */ jsxs(AreaChart, {
          accessibilityLayer: true,
          "aria-label": `${label}: ${value}`,
          data,
          children: [
            axes,
            tooltip,
            /* @__PURE__ */ jsx(Area, {
              dataKey: "amount",
              stroke: "var(--color-amount)",
              fill: "var(--color-amount)",
              fillOpacity: 0.15,
              isAnimationActive: false
            })
          ]
        })
      })
    ]
  });
}

export { Chart2 };
