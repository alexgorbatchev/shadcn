import { type JSX, type ComponentProps } from "react";
export type ChartVariant = "area" | "line" | "bars";
export declare function Chart({ label, value, delta, points, visibleCount, variant, trend, upIsGood, ...props }: IChartProps): JSX.Element;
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
export {};
