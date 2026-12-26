import {
  Chart3,
  ChartTooltipContent2
} from "./chunk-kyjrbse3.js";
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
import { useState } from "react";
import { AreaChart, Area, LineChart, Line, BarChart, Bar, Tooltip, XAxis, YAxis } from "recharts";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
var CHART_MARGIN = { top: 6, right: 6, bottom: 6, left: 6 };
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
  const [readout, setReadout] = useState(null);
  const config = { amount: { label, color: "var(--primary)" } };
  const data = take(points, visibleCount).map((amount, index) => ({ index: index + 1, amount }));
  const direction = trend ?? (delta === undefined ? undefined : /\d/.test(delta) && !/[1-9]/.test(delta) ? "flat" : /^\s*[-−–]/.test(delta) ? "down" : "up");
  const isGood = direction === "up" || direction === "down" ? direction === "up" === upIsGood : undefined;
  const domain = variant === "bars" ? [0.5, Math.max(1, points.length) + 0.5] : [1, Math.max(2, points.length)];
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
  const tooltip = readout && /* @__PURE__ */ jsx(Tooltip, {
    portal: readout,
    content: /* @__PURE__ */ jsx(ChartTooltipContent2, {
      className: "min-w-0 px-control-x py-1",
      labelFormatter: (point) => `Point ${point}`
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
        className: "grid min-h-14 grid-cols-2 items-start gap-control-gap",
        children: [
          /* @__PURE__ */ jsxs("div", {
            className: "flex min-w-0 flex-col gap-0.5 wrap-anywhere",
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
          /* @__PURE__ */ jsx("div", {
            ref: setReadout,
            className: "min-w-0 wrap-anywhere"
          })
        ]
      }),
      /* @__PURE__ */ jsx(Chart3, {
        config,
        height: 140,
        initialDimension: { width: 300, height: 140 },
        children: variant === "bars" ? /* @__PURE__ */ jsxs(BarChart, {
          accessibilityLayer: true,
          "aria-label": `${label}: ${value}`,
          data,
          margin: CHART_MARGIN,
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
          margin: CHART_MARGIN,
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
          margin: CHART_MARGIN,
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
