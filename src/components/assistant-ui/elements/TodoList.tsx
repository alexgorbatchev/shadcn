import { ShowMoreButton } from "./ShowMoreButton.js";
import type { JSX } from "react";
type TodoListProps = Omit<ComponentProps<"div">, "children" | "items" | "revision" | "title"> & {
  items: readonly ITodoItem[];
  revision?: number | undefined;
  title?: string | undefined;
  description?: string | undefined;
  maxVisible?: number | undefined;
};
import { useId, useState, type ComponentProps } from "react";
import { cn } from "../../../utils/cn.js";
import { IconSlot } from "../../IconSlot.js";
import { TaskStateIcon } from "./TaskStateIcon.js";
import { clamp } from "../utils/range.js";
export type TodoStatus = "pending" | "active" | "done" | "failed" | "cancelled";
const ICON_STATES = {
  pending: "waiting",
  active: "working",
  done: "done",
  failed: "failed",
  cancelled: "cancelled",
} as const;
export interface ITodoItem {
  id: string;
  text: string;
  status: TodoStatus;
  description?: string | undefined;
  reason?: string | undefined;
}
export function TodoList({
  items,
  revision,
  title = "Todos",
  description,
  maxVisible,
  className,
  ...props
}: TodoListProps): JSX.Element {
  const done = items.filter((item) => item.status === "done").length;
  const total = items.filter((item) => item.status !== "cancelled").length;
  const visibleCount = Math.floor(clamp(maxVisible ?? items.length, 0, items.length));
  const [expanded, setExpanded] = useState(false);
  const listId = useId();
  const hiddenItems = items.filter(
    (item, index) => index >= visibleCount && item.status !== "active" && item.status !== "failed",
  );
  const canFold = maxVisible !== undefined && hiddenItems.length > 0;
  return (
    <div
      data-testid="TodoList"
      data-slot="todo-list"
      className={cn(cn("flex w-full max-w-sm flex-col gap-3"), className)}
      {...props}
    >
      <div className="flex items-baseline justify-between gap-3">
        <div className="min-w-0">
          <span className="text-base font-medium">{title}</span>
          {description ? <p className="text-muted-foreground text-sm leading-snug break-words">{description}</p> : null}
        </div>
        <span className={"shrink-0 text-sm whitespace-nowrap text-muted-foreground tabular-nums"}>
          {revision === undefined ? `${done}/${total}` : `${done}/${total} · rev ${revision}`}
        </span>
      </div>
      <ul id={listId} className="flex flex-col gap-1">
        {items.map((item, index) => {
          const collapsed = canFold && index >= visibleCount && item.status !== "active" && item.status !== "failed";
          const rowClassName =
            "fade-in slide-in-from-bottom-1 animate-in fill-mode-both flex items-start gap-2.5 py-0.5 text-base duration-300 motion-reduce:animate-none";
          const row = (
            <>
              <IconSlot>
                <TaskStateIcon state={ICON_STATES[item.status]} />
              </IconSlot>
              <span className="sr-only">{item.status}</span>
              <div className="min-w-0 flex-1 break-words">
                <span
                  className={cn(
                    "text-foreground",
                    (item.status === "done" || item.status === "cancelled") &&
                      "text-foreground/85 line-through decoration-[1.5px]",
                  )}
                >
                  {item.text}
                </span>
                {item.status === "failed" ? (
                  item.reason ? (
                    <p className="text-muted-foreground text-sm leading-snug break-words">{item.reason}</p>
                  ) : null
                ) : item.status !== "cancelled" && item.description ? (
                  <p className="text-muted-foreground text-sm leading-snug break-words">{item.description}</p>
                ) : null}
              </div>
            </>
          );
          if (collapsed && !expanded) return null;
          return (
            <li key={item.id} data-status={item.status} className={rowClassName}>
              {row}
            </li>
          );
        })}
      </ul>
      {canFold ? (
        <ShowMoreButton
          isExpanded={expanded}
          onExpandedChange={setExpanded}
          controls={listId}
          moreLabel={`Show ${hiddenItems.length} more`}
        />
      ) : null}
    </div>
  );
}
