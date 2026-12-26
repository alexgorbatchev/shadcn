import type { ComponentProps, ComponentType, CSSProperties, ReactNode, RefObject } from "react";
import type { DefaultLegendContentProps, DefaultTooltipContentProps, ResponsiveContainer, TooltipValueType } from "recharts";
import type { Density, IDensityProps } from "../../density/types.js";
import type { ResolvedTheme } from "../../theme/types.js";
export type ChartConfig = Record<string, {
    label?: ReactNode;
    icon?: ComponentType;
} & ({
    color?: string;
    theme?: never;
} | {
    color?: never;
    theme: Record<ResolvedTheme, string>;
})>;
export interface IChartContextValue {
    config: ChartConfig;
    density: Density;
    dir: string;
    chartId: string;
    root: RefObject<HTMLDivElement | null>;
}
export type ChartProps = ComponentProps<"div"> & IDensityProps & {
    config: ChartConfig;
    children: ComponentProps<typeof ResponsiveContainer>["children"];
    initialDimension?: ComponentProps<typeof ResponsiveContainer>["initialDimension"];
    /** A fixed height, such as `192` or `"12rem"`; the chart then fills the available width instead of keeping 16:9. */
    height?: CSSProperties["height"];
};
export type ChartStyleProps = {
    id: string;
    config: ChartConfig;
};
export type ChartIndicatorStyle = CSSProperties & {
    "--color-bg"?: string;
    "--color-border"?: string;
};
export type ChartTooltipContentProps = Omit<DefaultTooltipContentProps<TooltipValueType, number | string>, "accessibilityLayer"> & IDensityProps & {
    className?: string;
    htmlProps?: ComponentProps<"div">;
    active?: boolean;
    valueFormatter?: (value: number, item: NonNullable<DefaultTooltipContentProps["payload"]>[number]) => string;
    hideLabel?: boolean;
    hideIndicator?: boolean;
    indicator?: "line" | "dot" | "dashed";
    nameKey?: string;
    labelKey?: string;
    color?: string;
};
export type ChartLegendContentProps = DefaultLegendContentProps & IDensityProps & {
    className?: string;
    htmlProps?: ComponentProps<"div">;
    hideIcon?: boolean;
    nameKey?: string;
};
