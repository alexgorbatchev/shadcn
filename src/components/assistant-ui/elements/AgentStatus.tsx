import { IconText } from "../../IconText.js";
import type { JSX } from "react";
import type { ComponentProps, ReactNode } from "react";
import { TaskStateIcon } from "./TaskStateIcon.js";
import { cn } from "../../../utils/cn.js";
import { mono } from "./constants.js";
import { paper } from "./constants.js";
export type AgentState = "working" | "waiting" | "done" | "failed";
export function AgentStatus({
  state,
  label,
  elapsed,
  endEnhancer,
  className,
  ...props
}: IAgentStatusProps): JSX.Element {
  return (
    <output
      data-testid="AgentStatus"
      data-slot="agent-status"
      className={cn(paper, "flex min-h-control min-w-0 items-center gap-2 rounded-sm px-2.5 py-1.5", className)}
      {...props}
    >
      <IconText
        line="text"
        gap="md"
        truncate
        startEnhancer={
          <>
            <TaskStateIcon state={state} />
            <span className="sr-only">{state}</span>
          </>
        }
        className="flex-1 text-sm"
      >
        <span key={label} className="fade-in blur-in-[2px] animate-in duration-300 motion-reduce:animate-none">
          {label}
        </span>
      </IconText>
      {elapsed !== undefined && state !== "done" && state !== "failed" && (
        <span className={cn(mono, "text-muted-foreground shrink-0 tabular-nums")}>{elapsed}</span>
      )}
      {endEnhancer !== undefined && (
        <span
          aria-hidden
          data-slot="agent-status-end-enhancer"
          className="flex shrink-0 items-center justify-center text-muted-foreground"
        >
          {endEnhancer}
        </span>
      )}
    </output>
  );
}
interface IAgentStatusProps extends Omit<ComponentProps<"output">, "children" | "state" | "label" | "elapsed"> {
  state: AgentState;
  label: string;
  elapsed?: string | undefined;
  /** Decoration at the end, such as the chevron of a popover that this status opens. */
  endEnhancer?: ReactNode | undefined;
}
