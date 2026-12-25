import {
  AnalyticsButton
} from "./chunk-tcefvfr8.js";
import {
  useDensity
} from "./chunk-e6hk39ev.js";
import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  useDirection2
} from "./chunk-jpvw9xqy.js";

// src/components/chart/hooks/useChart.ts
import { useContext } from "react";

// src/components/chart/ChartContext.ts
import { createContext } from "react";
var ChartContext = createContext(null);

// src/components/chart/hooks/useChart.ts
function useChart2() {
  const context = useContext(ChartContext);
  if (!context)
    throw new Error("useChart must be used within a <ChartContainer />");
  return context;
}

// src/components/chart/ChartStyle.tsx
import cssesc from "cssesc";
import { jsx } from "react/jsx-runtime";
var themes = ["light", "dark"];
function ChartStyle2({ id, config }) {
  const colors = Object.entries(config).filter(([, item]) => item.theme ?? item.color);
  if (!colors.length)
    return null;
  return /* @__PURE__ */ jsx("style", {
    children: themes.map((theme) => `${theme === "dark" ? "[data-theme=dark] " : ""}[data-chart=${cssesc(id, { isIdentifier: true })}] {
${colors.map(([key, item]) => {
      const color = item.theme?.[theme] ?? item.color;
      return color ? `${cssesc(`--color-${key}`, { isIdentifier: true })}: ${color};` : "";
    }).join(`
`)}
}`).join(`
`)
  });
}

// src/components/chart/Chart.tsx
import { useId, useMemo } from "react";
import { ResponsiveContainer, Tooltip, Legend } from "recharts";
import sortBy from "es-toolkit/compat/sortBy";

// src/components/chart/getPayloadConfigFromPayload.ts
function isRecord(value) {
  return typeof value === "object" && value !== null;
}
function getPayloadConfigFromPayload(config, payload, key) {
  if (!isRecord(payload))
    return;
  const value = payload[key];
  const nested = isRecord(payload.payload) ? payload.payload[key] : undefined;
  const configLabelKey = typeof value === "string" ? value : typeof nested === "string" ? nested : key;
  return config[configLabelKey] ?? config[key];
}

// src/components/chart/Chart.tsx
import { jsx as jsx2, jsxs, Fragment } from "react/jsx-runtime";
function Chart3({
  id,
  dir,
  density,
  className,
  children,
  config,
  initialDimension = { width: 320, height: 200 },
  height,
  style,
  ...props
}) {
  const uniqueId = useId();
  const resolvedDensity = useDensity(density);
  const inheritedDirection = useDirection2();
  const direction = dir ?? inheritedDirection;
  const chartId = `chart-${id ?? uniqueId}`;
  return /* @__PURE__ */ jsx2(ChartContext.Provider, {
    value: { config, density: resolvedDensity, dir: direction, chartId },
    children: /* @__PURE__ */ jsxs("div", {
      id,
      dir: direction,
      "data-density": resolvedDensity,
      "data-slot": "chart",
      "data-chart": chartId,
      className: cn2("flex aspect-video min-w-0 justify-center text-xs [&_.recharts-cartesian-axis-tick-value[fill='#666']]:fill-muted-foreground! [&_.recharts-cartesian-grid_line[stroke='#ccc']]:stroke-border/50 [&_.recharts-curve.recharts-tooltip-cursor]:stroke-border [&_.recharts-dot[stroke='#fff']]:stroke-transparent [&_.recharts-layer]:outline-hidden [&_.recharts-polar-grid_[stroke='#ccc']]:stroke-border [&_.recharts-radial-bar-background-sector]:fill-muted [&_.recharts-rectangle.recharts-tooltip-cursor]:fill-muted [&_.recharts-reference-line_[stroke='#ccc']]:stroke-border [&_.recharts-sector]:outline-hidden [&_.recharts-sector[stroke='#fff']]:stroke-transparent [&_.recharts-surface]:outline-hidden", height !== undefined && "aspect-auto w-full", className),
      style: height === undefined ? style : { ...style, height },
      ...props,
      children: [
        /* @__PURE__ */ jsx2(ChartStyle2, {
          id: chartId,
          config
        }),
        /* @__PURE__ */ jsx2(ResponsiveContainer, {
          initialDimension,
          children
        })
      ]
    })
  });
}
function SeriesMark({ icon: Icon, color, children }) {
  return /* @__PURE__ */ jsx2("span", {
    "aria-hidden": "true",
    "data-slot": "chart-series-mark",
    className: "flex w-3 shrink-0 items-center justify-center self-stretch [&>svg]:size-3",
    style: { color },
    children: Icon ? /* @__PURE__ */ jsx2(Icon, {}) : children
  });
}
function ChartTooltipContent2({
  density,
  active,
  payload,
  className,
  indicator = "dot",
  hideLabel = false,
  hideIndicator = false,
  label,
  labelFormatter,
  valueFormatter,
  labelClassName,
  formatter,
  color,
  nameKey,
  labelKey,
  htmlProps,
  contentStyle,
  itemStyle,
  labelStyle,
  wrapperClassName,
  itemSorter
}) {
  const { config, density: chartDensity, dir, chartId } = useChart2();
  const tooltipLabel = useMemo(() => {
    if (hideLabel || !payload?.length)
      return null;
    const [item] = payload;
    const key = `${labelKey ?? item?.dataKey ?? item?.name ?? "value"}`;
    const itemConfig = getPayloadConfigFromPayload(config, item, key);
    const value = !labelKey && typeof label === "string" ? config[label]?.label ?? label : itemConfig?.label;
    if (labelFormatter)
      return /* @__PURE__ */ jsx2("div", {
        className: cn2("font-medium", labelClassName),
        style: labelStyle,
        children: labelFormatter(value, payload)
      });
    if (!value)
      return null;
    return /* @__PURE__ */ jsx2("div", {
      className: cn2("font-medium", labelClassName),
      style: labelStyle,
      children: value
    });
  }, [label, labelFormatter, payload, hideLabel, labelClassName, labelStyle, config, labelKey]);
  if (!active || !payload?.length)
    return null;
  const sortedPayload = itemSorter ? sortBy(payload, itemSorter) : payload;
  const nestLabel = payload.length === 1 && indicator !== "dot";
  return /* @__PURE__ */ jsxs("div", {
    role: "status",
    "data-slot": "chart-tooltip",
    "data-chart": chartId,
    dir,
    "data-density": density ?? chartDensity,
    ...htmlProps,
    className: cn2("grid min-w-32 items-start gap-control-gap rounded-md border border-frame-edge bg-popover p-panel text-xs text-popover-foreground shadow-frame", className, wrapperClassName, htmlProps?.className),
    style: { ...contentStyle, ...htmlProps?.style },
    children: [
      !nestLabel ? tooltipLabel : null,
      /* @__PURE__ */ jsx2("div", {
        className: "grid gap-control-gap",
        children: sortedPayload.filter((item) => item.type !== "none").map((item, index) => {
          const key = `${nameKey ?? item.name ?? item.dataKey ?? "value"}`;
          const itemConfig = getPayloadConfigFromPayload(config, item, key);
          const itemPayload = item.payload;
          const fill = typeof itemPayload === "object" && itemPayload !== null && "fill" in itemPayload ? itemPayload.fill : undefined;
          const indicatorColor = color ?? (typeof fill === "string" ? fill : item.color);
          const indicatorStyle = {
            "--color-bg": indicatorColor,
            "--color-border": indicatorColor
          };
          return /* @__PURE__ */ jsx2("div", {
            className: cn2("flex w-full flex-wrap items-stretch gap-control-gap", indicator === "dot" && "items-center"),
            style: itemStyle,
            children: formatter && item.value !== undefined && item.name !== undefined ? formatter(item.value, item.name, item, index, payload) : /* @__PURE__ */ jsxs(Fragment, {
              children: [
                (itemConfig?.icon || !hideIndicator) && /* @__PURE__ */ jsx2(SeriesMark, {
                  icon: itemConfig?.icon,
                  color: indicatorColor,
                  children: /* @__PURE__ */ jsx2("span", {
                    className: cn2("shrink-0 rounded-mark border-(--color-border) bg-(--color-bg)", {
                      "size-2.5": indicator === "dot",
                      "w-1 self-stretch": indicator === "line",
                      "w-0 self-stretch border-[1.5px] border-dashed bg-transparent": indicator === "dashed",
                      "my-0.5": nestLabel && indicator === "dashed"
                    }),
                    style: indicatorStyle
                  })
                }),
                /* @__PURE__ */ jsxs("div", {
                  className: cn2("flex flex-1 justify-between gap-control-gap leading-none", nestLabel ? "items-end" : "items-center"),
                  children: [
                    /* @__PURE__ */ jsxs("div", {
                      className: "grid gap-control-gap",
                      children: [
                        nestLabel ? tooltipLabel : null,
                        /* @__PURE__ */ jsx2("span", {
                          className: "text-muted-foreground",
                          children: itemConfig?.label ?? item.name
                        })
                      ]
                    }),
                    item.value != null && /* @__PURE__ */ jsx2("span", {
                      className: "font-mono font-medium tabular-nums",
                      children: typeof item.value === "number" ? valueFormatter?.(item.value) ?? item.value.toLocaleString() : String(item.value)
                    })
                  ]
                })
              ]
            })
          }, index);
        })
      })
    ]
  });
}
function ChartLegendContent2({
  density,
  className,
  hideIcon = false,
  payload,
  verticalAlign = "bottom",
  nameKey,
  onClick,
  onMouseEnter,
  onMouseLeave,
  formatter,
  htmlProps,
  labelStyle,
  inactiveColor
}) {
  const { config, density: chartDensity, dir, chartId } = useChart2();
  if (!payload?.length)
    return null;
  return /* @__PURE__ */ jsx2("div", {
    "data-slot": "chart-legend",
    "data-chart": chartId,
    dir,
    "data-density": density ?? chartDensity,
    ...htmlProps,
    className: cn2("flex items-center justify-center gap-panel", verticalAlign === "top" ? "pb-panel" : "pt-panel", className, htmlProps?.className),
    children: payload.filter((item) => item.type !== "none").map((item, index) => {
      const key = `${nameKey ?? item.dataKey ?? "value"}`;
      const itemConfig = getPayloadConfigFromPayload(config, item, key);
      const markColor = item.inactive ? inactiveColor : item.color;
      const content = /* @__PURE__ */ jsxs(Fragment, {
        children: [
          /* @__PURE__ */ jsx2(SeriesMark, {
            icon: hideIcon ? undefined : itemConfig?.icon,
            color: markColor,
            children: /* @__PURE__ */ jsx2("span", {
              className: "size-2 rounded-mark",
              style: { backgroundColor: markColor }
            })
          }),
          /* @__PURE__ */ jsx2("span", {
            className: "text-trim-cap",
            style: labelStyle,
            children: formatter ? formatter(itemConfig?.label ?? item.value, item, index) : itemConfig?.label ?? item.value
          })
        ]
      });
      const classes = "flex items-center gap-control-gap";
      return onClick ? /* @__PURE__ */ jsx2(AnalyticsButton, {
        component: "ChartLegendContent",
        type: "button",
        className: cn2(classes, "outline-none focus-visible:ring-2 focus-visible:ring-ring"),
        onClick: (event) => onClick(item, index, event),
        onMouseEnter: (event) => onMouseEnter?.(item, index, event),
        onMouseLeave: (event) => onMouseLeave?.(item, index, event),
        children: content
      }, index) : /* @__PURE__ */ jsx2("div", {
        className: classes,
        onMouseEnter: (event) => onMouseEnter?.(item, index, event),
        onMouseLeave: (event) => onMouseLeave?.(item, index, event),
        children: content
      }, index);
    })
  });
}
var ChartTooltip2 = Tooltip;
var ChartLegend2 = Legend;

export { useChart2, ChartStyle2, Chart3, ChartTooltipContent2, ChartLegendContent2, ChartTooltip2, ChartLegend2 };
