import { IconSlot } from "../../IconSlot.js";
import { Progress } from "../../Progress.js";
import { TaskStateIcon } from "./TaskStateIcon.js";
import type { JSX } from "react";
type SubagentListProps = Omit<
  ComponentProps<"div">,
  "children" | "agents" | "completedCount" | "progress" | "showSummary" | "summaryAgent"
> & {
  agents: readonly ISubagentItem[];
  completedCount: number;
  progress: readonly number[];
  showSummary: boolean;
  summaryAgent: ISubagentItem;
};
import type { ComponentProps } from "react";
import { cn } from "../../../utils/cn.js";
import { card } from "./constants.js";
import { pct } from "../utils/range.js";
export interface ISubagentItem {
  name: string;
  model: string;
}
export function SubagentList({
  agents,
  completedCount,
  progress,
  showSummary,
  summaryAgent,
  className,
  ...props
}: SubagentListProps): JSX.Element {
  return (
    <div
      data-testid="SubagentList"
      data-slot="subagent-list"
      className={cn(cn("flex w-full max-w-xs flex-col gap-2"), className)}
      {...props}
    >
      {agents.map((agent, index) => {
        const done = index < completedCount;
        const width = progress[index] ?? 0;
        const percentage = pct(width, 100);
        return (
          <div key={agent.name} className={cn(card, "gap-2")}>
            <div className="flex items-baseline gap-2">
              <IconSlot text="base">
                <TaskStateIcon state={done ? "done" : "working"} />
              </IconSlot>
              <span className="flex-1 truncate text-base">{agent.name}</span>
              <span className={"text-sm text-muted-foreground"}>{agent.model}</span>
            </div>
            <Progress aria-label={`${agent.name} progress`} value={percentage} tone={done ? "success" : "muted"} />
          </div>
        );
      })}
      {showSummary && (
        <div className={cn(card, "fade-in slide-in-from-bottom-2 animate-in gap-2 duration-300")}>
          <div className="flex items-baseline gap-2">
            <IconSlot text="base">
              <TaskStateIcon state="working" />
            </IconSlot>
            <span className="flex-1 truncate text-base">{summaryAgent.name}</span>
            <span className={"text-sm text-muted-foreground"}>{summaryAgent.model}</span>
          </div>
          <Progress aria-label={`${summaryAgent.name} progress`} value={null} />
        </div>
      )}
    </div>
  );
}
