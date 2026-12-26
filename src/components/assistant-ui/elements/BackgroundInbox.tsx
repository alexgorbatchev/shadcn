import type { JSX, ComponentProps } from "react";
import { Button } from "../../Button.js";
import { cn } from "../../../utils/cn.js";
import { card } from "./constants.js";
import { IconSlot } from "../../IconSlot.js";
import { TaskStateIcon } from "./TaskStateIcon.js";

export type BackgroundState = "running" | "ready" | "failed";
export interface IBackgroundRun {
  id: string;
  title: string;
  state: BackgroundState;
  elapsed: string;
  summary?: string;
}

export function BackgroundInbox({ runs, onCollect, ...props }: IBackgroundInboxProps): JSX.Element {
  const ready = runs.filter((run) => run.state === "ready").length;
  const running = runs.filter((run) => run.state === "running").length;
  return (
    <div
      data-testid="BackgroundInbox"
      data-slot="background-inbox"
      data-scroll="none"
      className={cn(card, "max-w-sm gap-2")}
      {...props}
    >
      <div className="flex flex-col gap-0.5">
        <span className="text-base font-medium">Running elsewhere</span>
        <span className="text-sm text-muted-foreground">{ready > 0 ? `${ready} ready` : `${running} in flight`}</span>
      </div>
      <div className="flex flex-col gap-control-gap">
        {runs.map((run) => {
          const content = (
            <span className="flex w-full min-w-0 items-start gap-2">
              <IconSlot text="base">
                <TaskStateIcon
                  state={run.state === "running" ? "working" : run.state === "failed" ? "failed" : "done"}
                />
              </IconSlot>
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="truncate text-base">{run.title}</span>
                {run.summary && (
                  <span className="truncate text-sm font-normal text-muted-foreground">{run.summary}</span>
                )}
              </span>
              <IconSlot text="base" className="w-auto">
                <span className="text-sm font-normal text-muted-foreground tabular-nums">{run.elapsed}</span>
              </IconSlot>
            </span>
          );
          return onCollect ? (
            <Button
              key={run.id}
              fullWidth
              align="start"
              size="content"
              variant="ghost"
              disabled={run.state === "running"}
              onClick={() => onCollect(run.id)}
            >
              {content}
            </Button>
          ) : (
            <div key={run.id} className="py-control-y">
              {content}
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface IBackgroundInboxProps extends Omit<ComponentProps<"div">, "children" | "className" | "style"> {
  runs: readonly IBackgroundRun[];
  onCollect?: (id: string) => void;
}
