import { Switch } from "../../Switch.js";
import type { JSX } from "react";
type ScheduleCardProps = Omit<
  ComponentProps<"div">,
  "children" | "name" | "cadence" | "nextRun" | "enabled" | "history" | "onToggle"
> & {
  name: string;
  cadence: string;
  nextRun: string;
  enabled: boolean;
  history: readonly IScheduleRun[];
  onToggle?: () => void;
};
import type { ComponentProps } from "react";
import { ClockIcon } from "lucide-react";
import { cn } from "../../../utils/cn.js";
import { card, field } from "./constants.js";
import { IconSlot } from "../../IconSlot.js";
import { TaskStateIcon } from "./TaskStateIcon.js";
export interface IScheduleRun {
  id: string;
  at: string;
  ok: boolean;
}
export function ScheduleCard({
  name,
  cadence,
  nextRun,
  enabled,
  history,
  onToggle,
  className,
  ...props
}: ScheduleCardProps): JSX.Element {
  return (
    <div
      data-testid="ScheduleCard"
      data-slot="schedule-card"
      data-scroll="none"
      className={cn(card, "max-w-sm gap-3", className)}
      {...props}
    >
      <div className="flex items-center gap-2.5">
        <div className="flex min-w-0 flex-1 items-start gap-2.5">
          <IconSlot text="base">
            <ClockIcon aria-hidden="true" className="size-4" />
          </IconSlot>
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="truncate text-base font-medium">{name}</span>
            <span className={"text-sm text-muted-foreground"}>{cadence}</span>
          </div>
        </div>
        <Switch
          checked={enabled}
          disabled={!onToggle}
          aria-label={`${enabled ? "Pause" : "Resume"} ${name}`}
          onCheckedChange={onToggle}
        />
      </div>

      <div className={cn(field, "flex items-baseline gap-2 rounded-md px-3 py-2", !enabled && "border-dashed")}>
        <span className={"text-sm text-muted-foreground"}>next</span>
        <span className="text-foreground text-base">{enabled ? nextRun : "paused"}</span>
      </div>

      <div className="flex flex-col gap-1">
        <span className={"text-sm text-muted-foreground"}>recent runs</span>
        {history.map((run) => (
          <div key={run.id} className="flex items-start gap-2">
            <IconSlot text="sm">
              <TaskStateIcon state={run.ok ? "done" : "failed"} />
            </IconSlot>
            <span className="text-muted-foreground min-w-0 flex-1 truncate text-sm">{run.at}</span>
            <span className={"shrink-0 text-sm text-muted-foreground"}>{run.ok ? "ok" : "failed"}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
