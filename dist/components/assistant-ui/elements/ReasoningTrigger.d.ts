import type { ComponentProps } from "react";
import type { JSX } from "react";
import { CollapsibleTrigger } from "../../Collapsible.js";
type ReasoningTriggerProps = ComponentProps<typeof CollapsibleTrigger> & {
    active?: boolean;
    duration?: number | undefined;
};
export declare function ReasoningTrigger({ active, duration, className, ...props }: ReasoningTriggerProps): JSX.Element;
export {};
