import type { JSX, ComponentProps } from "react";
import { AreaChart, Area, LineChart, Line, BarChart, Bar, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "../../chart/Chart.js";
import type { ChartConfig } from "../../chart/types.js";
import { cn } from "../../../utils/cn.js";
import { card } from "./constants.js";
import { take } from "../utils/range.js";

export type ChartVariant = "area" | "line" | "bars";
const CONFIG: ChartConfig = { amount: { label: "Value", color: "var(--primary)" } };
// Reserve room for the readout above the marks in these short plots.
const CHART_MARGIN = { top: 44, right: 5, bottom: 5, left: 5 };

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
  const data = take(points, visibleCount).map((amount, index) => ({ index, amount }));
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
  const domain = variant === "bars" ? [-0.5, Math.max(1, points.length) - 0.5] : [0, Math.max(1, points.length - 1)];
  const axes = (
    <>
      <XAxis dataKey="index" hide domain={domain} type="number" />
      <YAxis hide domain={[Math.min(0, ...points), Math.max(1, ...points)]} />
    </>
  );
  const tooltip = (
    <ChartTooltip content={<ChartTooltipContent hideLabel />} isAnimationActive={false} position={{ y: 0 }} />
  );
  return (
    <div
      data-testid="Chart"
      data-slot="chart-card"
      data-scroll="none"
      className={cn(card, "max-w-sm gap-2")}
      {...props}
    >
      <div className="flex flex-col gap-0.5">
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
      <ChartContainer config={CONFIG} height={140} initialDimension={{ width: 300, height: 140 }}>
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
