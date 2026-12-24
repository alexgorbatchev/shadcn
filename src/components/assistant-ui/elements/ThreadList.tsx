import { Button } from "../../Button.js";
import { StatusDot } from "../../StatusDot.js";
import type { JSX } from "react";
type ThreadListProps = Omit<
  ComponentProps<"div">,
  "children" | "threads" | "activeIndex" | "onActiveIndexChange" | "onRename" | "onDelete"
> & {
  threads: readonly IThreadItem[];
  activeIndex: number;
  onActiveIndexChange?: (index: number) => void;
  onRename?: (index: number) => void;
  onDelete?: (index: number) => void;
};
import type { ComponentProps } from "react";
import { PencilIcon, Trash2Icon } from "lucide-react";
import { cn } from "../../../utils/cn.js";
import { field, mono } from "./constants.js";
export interface IThreadItem {
  id: string;
  title: string;
  time: string;
  unread?: boolean;
}
// The actions lie over the end of a selectable row, so its text gives up their width while they show. The width follows
// the density: each action is 2px narrower than one control height, and a control gap separates them.
const ACTION_SPACE: Record<number, string | undefined> = {
  1: "group-focus-within:pe-[calc(var(--ag-control-h)+4px)] group-hover:pe-[calc(var(--ag-control-h)+4px)] [@media(hover:none)]:pe-[calc(var(--ag-control-h)+4px)]",
  2: "group-focus-within:pe-[calc(var(--ag-control-h)*2+var(--ag-control-gap)+2px)] group-hover:pe-[calc(var(--ag-control-h)*2+var(--ag-control-gap)+2px)] [@media(hover:none)]:pe-[calc(var(--ag-control-h)*2+var(--ag-control-gap)+2px)]",
};
export function ThreadList({
  threads,
  activeIndex,
  onActiveIndexChange,
  onRename,
  onDelete,
  className,
  ...props
}: ThreadListProps): JSX.Element {
  return (
    <div
      data-testid="ThreadList"
      data-slot="thread-list"
      className={cn(cn("flex w-full max-w-[240px] flex-col gap-0.5"), className)}
      {...props}
    >
      <div className={cn(mono, "text-muted-foreground px-control-x pb-1.5")}>Today</div>
      {threads.map((thread, i) => {
        const active = i === activeIndex;
        const actionCount = Number(onRename !== undefined) + Number(onDelete !== undefined);
        const time = (
          <span
            className={cn(
              mono,
              "flex shrink-0 items-center gap-1.5 font-normal text-muted-foreground tabular-nums",
              actionCount > 0 && onActiveIndexChange && "group-focus-within:hidden group-hover:hidden",
            )}
          >
            {thread.unread && !active && (
              <>
                <StatusDot />
                <span className="sr-only">unread</span>
              </>
            )}
            {/* Without hover the actions stay on show, so the time gives its width to the title. */}
            <span className={cn(actionCount > 0 && onActiveIndexChange && "[@media(hover:none)]:hidden")}>
              {thread.time}
            </span>
          </span>
        );
        const actions = actionCount > 0 && (
          <div
            className={cn(
              "flex shrink-0 items-center gap-control-gap",
              onActiveIndexChange &&
                "absolute end-1 opacity-0 group-focus-within:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100",
            )}
          >
            {onRename && (
              <Button
                type="button"
                aria-label={`Rename ${thread.title}`}
                onClick={() => onRename(i)}
                variant="ghost"
                size="icon-sm"
              >
                <PencilIcon aria-hidden="true" />
              </Button>
            )}
            {onDelete && (
              <Button
                type="button"
                aria-label={`Delete ${thread.title}`}
                onClick={() => onDelete(i)}
                variant="ghost"
                size="icon-sm"
              >
                <Trash2Icon aria-hidden="true" />
              </Button>
            )}
          </div>
        );
        return onActiveIndexChange ? (
          <div key={thread.id} className="group relative flex items-center">
            <Button
              type="button"
              aria-current={active || undefined}
              onClick={() => onActiveIndexChange(i)}
              variant="ghost"
              align="start"
              size="content"
              fullWidth
              className={active ? "bg-secondary" : undefined}
            >
              <span className={cn("flex w-full min-w-0 items-center gap-2", ACTION_SPACE[actionCount])}>
                <span className="min-w-0 flex-1 truncate text-base">{thread.title}</span>
                {time}
              </span>
            </Button>
            {actions}
          </div>
        ) : (
          <div
            key={thread.id}
            aria-current={active || undefined}
            className={cn(
              "flex min-h-control items-center gap-2 rounded-sm border px-control-x text-base",
              actionCount > 0 ? "py-1 pe-1" : "py-2",
              active ? field : "border-transparent",
            )}
          >
            <span className="min-w-0 flex-1 truncate">{thread.title}</span>
            {time}
            {actions}
          </div>
        );
      })}
    </div>
  );
}
