import type { JSX } from "react";
import type { ComponentProps } from "react";
export interface IComparisonOption {
    id: string;
    name: string;
    headline: string;
    traits: readonly (string | false)[];
}
export declare function ComparisonCard({ traitLabels, options, recommendedId, reason, ...props }: IComparisonCardProps): JSX.Element;
interface IComparisonCardProps extends Omit<Omit<ComponentProps<"div">, "children" | "traitLabels" | "options" | "recommendedId" | "reason">, "className" | "style"> {
    traitLabels: readonly string[];
    options: readonly IComparisonOption[];
    recommendedId: string;
    reason: string;
}
export {};
