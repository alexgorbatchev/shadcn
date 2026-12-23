import type { JSX } from "react";
type SubagentListProps = Omit<ComponentProps<"div">, "children" | "agents" | "completedCount" | "progress" | "showSummary" | "summaryAgent"> & {
    agents: readonly ISubagentItem[];
    completedCount: number;
    progress: readonly number[];
    showSummary: boolean;
    summaryAgent: ISubagentItem;
};
import type { ComponentProps } from "react";
export interface ISubagentItem {
    name: string;
    model: string;
}
export declare function SubagentList({ agents, completedCount, progress, showSummary, summaryAgent, className, ...props }: SubagentListProps): JSX.Element;
export {};
