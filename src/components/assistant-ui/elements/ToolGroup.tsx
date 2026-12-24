import { PanelHeader } from "./PanelHeader.js";
import { TaskStateIcon } from "./TaskStateIcon.js";
import { TriggerChevron } from "./TriggerChevron.js";
import type { JSX } from "react";
type ToolGroupProps = Omit<ComponentProps<"div">, "children" | "label" | "tools" | "open" | "onOpenChange"> & {
  label: string;
  tools: readonly IGroupedTool[];
  open: boolean;
  onOpenChange?: (open: boolean) => void;
};
import type { ComponentProps } from "react";
import { cn } from "../../../utils/cn.js";
import { cardBand, cardDivider, mono, paper } from "./constants.js";
export type GroupedToolState = "running" | "done" | "failed";
export interface IGroupedTool {
  id: string;
  name: string;
  target: string;
  state: GroupedToolState;
  durationMs?: number;
}
export function ToolGroup({ label, tools, open, onOpenChange, className, ...props }: ToolGroupProps): JSX.Element {
  const running = tools.filter((tool) => tool.state === "running").length;
  const failed = tools.filter((tool) => tool.state === "failed").length;
  const header = (
    <>
      {onOpenChange && <TriggerChevron />}
      <span className="min-w-0 flex-1 truncate font-medium">{label}</span>
      <span className={cn(mono, "text-muted-foreground shrink-0 tabular-nums")}>
        {running > 0
          ? `${tools.length - running}/${tools.length}`
          : failed > 0
            ? `${failed} failed`
            : `${tools.length} done`}
      </span>
      <TaskStateIcon state={running > 0 ? "working" : failed > 0 ? "failed" : "done"} />
    </>
  );
  return (
    <div
      data-testid="ToolGroup"
      data-slot="tool-group"
      className={cn(cn(paper, "flex w-full max-w-sm flex-col overflow-hidden rounded-md"), className)}
      {...props}
    >
      <PanelHeader component="ToolGroup" isOpen={open} onToggle={onOpenChange ? () => onOpenChange(!open) : undefined}>
        {header}
      </PanelHeader>

      {open && (
        <div className={cn(cardDivider, "fade-in slide-in-from-top-1 animate-in flex flex-col py-1 duration-200")}>
          {tools.map((tool) => (
            <div key={tool.id} className={cn(cardBand, "flex items-center gap-2.5")}>
              <TaskStateIcon state={tool.state === "running" ? "working" : tool.state} />
              <span className="sr-only">{tool.state}</span>
              <span className={cn(mono, "text-muted-foreground shrink-0")}>{tool.name}</span>
              <span className="text-foreground min-w-0 flex-1 truncate text-base">{tool.target}</span>
              {tool.durationMs !== undefined && (
                <span className={cn(mono, "text-muted-foreground shrink-0 tabular-nums")}>{tool.durationMs}ms</span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
