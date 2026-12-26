import { AnalyticsButton } from "../analytics/AnalyticsButton.js";
import type { ComponentProps, ComponentType, ReactElement } from "react";
import type { ChartProps, ChartTooltipContentProps, ChartLegendContentProps, ChartIndicatorStyle } from "./types.js";
import { cloneElement, isValidElement, useContext, useId, useLayoutEffect, useMemo, useRef } from "react";
import { DefaultTooltipContent, ResponsiveContainer, Tooltip, Legend, type TooltipContentProps } from "recharts";
import { useMergedRefs } from "@base-ui/utils/useMergedRefs";
import sortBy from "es-toolkit/compat/sortBy";
import { ChartContext } from "./ChartContext.js";
import { getPayloadConfigFromPayload } from "./getPayloadConfigFromPayload.js";
import { useChart } from "./hooks/useChart.js";
import { useDensity } from "../../hooks/useDensity.js";
import { cn } from "../../utils/cn.js";
import { ChartStyle } from "./ChartStyle.js";
import { useDirection } from "../DirectionProvider.js";

function Chart({
  id,
  dir,
  density,
  className,
  children,
  config,
  initialDimension = { width: 320, height: 200 },
  height,
  style,
  ref,
  ...props
}: ChartProps): ReactElement {
  const uniqueId = useId();
  const resolvedDensity = useDensity(density);
  const inheritedDirection = useDirection();
  const direction = dir ?? inheritedDirection;
  const chartId = `chart-${id ?? uniqueId}`;
  const root = useRef<HTMLDivElement>(null);
  const mergedRef = useMergedRefs(root, ref);
  return (
    <ChartContext.Provider value={{ config, density: resolvedDensity, dir: direction, chartId, root }}>
      <div
        ref={mergedRef}
        id={id}
        dir={direction}
        data-density={resolvedDensity}
        data-slot="chart"
        data-chart={chartId}
        className={cn(
          "flex aspect-video min-w-0 justify-center text-xs [&_.recharts-cartesian-axis-tick-value[fill='#666']]:fill-muted-foreground! [&_.recharts-cartesian-grid_line[stroke='#ccc']]:stroke-border/50 [&_.recharts-curve.recharts-tooltip-cursor]:stroke-border [&_.recharts-dot[stroke='#fff']]:stroke-transparent [&_.recharts-layer]:outline-hidden [&_.recharts-polar-grid_[stroke='#ccc']]:stroke-border [&_.recharts-radial-bar-background-sector]:fill-muted [&_.recharts-rectangle.recharts-tooltip-cursor]:fill-muted [&_.recharts-reference-line_[stroke='#ccc']]:stroke-border [&_.recharts-sector]:outline-hidden [&_.recharts-sector[stroke='#fff']]:stroke-transparent [&_.recharts-surface]:outline-hidden [&_.recharts-surface:focus-visible]:-outline-offset-1 [&_.recharts-surface:focus-visible]:outline-1 [&_.recharts-surface:focus-visible]:outline-solid [&_.recharts-surface:focus-visible]:outline-muted-foreground",
          height !== undefined && "aspect-auto w-full",
          className,
        )}
        style={height === undefined ? style : { ...style, height }}
        {...props}
      >
        <ChartStyle id={chartId} config={config} />
        <ResponsiveContainer initialDimension={initialDimension}>{children}</ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  );
}

interface ISeriesMarkProps {
  /** The series' icon from the chart config, drawn in its colour in place of the swatch. */
  icon?: ComponentType;
  firstLine?: boolean;
  color: string | undefined;
  children: ReactElement | null | false;
}

/** One width for a series' icon or swatch, so the names beside them line up. */
function SeriesMark({ icon: Icon, color, children, firstLine }: ISeriesMarkProps): ReactElement {
  return (
    <span
      aria-hidden="true"
      data-slot="chart-series-mark"
      className={cn(
        "flex w-3 shrink-0 items-center justify-center [&>svg]:size-3",
        firstLine ? "h-[1lh] self-start leading-tight" : "self-stretch",
      )}
      style={{ color }}
    >
      {Icon ? <Icon /> : children}
    </span>
  );
}

function ChartTooltipContent({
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
  itemSorter,
}: ChartTooltipContentProps): ReactElement | null {
  const { config, density: chartDensity, dir, chartId } = useChart();
  const tooltipLabel = useMemo(() => {
    if (hideLabel || !payload?.length) return null;
    const [item] = payload;
    const key = `${labelKey ?? item?.dataKey ?? item?.name ?? "value"}`;
    const itemConfig = getPayloadConfigFromPayload(config, item, key);
    const hasAxisLabel = typeof label === "string" || typeof label === "number";
    const value = !labelKey && hasAxisLabel ? (config[label]?.label ?? label) : itemConfig?.label;
    if (labelFormatter)
      return (
        <div className={cn("font-medium", labelClassName)} style={labelStyle}>
          {labelFormatter(value, payload)}
        </div>
      );
    if (!value && value !== 0) return null;
    return (
      <div className={cn("font-medium", labelClassName)} style={labelStyle}>
        {value}
      </div>
    );
  }, [label, labelFormatter, payload, hideLabel, labelClassName, labelStyle, config, labelKey]);
  if (!active || !payload?.length) return null;
  const sortedPayload = itemSorter ? sortBy(payload, itemSorter) : payload;
  const nestLabel = payload.length === 1 && indicator !== "dot";
  return (
    <div
      role="status"
      data-slot="chart-tooltip"
      data-chart={chartId}
      dir={dir}
      data-density={density ?? chartDensity}
      {...htmlProps}
      className={cn(
        "grid min-w-32 items-start gap-control-gap rounded-md border border-frame-edge bg-popover p-panel text-xs text-popover-foreground shadow-frame",
        className,
        wrapperClassName,
        htmlProps?.className,
      )}
      style={{ ...contentStyle, ...htmlProps?.style }}
    >
      {!nestLabel ? tooltipLabel : null}
      <div className="grid gap-control-gap">
        {sortedPayload
          .filter((item) => item.type !== "none")
          .map((item, index) => {
            const key = `${nameKey ?? item.name ?? item.dataKey ?? "value"}`;
            const itemConfig = getPayloadConfigFromPayload(config, item, key);
            const itemPayload: unknown = item.payload;
            const fill: unknown =
              typeof itemPayload === "object" && itemPayload !== null && "fill" in itemPayload
                ? itemPayload.fill
                : undefined;
            const indicatorColor = color ?? (typeof fill === "string" ? fill : item.color);
            const indicatorStyle: ChartIndicatorStyle = {
              "--color-bg": indicatorColor,
              "--color-border": indicatorColor,
            };
            return (
              <div
                key={index}
                className={cn(
                  "flex w-full flex-wrap items-stretch gap-control-gap",
                  indicator === "dot" && "items-center",
                )}
                style={itemStyle}
              >
                {formatter && item.value !== undefined && item.name !== undefined ? (
                  formatter(item.value, item.name, item, index, payload)
                ) : (
                  <>
                    {(itemConfig?.icon || !hideIndicator) && (
                      <SeriesMark icon={itemConfig?.icon} color={indicatorColor} firstLine={indicator === "dot"}>
                        <span
                          className={cn("shrink-0 rounded-mark border-(--color-border) bg-(--color-bg)", {
                            "size-2.5": indicator === "dot",
                            "w-1 self-stretch": indicator === "line",
                            "w-0 self-stretch border-[1.5px] border-dashed bg-transparent": indicator === "dashed",
                            "my-0.5": nestLabel && indicator === "dashed",
                          })}
                          style={indicatorStyle}
                        />
                      </SeriesMark>
                    )}
                    <div
                      className={cn(
                        "flex min-w-0 flex-1 flex-wrap justify-between gap-control-gap leading-tight",
                        nestLabel ? "items-end" : "items-center",
                      )}
                    >
                      <div className="grid gap-control-gap">
                        {nestLabel ? tooltipLabel : null}
                        <span className="text-muted-foreground">{itemConfig?.label ?? item.name}</span>
                      </div>
                      {item.value != null && (
                        <span className="max-w-full font-mono font-medium tabular-nums">
                          {typeof item.value === "number"
                            ? (valueFormatter?.(item.value, item) ?? item.value.toLocaleString())
                            : String(item.value)}
                        </span>
                      )}
                    </div>
                  </>
                )}
              </div>
            );
          })}
      </div>
    </div>
  );
}

function ChartLegendContent({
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
  inactiveColor,
}: ChartLegendContentProps): ReactElement | null {
  const { config, density: chartDensity, dir, chartId } = useChart();
  if (!payload?.length) return null;
  return (
    <div
      data-slot="chart-legend"
      data-chart={chartId}
      dir={dir}
      data-density={density ?? chartDensity}
      {...htmlProps}
      className={cn(
        "flex flex-wrap items-center justify-center gap-panel",
        verticalAlign === "top" ? "pb-panel" : "pt-panel",
        onClick && (verticalAlign === "top" ? "px-1 pt-1" : "px-1 pb-1"),
        className,
        htmlProps?.className,
      )}
    >
      {payload
        .filter((item) => item.type !== "none")
        .map((item, index) => {
          const key = `${nameKey ?? item.dataKey ?? "value"}`;
          const itemConfig = getPayloadConfigFromPayload(config, item, key);
          const markColor = item.inactive ? inactiveColor : item.color;
          const content = (
            <>
              <SeriesMark icon={hideIcon ? undefined : itemConfig?.icon} color={markColor}>
                <span className="size-2 rounded-mark" style={{ backgroundColor: markColor }} />
              </SeriesMark>
              <span className={cn("text-trim-cap", onClick && item.inactive && "line-through")} style={labelStyle}>
                {formatter
                  ? formatter(itemConfig?.label ?? item.value, item, index)
                  : (itemConfig?.label ?? item.value)}
              </span>
            </>
          );
          const classes = "flex items-center gap-control-gap";
          return onClick ? (
            <AnalyticsButton
              component="ChartLegendContent"
              key={index}
              type="button"
              aria-pressed={item.inactive === undefined ? undefined : !item.inactive}
              className={cn(
                classes,
                "min-h-7 rounded-sm border border-input bg-field px-2 py-1 leading-normal outline-none hover:bg-muted focus-visible:border-focus focus-visible:ring-(length:--focus-extra) focus-visible:ring-focus aria-[pressed=false]:text-muted-foreground",
              )}
              onClick={(event) => onClick(item, index, event)}
              onMouseEnter={(event) => onMouseEnter?.(item, index, event)}
              onMouseLeave={(event) => onMouseLeave?.(item, index, event)}
            >
              {content}
            </AnalyticsButton>
          ) : (
            <div
              key={index}
              className={classes}
              onMouseEnter={(event) => onMouseEnter?.(item, index, event)}
              onMouseLeave={(event) => onMouseLeave?.(item, index, event)}
            >
              {content}
            </div>
          );
        })}
    </div>
  );
}

type ChartTooltipProps = ComponentProps<typeof Tooltip>;

interface IPortalTooltipProps {
  content: ChartTooltipProps["content"];
  tooltip: TooltipContentProps;
}

function portalOffset(
  point: number,
  size: number,
  edge: number,
  gap: number,
  reverse: boolean,
  fixed: boolean,
): number {
  const inset = 8;
  const near = point - size - gap;
  const far = point + gap;
  const limit = edge - size - inset;
  const preferred = reverse ? (near >= inset ? near : far) : far <= limit ? far : near;
  return Math.max(inset, Math.min(limit, fixed ? point : preferred));
}

// Recharts delegates positioning to the caller when given an explicit portal.
function PortalTooltip({ content: Content, tooltip }: IPortalTooltipProps): ReactElement | null {
  const { root } = useChart();
  const box = useRef<HTMLDivElement>(null);
  const { active, coordinate, offset = 10, position, reverseDirection } = tooltip;
  const x = position?.x ?? coordinate?.x;
  const y = position?.y ?? coordinate?.y;
  useLayoutEffect(() => {
    const element = box.current;
    const wrapper = root.current?.querySelector<HTMLElement>(".recharts-wrapper");
    const view = element?.ownerDocument.defaultView;
    if (!element || !wrapper || !view || x === undefined || y === undefined) return;
    const place = (): void => {
      const chart = wrapper.getBoundingClientRect();
      const { width, height } = element.getBoundingClientRect();
      const viewport = element.ownerDocument.documentElement;
      const gapX = typeof offset === "number" ? offset : offset.x;
      const gapY = typeof offset === "number" ? offset : offset.y;
      const pointX = chart.left + x * (wrapper.offsetWidth ? chart.width / wrapper.offsetWidth : 1);
      const pointY = chart.top + y * (wrapper.offsetHeight ? chart.height / wrapper.offsetHeight : 1);
      const left = portalOffset(
        pointX,
        width,
        viewport.clientWidth,
        gapX,
        !!reverseDirection?.x,
        position?.x !== undefined,
      );
      const top = portalOffset(
        pointY,
        height,
        viewport.clientHeight,
        gapY,
        !!reverseDirection?.y,
        position?.y !== undefined,
      );
      element.style.left = `${left}px`;
      element.style.top = `${top}px`;
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(element);
    observer.observe(wrapper);
    view.addEventListener("resize", place);
    view.addEventListener("scroll", place, true);
    return () => {
      observer.disconnect();
      view.removeEventListener("resize", place);
      view.removeEventListener("scroll", place, true);
    };
  }, [root, active, x, y, offset, position, reverseDirection]);
  if (!active || !tooltip.payload.length || x === undefined || y === undefined) return null;
  return (
    <div ref={box} className="pointer-events-none fixed z-50 w-max max-w-[calc(100vw-1rem)]">
      {isValidElement<TooltipContentProps>(Content) ? (
        cloneElement(Content, tooltip)
      ) : typeof Content === "function" ? (
        <Content {...tooltip} />
      ) : (
        <DefaultTooltipContent {...tooltip} />
      )}
    </div>
  );
}

function ChartTooltip({ portal, content, ...props }: ChartTooltipProps): ReactElement {
  const chart = useContext(ChartContext);
  return (
    <Tooltip
      {...props}
      portal={portal}
      content={portal && chart ? (tooltip) => <PortalTooltip content={content} tooltip={tooltip} /> : content}
    />
  );
}
const ChartLegend = Legend;
export {
  Chart,
  Chart as ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  ChartStyle,
};
