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
  useYAxisScale,
} from "recharts";
import { useId, useMemo, useState, type ComponentProps, type CSSProperties, type ReactElement } from "react";
import { useChart } from "./hooks/useChart.js";
import { useElementSize } from "../image-viewer/hooks/useElementSize.js";
import type { IDensityProps } from "../../density/types.js";
import { Chart, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from "./Chart.js";
type AnalyticsSeries = {
  key: string;
  label: string;
  type?: "line" | "area" | "bar";
  stackId?: string;
  /** Draw a series with a different unit against the secondary axis. */
  axis?: "primary" | "secondary";
};
type AnalyticsChartProps = IDensityProps & {
  label: string;
  data: Record<string, string | number | null>[];
  showDots?: boolean;
  index: string;
  series: readonly AnalyticsSeries[];
  valueFormatter?: (value: number) => string;
  /** Formats secondary-axis ticks and tooltip values. Defaults to locale-formatted numbers. */
  secondaryValueFormatter?: (value: number) => string;
  /**
   * Where the value axis starts. `"zero"` (the default) suits bars and totals; `"data"` fits the axis to the values, so a
   * change of a few units in a series far from zero stays visible. A chart with a bar series always starts at zero.
   */
  baseline?: "zero" | "data";
};

/** Space between the plot and the index labels, which also keeps the lowest value label clear of them. */
const INDEX_TICK_MARGIN = 11;
/** The smallest gap between index labels, with both endpoints taking priority. */
const INDEX_TICK_GAP = 6;
const DATE_TICK_GAP = 4;

/** Space above the plot, so the highest value label centres on its line instead of being pushed inside the chart. */
const PLOT_MARGIN = { top: 12, right: 12, bottom: 5, left: 12 };

interface IValueAxis {
  domain: [number, number];
  ticks: number[];
}

/** The smallest of 1, 2 or 5 times a power of ten that is at least `rough`. */
function niceStep(rough: number): number {
  const power = 10 ** Math.floor(Math.log10(rough));
  return ([1, 2, 5, 10].find((multiple) => multiple * power >= rough) ?? 10) * power;
}

function valueRange(
  data: AnalyticsChartProps["data"],
  keys: readonly string[],
): { low: number; high: number } | undefined {
  let low = Infinity;
  let high = -Infinity;
  for (const row of data) {
    for (const key of keys) {
      const value = row[key];
      if (typeof value !== "number" || !Number.isFinite(value)) continue;
      low = Math.min(low, value);
      high = Math.max(high, value);
    }
  }
  return low <= high ? { low, high } : undefined;
}

/**
 * Fits the value axis to the data: a margin of a quarter of the span on each side (a tenth of the value when every
 * value is equal, so a flat series sits inside the plot rather than on its edge), widened to about four round steps.
 */
function fitValueAxis(data: AnalyticsChartProps["data"], keys: readonly string[]): IValueAxis | undefined {
  const range = valueRange(data, keys);
  if (!range) return undefined;
  const { low, high } = range;
  const margin = (high - low) / 4 || Math.abs(high) / 10 || 1;
  const step = niceStep((high - low + 2 * margin) / 4);
  const [start, end] = [Math.floor((low - margin) / step) * step, Math.ceil((high + margin) / step) * step];
  const ticks = Array.from({ length: Math.round((end - start) / step) + 1 }, (_, i) => start + i * step);
  return { domain: [start, end], ticks };
}

/** Leave room for half of each endpoint label outside the data, using the axis gutters first.
 * Bar categories already include half a band on each side. Padding the scale keeps labels,
 * tick marks, guides and readings on the same coordinate. */
function IndexAxis({
  data,
  index,
  hasBars,
}: Pick<AnalyticsChartProps, "data" | "index"> & { hasBars: boolean }): ReactElement {
  const area = usePlotArea();
  const width = useChartWidth();
  const padding = useMemo(() => {
    if (!area || !width || hasBars || data.length < 2) return undefined;
    // Reserve half the label width at up to 7.5px per character, plus 8px of clearance.
    const inset = (row: (typeof data)[number] | undefined, gutter: number): number =>
      Math.min(area.width / 4, Math.max(0, String(row?.[index] ?? "").length * 3.75 + 8 - gutter));
    return { left: inset(data[0], area.x), right: inset(data.at(-1), width - area.x - area.width) };
  }, [area, width, data, hasBars, index]);
  // Thin equally wide dates across the whole range, keeping both endpoints. Greedy
  // thinning can leave the last interval nearly twice as wide as the others.
  const dates = useMemo(() => {
    if (!area || area.width <= 0 || !padding || data.length < 3) return undefined;
    const domain = data.map((row) => row[index]);
    if (!domain.every((value): value is string => typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value)))
      return undefined;
    const span = area.width - padding.left - padding.right;
    // At the largest density each ten-character date takes up to 72px.
    const step = span / (domain.length - 1);
    const stride = Math.ceil((72 + DATE_TICK_GAP) / step);
    const intervals = Math.max(1, Math.floor((domain.length - 1) / stride));
    const ticks = Array.from(
      { length: intervals + 1 },
      (_, i) => domain[Math.round((i * (domain.length - 1)) / intervals)]!,
    );
    return { domain, ticks, crowded: span / intervals < 82 };
  }, [area, data, index, padding]);
  return (
    <XAxis
      dataKey={index}
      domain={dates?.domain}
      ticks={dates?.ticks}
      tick={dates?.crowded ? { letterSpacing: "-0.025em" } : undefined}
      padding={padding}
      tickLine={{ stroke: "var(--muted-foreground)" }}
      tickSize={5}
      axisLine={false}
      interval="preserveStartEnd"
      minTickGap={dates ? DATE_TICK_GAP : INDEX_TICK_GAP}
      tickMargin={INDEX_TICK_MARGIN}
    />
  );
}

function usePointSpacing(count: number): number {
  const ticks = useXAxisTicks();
  const first = ticks?.[0];
  const last = ticks?.at(-1);
  return first && last && first !== last && count > 1
    ? Math.abs(last.coordinate - first.coordinate) / (count - 1)
    : Number.POSITIVE_INFINITY;
}

/** Above the bars (300) and below the lines (400), so a bar never hides an area's line. */
const AREA_LAYER = 350;

// Keep the line and dot legible at the legend's 12px size.
function TraceMark(): ReactElement {
  return <GitCommitHorizontalIcon size={12} absoluteStrokeWidth />;
}

interface ICasingStyle extends CSSProperties {
  "--chart-casing"?: string;
}

function SeriesCasing({ id }: { id: string }): ReactElement | null {
  const area = usePlotArea();
  if (!area) return null;
  return (
    <defs>
      <filter
        id={id}
        filterUnits="userSpaceOnUse"
        x={area.x - 8}
        y={area.y - 8}
        width={area.width + 16}
        height={area.height + 16}
      >
        <feMorphology in="SourceAlpha" operator="dilate" radius="2" result="outer" />
        <feFlood floodColor="black" />
        <feComposite in2="outer" operator="in" result="outer-casing" />
        <feMorphology in="SourceAlpha" operator="dilate" radius="1" result="inner" />
        <feFlood floodColor="white" />
        <feComposite in2="inner" operator="in" result="inner-casing" />
        <feMerge>
          <feMergeNode in="outer-casing" />
          <feMergeNode in="inner-casing" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
  );
}

interface ISeriesMarksProps {
  item: AnalyticsSeries;
  color: string;
  showDots: boolean;
  count: number;
  hasCasing: boolean;
}

/** Keep neighbouring samples distinct even while a larger active marker is drawn on top. */
function SeriesMarks({ item, color, showDots, count, hasCasing }: ISeriesMarksProps): ReactElement {
  const spacing = usePointSpacing(count);
  // Reserve a two-pixel gap between samples. When even a one-pixel core
  // won't fit, show only the selected reading against the line.
  const dot = showDots &&
    spacing >= 4 && {
      r: Math.max(0.5, Math.min(3, spacing / 4, (spacing - 3.5) / 2)),
      strokeWidth: 1,
    };
  const activeRadius = dot ? Math.min(4, spacing - dot.r - 1.75) : 4;
  const strokeProps = {
    activeDot: showDots && spacing < 10 ? { r: activeRadius, stroke: "var(--foreground)", strokeWidth: 1 } : true,
    stroke: color,
    strokeWidth: 2,
    strokeDasharray: hasCasing && !showDots ? "6 4" : undefined,
    yAxisId: item.axis === "secondary" ? 1 : 0,
  };
  return item.type === "area" ? (
    <Area
      zIndex={AREA_LAYER}
      dataKey={item.key}
      {...strokeProps}
      fill={color}
      fillOpacity={0.15}
      dot={dot}
      connectNulls={false}
      stackId={item.stackId}
      isAnimationActive={false}
    />
  ) : (
    <Line dataKey={item.key} {...strokeProps} dot={dot} connectNulls={false} isAnimationActive={false} />
  );
}

function MeasurementTooltip({
  data,
  series,
  hasBars,
  valueFormatter,
}: Pick<ComponentProps<typeof ChartTooltipContent>, "valueFormatter"> &
  Pick<AnalyticsChartProps, "data"> & { series?: AnalyticsSeries; hasBars: boolean }): ReactElement {
  const { density } = useChart();
  const [tooltip, setTooltip] = useState<HTMLDivElement | null>(null);
  const size = useElementSize(tooltip);
  const range = useMemo(() => series && valueRange(data, [series.key]), [data, series]);
  const area = usePlotArea();
  const active = useActiveTooltipCoordinate();
  const label = useActiveTooltipLabel();
  const visible = useIsTooltipActive();
  const points = useActiveTooltipDataPoints<AnalyticsChartProps["data"][number]>();
  const axis = series?.axis === "secondary" ? 1 : 0;
  const scale = useYAxisScale(axis);
  const value = series && points?.[0]?.[series.key];
  const y = typeof value === "number" ? scale?.(value) : undefined;

  // Recharts can retain the old keyboard coordinate on resize. Place the guide by category.
  const xScale = useXAxisScale();
  const singleTrace = series && !hasBars;
  const guide = singleTrace && label != null ? xScale?.(label) : undefined;
  let maxWidth = area && Math.max(0, area.width - 16);
  if (area && guide != null) {
    // Near either end, allow the label to wrap before it reaches the guide.
    // In the middle keep the tooltip wide enough to read above or below the point.
    const sideWidth = Math.max(guide - area.x, area.x + area.width - guide) - 12;
    if (sideWidth >= area.width * 0.65) maxWidth = Math.min(area.width - 16, sideWidth);
  }
  let x = area && active && active.x > area.x + area.width ? area.x + 4 : undefined;
  let horizontal: string | undefined;
  if (area && guide != null) {
    // Use the measurement to pick a side, but clamp against the live border box.
    // A reflow can change the tooltip width a frame before ResizeObserver fires.
    const right = area.x + area.width - 4;
    const width = size ? size.width + 2 : (maxWidth ?? 0);
    if (guide + 8 + width <= right) {
      x = guide + 8;
      horizontal = `min(0px, calc(${right - x}px - 100%))`;
    } else {
      x = guide - 8;
      horizontal = `max(${area.x + 4 - x}px, -100%)`;
    }
  }
  // Anchor beside the series, away from the active marker. Use the nearest clear edge
  // when the entire series fits on one side. Otherwise prioritise the selected reading.
  let top: number | undefined;
  let translate = horizontal;
  if (area && y != null && range && scale) {
    const high = scale(range.high) ?? y;
    const low = scale(range.low) ?? y;
    const clearance = (size?.height ?? 0) + 12; // 2px border, 2px plot inset and 8px marker gap
    const aboveFits = high - area.y >= clearance;
    const belowFits = area.y + area.height - low >= clearance;
    const below =
      aboveFits === belowFits ? (aboveFits ? low - y <= y - high : y < area.y + area.height / 2) : belowFits;
    top = below ? (belowFits ? low : y) + 8 : (aboveFits ? high : y) - 8;
    if (!below) translate = `${horizontal ?? "0"} -100%`;
  }
  // The keyboard cursor stays at mid-height. A compact legend leaves a taller plot below it.
  const offsetY = density === "compact" ? 18 : 12;
  return (
    <>
      {visible && label != null && (
        <>
          {/* A contrasting edge keeps the guide visible across both the bars and the plot. */}
          {!singleTrace && (
            <ReferenceLine
              x={label}
              yAxisId={axis}
              stroke="var(--background)"
              strokeWidth={3}
              shapeRendering="crispEdges"
              strokeDasharray="4 4"
              zIndex={320}
            />
          )}
          <ReferenceLine
            x={label}
            yAxisId={axis}
            stroke={singleTrace ? "var(--muted-foreground)" : "var(--foreground)"}
            shapeRendering="crispEdges"
            strokeDasharray="4 4"
            zIndex={321}
          />
        </>
      )}
      <ChartTooltip
        content={
          <ChartTooltipContent
            htmlProps={series ? { ref: setTooltip } : undefined}
            className="min-w-0 gap-0.5 px-1.5 py-[3px] wrap-anywhere shadow-xs [&>div]:gap-0.5"
            itemStyle={{ columnGap: 4 }}
            valueFormatter={valueFormatter}
          />
        }
        cursor={false}
        offset={{ x: 10, y: offsetY }}
        position={{ x, y: top }}
        wrapperStyle={{ maxWidth, translate }}
        isAnimationActive={false}
      />
    </>
  );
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
  density,
}: AnalyticsChartProps): ReactElement {
  const casingId = useId();
  const primary = series.filter((item) => item.axis !== "secondary");
  const secondary = series.filter((item) => item.axis === "secondary");
  const hasBars = series.some((item) => item.type === "bar");
  const traces = series.filter((item) => item.type !== "bar");
  const hasCasing = hasBars && traces.length > 0;
  const casingStyle: ICasingStyle | undefined = hasCasing ? { "--chart-casing": `url("#${casingId}")` } : undefined;
  const config = Object.fromEntries(
    series.map((item) => [
      item.key,
      { label: item.label, icon: hasCasing && item.type !== "bar" ? TraceMark : undefined },
    ]),
  );
  const axes = [
    { series: primary, formatter: valueFormatter, orientation: "left" },
    { series: secondary, formatter: secondaryValueFormatter, orientation: "right" },
  ] as const;
  return (
    <Chart
      role="region"
      aria-label={label}
      density={density}
      config={config}
      style={casingStyle}
      className="h-72 w-full aspect-auto [&_.recharts-area-curve]:[filter:var(--chart-casing,none)] [&_.recharts-line-curve]:[filter:var(--chart-casing,none)] [&_.recharts-area-dot]:[filter:var(--chart-casing,none)] [&_.recharts-line-dot]:[filter:var(--chart-casing,none)]"
    >
      <ComposedChart data={data} margin={PLOT_MARGIN} accessibilityLayer aria-label={label}>
        {hasCasing && <SeriesCasing id={casingId} />}
        <CartesianGrid vertical={false} stroke="var(--input)" strokeDasharray="2 4" />
        <IndexAxis data={data} index={index} hasBars={hasBars} />
        {axes.map(({ series: axisSeries, formatter, orientation }, axisId) => {
          if (!axisSeries.length) return null;
          const axis =
            baseline === "data" && !axisSeries.some((item) => item.type === "bar")
              ? fitValueAxis(
                  data,
                  axisSeries.map((item) => item.key),
                )
              : undefined;
          return (
            <YAxis
              key={orientation}
              yAxisId={axisId}
              orientation={orientation}
              tickLine={false}
              axisLine={false}
              tickFormatter={formatter}
              width="auto"
              domain={axis?.domain}
              ticks={axis?.ticks}
            />
          );
        })}
        <MeasurementTooltip
          data={data}
          series={traces.length === 1 ? traces[0] : undefined}
          hasBars={hasBars}
          valueFormatter={(value, item) => {
            const formatter = secondary.some(({ key }) => key === item.dataKey)
              ? secondaryValueFormatter
              : valueFormatter;
            return formatter?.(value) ?? value.toLocaleString();
          }}
        />
        {/* A single series is named by the chart's own title, so only two or more get a legend. */}
        {series.length > 1 && <ChartLegend content={<ChartLegendContent className="pb-1.5" />} />}
        {series.map((item, i) =>
          item.type === "bar" ? (
            <Bar
              key={item.key}
              dataKey={item.key}
              fill={`var(--chart-${(i % 5) + 1})`}
              yAxisId={item.axis === "secondary" ? 1 : 0}
              stackId={item.stackId}
              isAnimationActive={false}
            />
          ) : (
            <SeriesMarks
              key={item.key}
              item={item}
              color={`var(--chart-${(i % 5) + 1})`}
              showDots={showDots}
              count={data.length}
              hasCasing={hasCasing}
            />
          ),
        )}
      </ComposedChart>
    </Chart>
  );
}
type SparklineProps = IDensityProps & {
  label: string;
  values: readonly number[];
  type?: "line" | "area" | "bar";
};
function Sparkline({ label, values, type = "line", density }: SparklineProps): ReactElement {
  const data = values.map((value) => ({ value }));
  const config = { value: { label, color: "var(--chart-1)" } };
  return (
    <Chart
      role="img"
      aria-label={`${label}: ${values.join(", ")}`}
      density={density}
      config={config}
      className="h-12 w-32 aspect-auto"
    >
      <ComposedChart data={data} accessibilityLayer={false}>
        {type === "bar" ? (
          <Bar dataKey="value" fill="var(--chart-1)" isAnimationActive={false} />
        ) : type === "area" ? (
          <Area
            dataKey="value"
            stroke="var(--chart-1)"
            fill="var(--chart-1)"
            fillOpacity={0.15}
            isAnimationActive={false}
          />
        ) : (
          <Line dataKey="value" stroke="var(--chart-1)" dot={false} isAnimationActive={false} />
        )}
      </ComposedChart>
    </Chart>
  );
}
export { AnalyticsChart, Sparkline };
export type { AnalyticsChartProps, AnalyticsSeries, SparklineProps };
