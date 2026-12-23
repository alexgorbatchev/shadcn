import type { JSX } from "react";
import type { ComponentProps } from "react";
export declare function AgentHandoff({ from, to, reason, carried, settled, className, ...props }: IAgentHandoffProps): JSX.Element;
interface IAgentHandoffProps extends Omit<ComponentProps<"div">, "children" | "from" | "to" | "reason" | "carried" | "settled"> {
    from: string;
    to: string;
    reason: string;
    carried: readonly string[];
    settled: boolean;
}
export {};
