import { IconSlot } from "../../IconSlot.js";
import { TaskName } from "./TaskName.js";
import { TaskStateIcon } from "./TaskStateIcon.js";
import { PanelHeader } from "./PanelHeader.js";
import { TriggerChevron } from "./TriggerChevron.js";
import type { JSX } from "react";
type TaskCardProps = Omit<
  ComponentProps<"div">,
  "children" | "label" | "state" | "result" | "open" | "onOpenChange"
> & {
  label: string;
  meta?: string | undefined;
  state: TaskCardState;
  elapsed?: string | undefined;
  actions?: ReactNode | undefined;
  result?: ReactNode | undefined;
  open?: boolean | undefined;
  onOpenChange?: ((open: boolean) => void) | undefined;
  children?: ReactNode | undefined;
};
import { Children, type ComponentProps, type ReactNode, useState } from "react";
import { cn } from "../../../utils/cn.js";
import { cardBand, cardDivider, mono, paper } from "./constants.js";
export type TaskCardState = "working" | "waiting" | "done" | "failed" | "cancelled";
const isRenderable = (node: ReactNode) => node !== undefined && node !== null && node !== false && node !== true;
export function TaskCard({
  label,
  meta,
  state,
  elapsed,
  actions,
  result,
  open,
  onOpenChange,
  children,
  className,
  ...props
}: TaskCardProps): JSX.Element {
  const hasTranscript = Children.toArray(children).length > 0;
  const canToggle = hasTranscript && (open === undefined || onOpenChange !== undefined);
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const isOpen = open ?? uncontrolledOpen;
  const toggle = () => {
    const next = !isOpen;
    if (open === undefined) setUncontrolledOpen(next);
    onOpenChange?.(next);
  };
  return (
    <div
      data-testid="TaskCard"
      data-slot="task-card"
      data-scroll="none"
      data-state={state}
      className={cn(paper, "flex w-full max-w-sm flex-col overflow-hidden rounded-md", className)}
      {...props}
    >
      <PanelHeader component="TaskCard" isOpen={isOpen} onToggle={canToggle ? toggle : undefined}>
        <span className="flex min-w-0 flex-1 items-baseline gap-1.5">
          <IconSlot>
            <TaskStateIcon state={state} />
          </IconSlot>
          <span className="sr-only">{state}</span>
          <TaskName label={label} meta={meta} />
          {elapsed !== undefined && (
            <span className={cn(mono, "text-muted-foreground shrink-0 tabular-nums")}>{elapsed}</span>
          )}
          {canToggle && (
            <span className="inline-flex shrink-0 items-baseline gap-1 text-xs">
              {/* Without a label of its own the chevron belongs to the task's name. */}
              <IconSlot text={isRenderable(result) ? "inherit" : "base"}>
                <TriggerChevron />
              </IconSlot>
              {isRenderable(result) && "Log"}
            </span>
          )}
        </span>
      </PanelHeader>
      {isRenderable(actions) && (
        <div data-slot="task-card-actions" className={cn(cardDivider, "p-panel-sm")}>
          {actions}
        </div>
      )}
      {hasTranscript && isOpen && (
        <div data-slot="task-card-transcript" className={cn(cardBand, cardDivider, "flex flex-col gap-2")}>
          {children}
        </div>
      )}
      {isRenderable(result) && (
        <div
          data-slot="task-card-result"
          className={cn(cardBand, cardDivider, "text-sm leading-relaxed text-muted-foreground")}
        >
          {result}
        </div>
      )}
    </div>
  );
}
