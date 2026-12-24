import type { JSX } from "react";
import type { ComponentProps, ReactNode } from "react";
export type AgentState = "working" | "waiting" | "done" | "failed";
export declare function AgentStatus({ state, label, elapsed, endEnhancer, className, ...props }: IAgentStatusProps): JSX.Element;
interface IAgentStatusProps extends Omit<ComponentProps<"output">, "children" | "state" | "label" | "elapsed"> {
    state: AgentState;
    label: string;
    elapsed?: string | undefined;
    /** Decoration at the end, such as the chevron of a popover that this status opens. */
    endEnhancer?: ReactNode | undefined;
}
export {};
