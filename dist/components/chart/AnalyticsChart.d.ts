import { type ReactElement } from "react";
import type { IDensityProps } from "../../density/types.js";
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
declare function AnalyticsChart({ label, data, index, series, valueFormatter, secondaryValueFormatter, showDots, baseline, density, }: AnalyticsChartProps): ReactElement;
type SparklineProps = IDensityProps & {
    label: string;
    values: readonly number[];
    type?: "line" | "area" | "bar";
};
declare function Sparkline({ label, values, type, density }: SparklineProps): ReactElement;
export { AnalyticsChart, Sparkline };
export type { AnalyticsChartProps, AnalyticsSeries, SparklineProps };
