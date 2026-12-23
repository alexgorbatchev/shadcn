import type { JSX } from "react";
import type { ComponentProps } from "react";
export interface ICostLine {
    model: string;
    inputTokens: number;
    outputTokens: number;
    cost: string;
    share: number;
}
export declare function CostMeter({ runCost, sessionCost, lines, ...props }: ICostMeterProps): JSX.Element;
interface ICostMeterProps extends Omit<ComponentProps<"div">, "children" | "runCost" | "sessionCost" | "lines" | "className" | "style"> {
    runCost: string;
    sessionCost: string;
    lines: readonly ICostLine[];
}
export {};
