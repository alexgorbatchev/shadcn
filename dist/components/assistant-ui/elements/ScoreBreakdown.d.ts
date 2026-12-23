import type { JSX } from "react";
type ScoreBreakdownProps = Omit<ComponentProps<"div">, "children" | "verdict" | "total" | "outOf" | "criteria" | "visibleCount"> & {
    verdict: string;
    total: number;
    outOf: number;
    criteria: readonly IScoreCriterion[];
    visibleCount: number;
};
import type { ComponentProps } from "react";
export interface IScoreCriterion {
    label: string;
    score: number;
    weight: number;
    note?: string;
}
export declare function ScoreBreakdown({ verdict, total, outOf, criteria, visibleCount, className, ...props }: ScoreBreakdownProps): JSX.Element;
export {};
