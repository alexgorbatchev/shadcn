import type { JSX } from "react";
import type { ComponentProps, ReactNode } from "react";
import { CheckIcon, PauseIcon, RotateCcwIcon, XIcon } from "lucide-react";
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
      className={cn(paper, "flex items-center gap-2.5 rounded-sm py-1.5 ps-2.5 pe-1.5", className)}
      {...props}
    >
      <span aria-hidden className="flex size-3.5 shrink-0 items-center justify-center">
        {state === "done" ? (
          <CheckIcon aria-hidden="true" className={cn("size-3.5", "text-success")} />
        ) : state === "failed" ? (
          <XIcon aria-hidden="true" className={cn("size-3.5", "text-destructive")} />
        ) : (
          <span
            className={cn(
              "size-1.5 shrink-0 rounded-full motion-reduce:animate-none",
              state === "working" ? "animate-pulse bg-primary" : "border border-muted-foreground",
            )}
          />
        )}
      </span>
      <span className="sr-only">{state}</span>
      <span
        key={label}
        className="fade-in blur-in-[2px] animate-in max-w-44 truncate text-sm duration-300 motion-reduce:animate-none"
      >
        {label}
      </span>
      {elapsed !== undefined && state !== "done" && state !== "failed" && (
        <span className={cn(mono, "text-muted-foreground tabular-nums")}>{elapsed}</span>
      )}
      <span
        aria-hidden
        data-slot="agent-status-end-enhancer"
        className="ms-auto flex size-6 shrink-0 text-muted-foreground items-center justify-center"
      >
        {endEnhancer !== undefined ? (
          endEnhancer
        ) : state === "done" || state === "failed" ? (
          <RotateCcwIcon aria-hidden="true" className={cn("size-3.5")} />
        ) : (
          <PauseIcon aria-hidden="true" className={cn("size-3.5")} />
        )}
      </span>
    </output>
  );
}
interface IAgentStatusProps extends Omit<ComponentProps<"output">, "children" | "state" | "label" | "elapsed"> {
  state: AgentState;
  label: string;
  elapsed?: string | undefined;
  endEnhancer?: ReactNode | undefined;
}
