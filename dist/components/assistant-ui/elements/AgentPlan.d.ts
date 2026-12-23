import type { JSX } from "react";
import type { ComponentProps } from "react";
export interface IAgentPlanStep {
    id?: string | undefined;
    label: string;
    description?: string | undefined;
}
export declare function AgentPlan({ steps, activeIndex, title, ...props }: IAgentPlanProps): JSX.Element;
interface IAgentPlanProps extends Omit<Omit<ComponentProps<"div">, "children" | "steps" | "activeIndex">, "className" | "style"> {
    steps: readonly (string | IAgentPlanStep)[];
    activeIndex: number;
    title?: string | undefined;
}
export {};
