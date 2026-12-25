import { useState, type JSX, type ComponentProps } from "react";
import { AreaChart, Area, LineChart, Line, BarChart, Bar, Tooltip, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartTooltipContent } from "../../chart/Chart.js";
import type { ChartConfig } from "../../chart/types.js";
import { cn } from "../../../utils/cn.js";
import { card } from "./constants.js";
import { take } from "../utils/range.js";

export type ChartVariant = "area" | "line" | "bars";
const CHART_MARGIN = { top: 6, right: 6, bottom: 6, left: 6 };

export function Chart({
  label,
  value,
  delta,
  points,
  visibleCount,
  variant = "area",
  trend,
  upIsGood = true,
  ...props
}: IChartProps): JSX.Element {
  const [readout, setReadout] = useState<HTMLDivElement | null>(null);
  const config: ChartConfig = { amount: { label, color: "var(--primary)" } };
  const data = take(points, visibleCount).map((amount, index) => ({ index: index + 1, amount }));
  const direction =
    trend ??
    (delta === undefined
      ? undefined
      : /\d/.test(delta) && !/[1-9]/.test(delta)
        ? "flat"
        : /^\s*[-−–]/.test(delta)
          ? "down"
          : "up");
  const isGood = direction === "up" || direction === "down" ? (direction === "up") === upIsGood : undefined;
  // Bars are centred on their index, so the outer ones need half a step of room.
  const domain = variant === "bars" ? [0.5, Math.max(1, points.length) + 0.5] : [1, Math.max(2, points.length)];
  const axes = (
    <>
      <XAxis dataKey="index" hide domain={domain} type="number" />
      <YAxis hide domain={[Math.min(0, ...points), Math.max(1, ...points)]} />
    </>
  );
  // Recharts leaves an explicit portal in normal flow, so the readout shares the header instead of covering the plot.
  const tooltip = readout && (
    <Tooltip
      portal={readout}
      content={
        <ChartTooltipContent className="min-w-0 px-control-x py-1" labelFormatter={(point) => `Point ${point}`} />
      }
      isAnimationActive={false}
    />
  );
  return (
    <div
      data-testid="Chart"
      data-slot="chart-card"
      data-scroll="none"
      className={cn(card, "max-w-sm gap-2")}
      {...props}
    >
      <div className="grid min-h-14 grid-cols-2 items-start gap-control-gap">
        <div className="flex min-w-0 flex-col gap-0.5 wrap-anywhere">
          <span className="text-sm text-muted-foreground">{label}</span>
          <span className="text-base font-medium">{value}</span>
          {delta !== undefined && (
            <span
              data-trend={direction}
              className={cn(
                "text-sm tabular-nums",
                isGood === undefined ? "text-muted-foreground" : isGood ? "text-success" : "text-destructive",
              )}
            >
              {delta}
            </span>
          )}
        </div>
        <div ref={setReadout} className="min-w-0 wrap-anywhere" />
      </div>
      <ChartContainer config={config} height={140} initialDimension={{ width: 300, height: 140 }}>
        {variant === "bars" ? (
          <BarChart accessibilityLayer aria-label={`${label}: ${value}`} data={data} margin={CHART_MARGIN}>
            {axes}
            {tooltip}
            {/* A set size, because Recharts takes it from the shown points and draws a single one without width. */}
            <Bar
              dataKey="amount"
              fill="var(--color-amount)"
              barSize={`${80 / Math.max(1, points.length)}%`}
              isAnimationActive={false}
            />
          </BarChart>
        ) : variant === "line" ? (
          <LineChart accessibilityLayer aria-label={`${label}: ${value}`} data={data} margin={CHART_MARGIN}>
            {axes}
            {tooltip}
            <Line dataKey="amount" stroke="var(--color-amount)" dot={false} isAnimationActive={false} />
          </LineChart>
        ) : (
          <AreaChart accessibilityLayer aria-label={`${label}: ${value}`} data={data} margin={CHART_MARGIN}>
            {axes}
            {tooltip}
            <Area
              dataKey="amount"
              stroke="var(--color-amount)"
              fill="var(--color-amount)"
              fillOpacity={0.15}
              isAnimationActive={false}
            />
          </AreaChart>
        )}
      </ChartContainer>
    </div>
  );
}

interface IChartProps extends Omit<ComponentProps<"div">, "children" | "className" | "style"> {
  label: string;
  value: string;
  delta?: string;
  points: readonly number[];
  visibleCount: number;
  variant?: ChartVariant;
  trend?: "up" | "down" | "flat";
  upIsGood?: boolean;
}
