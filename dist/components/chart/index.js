import"../../chunk-7ny0vyek.js";
import"../../chunk-8ssktt4b.js";
import"../../chunk-tcefvfr8.js";
import {
  useChart2,
  ChartStyle2,
  Chart3,
  ChartTooltipContent2,
  ChartLegendContent2,
  ChartTooltip2,
  ChartLegend2
} from "../../chunk-kyjrbse3.js";
import"../../chunk-e6hk39ev.js";
import"../../chunk-sz57pn6b.js";
import"../../chunk-jpvw9xqy.js";
import {
  useElementSize
} from "../../chunk-fecmzpgx.js";
import"../../chunk-5mydsjp3.js";
// src/components/chart/AnalyticsChart.tsx
import { GitCommitHorizontalIcon } from "lucide-react";
import {
  Area,
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  ReferenceLine,
  XAxis,
  YAxis,
  useActiveTooltipCoordinate,
  useActiveTooltipDataPoints,
  useActiveTooltipLabel,
  useChartWidth,
  useIsTooltipActive,
  usePlotArea,
  useXAxisScale,
  useXAxisTicks,
  useYAxisScale
} from "recharts";
import { useId, useMemo, useState } from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
var INDEX_TICK_MARGIN = 11;
var INDEX_TICK_GAP = 6;
var DATE_TICK_GAP = 4;
var PLOT_MARGIN = { top: 12, right: 12, bottom: 5, left: 12 };
function niceStep(rough) {
  const power = 10 ** Math.floor(Math.log10(rough));
  return ([1, 2, 5, 10].find((multiple) => multiple * power >= rough) ?? 10) * power;
}
function valueRange(data, keys) {
  let low = Infinity;
  let high = -Infinity;
  for (const row of data) {
    for (const key of keys) {
      const value = row[key];
      if (typeof value !== "number" || !Number.isFinite(value))
        continue;
      low = Math.min(low, value);
      high = Math.max(high, value);
    }
  }
  return low <= high ? { low, high } : undefined;
}
function fitValueAxis(data, keys) {
  const range = valueRange(data, keys);
  if (!range)
    return;
  const { low, high } = range;
  const margin = (high - low) / 4 || Math.abs(high) / 10 || 1;
  const step = niceStep((high - low + 2 * margin) / 4);
  const [start, end] = [Math.floor((low - margin) / step) * step, Math.ceil((high + margin) / step) * step];
  const ticks = Array.from({ length: Math.round((end - start) / step) + 1 }, (_, i) => start + i * step);
  return { domain: [start, end], ticks };
}
function IndexAxis({
  data,
  index,
  hasBars
}) {
  const area = usePlotArea();
  const width = useChartWidth();
  const padding = useMemo(() => {
    if (!area || !width || hasBars || data.length < 2)
      return;
    const inset = (row, gutter) => Math.min(area.width / 4, Math.max(0, String(row?.[index] ?? "").length * 3.75 + 8 - gutter));
    return { left: inset(data[0], area.x), right: inset(data.at(-1), width - area.x - area.width) };
  }, [area, width, data, hasBars, index]);
  const dates = useMemo(() => {
    if (!area || area.width <= 0 || !padding || data.length < 3)
      return;
    const domain = data.map((row) => row[index]);
    if (!domain.every((value) => typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value)))
      return;
    const span = area.width - padding.left - padding.right;
    const step = span / (domain.length - 1);
    const stride = Math.ceil((72 + DATE_TICK_GAP) / step);
    const intervals = Math.max(1, Math.floor((domain.length - 1) / stride));
    const ticks = Array.from({ length: intervals + 1 }, (_, i) => domain[Math.round(i * (domain.length - 1) / intervals)]);
    return { domain, ticks, crowded: span / intervals < 82 };
  }, [area, data, index, padding]);
  return /* @__PURE__ */ jsx(XAxis, {
    dataKey: index,
    domain: dates?.domain,
    ticks: dates?.ticks,
    tick: dates?.crowded ? { letterSpacing: "-0.025em" } : undefined,
    padding,
    tickLine: { stroke: "var(--muted-foreground)" },
    tickSize: 5,
    axisLine: false,
    interval: "preserveStartEnd",
    minTickGap: dates ? DATE_TICK_GAP : INDEX_TICK_GAP,
    tickMargin: INDEX_TICK_MARGIN
  });
}
function usePointSpacing(count) {
  const ticks = useXAxisTicks();
  const first = ticks?.[0];
  const last = ticks?.at(-1);
  return first && last && first !== last && count > 1 ? Math.abs(last.coordinate - first.coordinate) / (count - 1) : Number.POSITIVE_INFINITY;
}
var AREA_LAYER = 350;
function TraceMark() {
  return /* @__PURE__ */ jsx(GitCommitHorizontalIcon, {
    size: 12,
    absoluteStrokeWidth: true
  });
}
function SeriesCasing({ id }) {
  const area = usePlotArea();
  if (!area)
    return null;
  return /* @__PURE__ */ jsx("defs", {
    children: /* @__PURE__ */ jsxs("filter", {
      id,
      filterUnits: "userSpaceOnUse",
      x: area.x - 8,
      y: area.y - 8,
      width: area.width + 16,
      height: area.height + 16,
      children: [
        /* @__PURE__ */ jsx("feMorphology", {
          in: "SourceAlpha",
          operator: "dilate",
          radius: "2",
          result: "outer"
        }),
        /* @__PURE__ */ jsx("feFlood", {
          floodColor: "black"
        }),
        /* @__PURE__ */ jsx("feComposite", {
          in2: "outer",
          operator: "in",
          result: "outer-casing"
        }),
        /* @__PURE__ */ jsx("feMorphology", {
          in: "SourceAlpha",
          operator: "dilate",
          radius: "1",
          result: "inner"
        }),
        /* @__PURE__ */ jsx("feFlood", {
          floodColor: "white"
        }),
        /* @__PURE__ */ jsx("feComposite", {
          in2: "inner",
          operator: "in",
          result: "inner-casing"
        }),
        /* @__PURE__ */ jsxs("feMerge", {
          children: [
            /* @__PURE__ */ jsx("feMergeNode", {
              in: "outer-casing"
            }),
            /* @__PURE__ */ jsx("feMergeNode", {
              in: "inner-casing"
            }),
            /* @__PURE__ */ jsx("feMergeNode", {
              in: "SourceGraphic"
            })
          ]
        })
      ]
    })
  });
}
function SeriesMarks({ item, color, showDots, count, hasCasing }) {
  const spacing = usePointSpacing(count);
  const dot = showDots && spacing >= 4 && {
    r: Math.max(0.5, Math.min(3, spacing / 4, (spacing - 3.5) / 2)),
    strokeWidth: 1
  };
  const activeRadius = dot ? Math.min(4, spacing - dot.r - 1.75) : 4;
  const strokeProps = {
    activeDot: showDots && spacing < 10 ? { r: activeRadius, stroke: "var(--foreground)", strokeWidth: 1 } : true,
    stroke: color,
    strokeWidth: 2,
    strokeDasharray: hasCasing && !showDots ? "6 4" : undefined,
    yAxisId: item.axis === "secondary" ? 1 : 0
  };
  return item.type === "area" ? /* @__PURE__ */ jsx(Area, {
    zIndex: AREA_LAYER,
    dataKey: item.key,
    ...strokeProps,
    fill: color,
    fillOpacity: 0.15,
    dot,
    connectNulls: false,
    stackId: item.stackId,
    isAnimationActive: false
  }) : /* @__PURE__ */ jsx(Line, {
    dataKey: item.key,
    ...strokeProps,
    dot,
    connectNulls: false,
    isAnimationActive: false
  });
}
function MeasurementTooltip({
  data,
  series,
  hasBars,
  valueFormatter
}) {
  const { density } = useChart2();
  const [tooltip, setTooltip] = useState(null);
  const size = useElementSize(tooltip);
  const range = useMemo(() => series && valueRange(data, [series.key]), [data, series]);
  const area = usePlotArea();
  const active = useActiveTooltipCoordinate();
  const label = useActiveTooltipLabel();
  const visible = useIsTooltipActive();
  const points = useActiveTooltipDataPoints();
  const axis = series?.axis === "secondary" ? 1 : 0;
  const scale = useYAxisScale(axis);
  const value = series && points?.[0]?.[series.key];
  const y = typeof value === "number" ? scale?.(value) : undefined;
  const xScale = useXAxisScale();
  const singleTrace = series && !hasBars;
  const guide = singleTrace && label != null ? xScale?.(label) : undefined;
  let maxWidth = area && Math.max(0, area.width - 16);
  if (area && guide != null) {
    const sideWidth = Math.max(guide - area.x, area.x + area.width - guide) - 12;
    if (sideWidth >= area.width * 0.65)
      maxWidth = Math.min(area.width - 16, sideWidth);
  }
  let x = area && active && active.x > area.x + area.width ? area.x + 4 : undefined;
  let horizontal;
  if (area && guide != null) {
    const right = area.x + area.width - 4;
    const width = size ? size.width + 2 : maxWidth ?? 0;
    if (guide + 8 + width <= right) {
      x = guide + 8;
      horizontal = `min(0px, calc(${right - x}px - 100%))`;
    } else {
      x = guide - 8;
      horizontal = `max(${area.x + 4 - x}px, -100%)`;
    }
  }
  let top;
  let translate = horizontal;
  if (area && y != null && range && scale) {
    const high = scale(range.high) ?? y;
    const low = scale(range.low) ?? y;
    const clearance = (size?.height ?? 0) + 12;
    const aboveFits = high - area.y >= clearance;
    const belowFits = area.y + area.height - low >= clearance;
    const below = aboveFits === belowFits ? aboveFits ? low - y <= y - high : y < area.y + area.height / 2 : belowFits;
    top = below ? (belowFits ? low : y) + 8 : (aboveFits ? high : y) - 8;
    if (!below)
      translate = `${horizontal ?? "0"} -100%`;
  }
  const offsetY = density === "compact" ? 18 : 12;
  return /* @__PURE__ */ jsxs(Fragment, {
    children: [
      visible && label != null && /* @__PURE__ */ jsxs(Fragment, {
        children: [
          !singleTrace && /* @__PURE__ */ jsx(ReferenceLine, {
            x: label,
            yAxisId: axis,
            stroke: "var(--background)",
            strokeWidth: 3,
            shapeRendering: "crispEdges",
            strokeDasharray: "4 4",
            zIndex: 320
          }),
          /* @__PURE__ */ jsx(ReferenceLine, {
            x: label,
            yAxisId: axis,
            stroke: singleTrace ? "var(--muted-foreground)" : "var(--foreground)",
            shapeRendering: "crispEdges",
            strokeDasharray: "4 4",
            zIndex: 321
          })
        ]
      }),
      /* @__PURE__ */ jsx(ChartTooltip2, {
        content: /* @__PURE__ */ jsx(ChartTooltipContent2, {
          htmlProps: series ? { ref: setTooltip } : undefined,
          className: "min-w-0 gap-0.5 px-1.5 py-[3px] wrap-anywhere shadow-xs [&>div]:gap-0.5",
          itemStyle: { columnGap: 4 },
          valueFormatter
        }),
        cursor: false,
        offset: { x: 10, y: offsetY },
        position: { x, y: top },
        wrapperStyle: { maxWidth, translate },
        isAnimationActive: false
      })
    ]
  });
}
function AnalyticsChart({
  label,
  data,
  index,
  series,
  valueFormatter,
  secondaryValueFormatter,
  showDots = false,
  baseline = "zero",
  density
}) {
  const casingId = useId();
  const primary = series.filter((item) => item.axis !== "secondary");
  const secondary = series.filter((item) => item.axis === "secondary");
  const hasBars = series.some((item) => item.type === "bar");
  const traces = series.filter((item) => item.type !== "bar");
  const hasCasing = hasBars && traces.length > 0;
  const casingStyle = hasCasing ? { "--chart-casing": `url("#${casingId}")` } : undefined;
  const config = Object.fromEntries(series.map((item) => [
    item.key,
    { label: item.label, icon: hasCasing && item.type !== "bar" ? TraceMark : undefined }
  ]));
  const axes = [
    { series: primary, formatter: valueFormatter, orientation: "left" },
    { series: secondary, formatter: secondaryValueFormatter, orientation: "right" }
  ];
  return /* @__PURE__ */ jsx(Chart3, {
    role: "region",
    "aria-label": label,
    density,
    config,
    style: casingStyle,
    className: "h-72 w-full aspect-auto [&_.recharts-area-curve]:[filter:var(--chart-casing,none)] [&_.recharts-line-curve]:[filter:var(--chart-casing,none)] [&_.recharts-area-dot]:[filter:var(--chart-casing,none)] [&_.recharts-line-dot]:[filter:var(--chart-casing,none)]",
    children: /* @__PURE__ */ jsxs(ComposedChart, {
      data,
      margin: PLOT_MARGIN,
      accessibilityLayer: true,
      "aria-label": label,
      children: [
        hasCasing && /* @__PURE__ */ jsx(SeriesCasing, {
          id: casingId
        }),
        /* @__PURE__ */ jsx(CartesianGrid, {
          vertical: false,
          stroke: "var(--input)",
          strokeDasharray: "2 4"
        }),
        /* @__PURE__ */ jsx(IndexAxis, {
          data,
          index,
          hasBars
        }),
        axes.map(({ series: axisSeries, formatter, orientation }, axisId) => {
          if (!axisSeries.length)
            return null;
          const axis = baseline === "data" && !axisSeries.some((item) => item.type === "bar") ? fitValueAxis(data, axisSeries.map((item) => item.key)) : undefined;
          return /* @__PURE__ */ jsx(YAxis, {
            yAxisId: axisId,
            orientation,
            tickLine: false,
            axisLine: false,
            tickFormatter: formatter,
            width: "auto",
            domain: axis?.domain,
            ticks: axis?.ticks
          }, orientation);
        }),
        /* @__PURE__ */ jsx(MeasurementTooltip, {
          data,
          series: traces.length === 1 ? traces[0] : undefined,
          hasBars,
          valueFormatter: (value, item) => {
            const formatter = secondary.some(({ key }) => key === item.dataKey) ? secondaryValueFormatter : valueFormatter;
            return formatter?.(value) ?? value.toLocaleString();
          }
        }),
        series.length > 1 && /* @__PURE__ */ jsx(ChartLegend2, {
          content: /* @__PURE__ */ jsx(ChartLegendContent2, {
            className: "pb-1.5"
          })
        }),
        series.map((item, i) => item.type === "bar" ? /* @__PURE__ */ jsx(Bar, {
          dataKey: item.key,
          fill: `var(--chart-${i % 5 + 1})`,
          yAxisId: item.axis === "secondary" ? 1 : 0,
          stackId: item.stackId,
          isAnimationActive: false
        }, item.key) : /* @__PURE__ */ jsx(SeriesMarks, {
          item,
          color: `var(--chart-${i % 5 + 1})`,
          showDots,
          count: data.length,
          hasCasing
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
