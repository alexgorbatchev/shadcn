import type { JSX } from "react";
type SpecSheetProps = Omit<ComponentProps<"div">, "children" | "title" | "subtitle" | "rows" | "visibleCount"> & {
    title: string;
    subtitle?: string;
    rows: readonly ISpecRow[];
    visibleCount: number;
};
import type { ComponentProps } from "react";
export interface ISpecRow {
    label: string;
    value: string;
    emphasis?: boolean;
}
export declare function SpecSheet({ title, subtitle, rows, visibleCount, className, ...props }: SpecSheetProps): JSX.Element;
export {};
