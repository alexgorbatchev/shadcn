import type { JSX } from "react";
import type { ComponentProps } from "react";
export interface IMathStep {
    expression: React.ReactNode;
    note?: string;
}
export declare function MathBlock({ label, steps, visibleSteps, ...props }: IMathBlockProps): JSX.Element;
interface IMathBlockProps extends Omit<ComponentProps<"div">, "children" | "label" | "steps" | "visibleSteps" | "className" | "style"> {
    label?: string;
    steps: readonly IMathStep[];
    visibleSteps: number;
}
export {};
