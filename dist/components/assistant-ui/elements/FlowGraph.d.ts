import type { JSX } from "react";
import type { ComponentProps } from "react";
export type FlowNodeState = "done" | "active" | "pending";
export interface IFlowNode {
    id: string;
    label: string;
    column: number;
    row: number;
    state: FlowNodeState;
}
export interface IFlowEdge {
    from: string;
    to: string;
}
export declare function FlowGraph({ nodes, edges, visibleCount, ...props }: IFlowGraphProps): JSX.Element;
interface IFlowGraphProps extends Omit<Omit<ComponentProps<"div">, "children" | "nodes" | "edges" | "visibleCount">, "className" | "style"> {
    nodes: readonly IFlowNode[];
    edges: readonly IFlowEdge[];
    visibleCount: number;
}
export {};
