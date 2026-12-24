import"../../chunk-r4m2rwnx.js";
import"../../chunk-sngtcwn2.js";
import"../../chunk-5fcqm47c.js";
import {
  useChart2,
  ChartStyle2,
  Chart3,
  ChartTooltipContent2,
  ChartLegendContent2,
  ChartTooltip2,
  ChartLegend2
} from "../../chunk-s639wrdg.js";
import"../../chunk-e6hk39ev.js";
import"../../chunk-sz57pn6b.js";
import"../../chunk-jpvw9xqy.js";
import"../../chunk-7rgee5rs.js";
// src/components/chart/AnalyticsChart.tsx
import { Area, Bar, CartesianGrid, ComposedChart, Line, XAxis, YAxis, usePlotArea } from "recharts";
import { jsx, jsxs } from "react/jsx-runtime";
var INDEX_TICK_MARGIN = 10;
var INDEX_TICK_GAP = 16;
var PLOT_MARGIN = { top: 10, right: 5, bottom: 5, left: 5 };
function niceStep(rough) {
  const power = 10 ** Math.floor(Math.log10(rough));
  return ([1, 2, 5, 10].find((multiple) => multiple * power >= rough) ?? 10) * power;
}
function fitValueAxis(data, keys) {
  const values = data.flatMap((row) => keys.map((key) => row[key]).filter((value) => typeof value === "number"));
  if (!values.length)
    return;
  const [low, high] = [Math.min(...values), Math.max(...values)];
  const margin = (high - low) / 4 || Math.abs(high) / 10 || 1;
  const step = niceStep((high - low + 2 * margin) / 4);
  const [start, end] = [Math.floor((low - margin) / step) * step, Math.ceil((high + margin) / step) * step];
  const ticks = Array.from({ length: Math.round((end - start) / step) + 1 }, (_, i) => start + i * step);
  return { domain: [start, end], ticks };
}
function usePointSpacing(count) {
  const area = usePlotArea();
  return area && count > 1 ? area.width / (count - 1) : Number.POSITIVE_INFINITY;
}
var AREA_LAYER = 350;
function SeriesMarks({ item, color, showDots, count }) {
  const spacing = usePointSpacing(count);
  const dot = showDots && { r: Math.min(3, Math.max(1.5, spacing / 4)) };
  return item.type === "area" ? /* @__PURE__ */ jsx(Area, {
    zIndex: AREA_LAYER,
    dataKey: item.key,
    stroke: color,
    fill: color,
    fillOpacity: 0.15,
    dot,
    connectNulls: false,
    stackId: item.stackId,
    isAnimationActive: false
  }) : /* @__PURE__ */ jsx(Line, {
    dataKey: item.key,
    stroke: color,
    dot,
    connectNulls: false,
    isAnimationActive: false
  });
}
function AnalyticsChart({
  label,
  data,
  index,
  series,
  valueFormatter,
  showDots = false,
  baseline = "zero",
  density
}) {
  const config = Object.fromEntries(series.map((item) => [item.key, { label: item.label }]));
  const hasBars = series.some((item) => item.type === "bar");
  const valueAxis = baseline === "data" && !hasBars ? fitValueAxis(data, series.map((item) => item.key)) : undefined;
  return /* @__PURE__ */ jsx(Chart3, {
    role: "region",
    "aria-label": label,
    density,
    config,
    className: "h-72 w-full aspect-auto",
    children: /* @__PURE__ */ jsxs(ComposedChart, {
      data,
      margin: PLOT_MARGIN,
      accessibilityLayer: true,
      children: [
        /* @__PURE__ */ jsx(CartesianGrid, {
          vertical: false
        }),
        /* @__PURE__ */ jsx(XAxis, {
          dataKey: index,
          tickLine: false,
          axisLine: false,
          interval: "equidistantPreserveStart",
          minTickGap: INDEX_TICK_GAP,
          tickMargin: INDEX_TICK_MARGIN
        }),
        /* @__PURE__ */ jsx(YAxis, {
          tickLine: false,
          axisLine: false,
          tickFormatter: valueFormatter,
          domain: valueAxis?.domain,
          ticks: valueAxis?.ticks
        }),
        /* @__PURE__ */ jsx(ChartTooltip2, {
          content: /* @__PURE__ */ jsx(ChartTooltipContent2, {
            valueFormatter
          })
        }),
        series.length > 1 && /* @__PURE__ */ jsx(ChartLegend2, {
          content: /* @__PURE__ */ jsx(ChartLegendContent2, {})
        }),
        series.map((item, i) => item.type === "bar" ? /* @__PURE__ */ jsx(Bar, {
          dataKey: item.key,
          fill: `var(--chart-${i % 5 + 1})`,
          stackId: item.stackId,
          isAnimationActive: false
        }, item.key) : /* @__PURE__ */ jsx(SeriesMarks, {
          item,
          color: `var(--chart-${i % 5 + 1})`,
          showDots,
          count: data.length
        }, item.key))
      ]
    })
  });
}
function Sparkline({ label, values, type = "line", density }) {
  const data = values.map((value) => ({ value }));
  const config = { value: { label, color: "var(--chart-1)" } };
  return /* @__PURE__ */ jsx(Chart3, {
    role: "img",
    "aria-label": `${label}: ${values.join(", ")}`,
    density,
    config,
    className: "h-12 w-32 aspect-auto",
    children: /* @__PURE__ */ jsx(ComposedChart, {
      data,
      accessibilityLayer: false,
      children: type === "bar" ? /* @__PURE__ */ jsx(Bar, {
        dataKey: "value",
        fill: "var(--chart-1)",
        isAnimationActive: false
      }) : type === "area" ? /* @__PURE__ */ jsx(Area, {
        dataKey: "value",
        stroke: "var(--chart-1)",
        fill: "var(--chart-1)",
        fillOpacity: 0.15,
        isAnimationActive: false
      }) : /* @__PURE__ */ jsx(Line, {
        dataKey: "value",
        stroke: "var(--chart-1)",
        dot: false,
        isAnimationActive: false
      })
    })
  });
}
export {
  AnalyticsChart,
  Chart3 as Chart,
  Chart3 as ChartContainer,
  ChartLegend2 as ChartLegend,
  ChartLegendContent2 as ChartLegendContent,
  ChartStyle2 as ChartStyle,
  ChartTooltip2 as ChartTooltip,
  ChartTooltipContent2 as ChartTooltipContent,
  Sparkline,
  useChart2 as useChart
};
