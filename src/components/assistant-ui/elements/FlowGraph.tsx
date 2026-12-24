import type { JSX } from "react";
import type { ComponentProps } from "react";
import { cn } from "../../../utils/cn.js";
import { card } from "./constants.js";
import { take } from "../utils/range.js";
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
const COL_W = 96;
const ROW_H = 58;
const NODE_W = 78;
const NODE_H = 30;
export function FlowGraph({ nodes, edges, visibleCount, ...props }: IFlowGraphProps): JSX.Element {
  const shown = take(nodes, visibleCount);
  const shownIds = new Set(shown.map((node) => node.id));
  const columns = Math.max(0, ...nodes.map((node) => node.column)) + 1;
  const rows = Math.max(0, ...nodes.map((node) => node.row)) + 1;
  const width = (columns - 1) * COL_W + NODE_W;
  const height = (rows - 1) * ROW_H + NODE_H;
  const center = (node: IFlowNode) => ({
    x: node.column * COL_W + NODE_W / 2,
    y: node.row * ROW_H + NODE_H / 2,
  });
  return (
    <div data-testid="FlowGraph" data-slot="flow-graph" data-scroll="none" className={cn(card, "max-w-md")} {...props}>
      <div className="overflow-x-auto">
        <ol aria-label="Workflow nodes" className="relative list-none" style={{ width, height, minWidth: width }}>
          <svg aria-hidden className="absolute inset-0 overflow-visible" width={width} height={height}>
            {edges.map((edge) => {
              const from = nodes.find((node) => node.id === edge.from);
              const to = nodes.find((node) => node.id === edge.to);
              if (!from || !to) return null;
              const live = shownIds.has(edge.from) && shownIds.has(edge.to);
              const a = center(from);
              const b = center(to);
              const midX = (a.x + b.x) / 2;
              return (
                <path
                  key={`${edge.from}-${edge.to}`}
                  d={`M ${a.x + NODE_W / 2} ${a.y} C ${midX} ${a.y}, ${midX} ${b.y}, ${b.x - NODE_W / 2} ${b.y}`}
                  fill="none"
                  strokeWidth="1.5"
                  className={cn(
                    "stroke-input transition-opacity duration-500 motion-reduce:transition-none",
                    !live && "opacity-0",
                  )}
                />
              );
            })}
          </svg>

          {shown.map((node) => (
            <li
              key={node.id}
              aria-label={`${node.label}: ${node.state}`}
              className={cn(
                "fade-in animate-in fill-mode-both absolute flex items-center justify-center rounded-sm border text-center leading-tight duration-300",
                node.state === "done" && "border-input bg-secondary text-foreground",
                node.state === "active" && "border-primary bg-primary/10 text-foreground",
                node.state === "pending" && "border-dashed border-input text-muted-foreground",
              )}
              style={{
                left: node.column * COL_W,
                top: node.row * ROW_H,
                width: NODE_W,
                height: NODE_H,
              }}
            >
              <span className="truncate px-2 text-sm">{node.label}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
interface IFlowGraphProps extends Omit<
  Omit<ComponentProps<"div">, "children" | "nodes" | "edges" | "visibleCount">,
  "className" | "style"
> {
  nodes: readonly IFlowNode[];
  edges: readonly IFlowEdge[];
  visibleCount: number;
}
