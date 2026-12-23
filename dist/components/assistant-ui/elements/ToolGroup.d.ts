import type { JSX } from "react";
type ToolGroupProps = Omit<ComponentProps<"div">, "children" | "label" | "tools" | "open" | "onOpenChange"> & {
    label: string;
    tools: readonly IGroupedTool[];
    open: boolean;
    onOpenChange?: (open: boolean) => void;
};
import type { ComponentProps } from "react";
export type GroupedToolState = "running" | "done" | "failed";
export interface IGroupedTool {
    id: string;
    name: string;
    target: string;
    state: GroupedToolState;
    durationMs?: number;
}
export declare function ToolGroup({ label, tools, open, onOpenChange, className, ...props }: ToolGroupProps): JSX.Element;
export {};
