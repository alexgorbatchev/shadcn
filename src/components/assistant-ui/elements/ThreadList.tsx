import type { ComponentProps, JSX } from "react";
import { PencilIcon, Trash2Icon } from "lucide-react";
import { cn } from "../../../utils/cn.js";
import { ActionsMenu } from "../../ActionsMenu.js";
import { Button } from "../../Button.js";
import { DropdownMenuItem } from "../../DropdownMenu.js";
import { StatusDot } from "../../StatusDot.js";
import { field } from "./constants.js";

export interface IThreadItem {
  id: string;
  title: string;
  time: string;
  unread?: boolean;
}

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

interface IThreadActionsProps {
  title: string;
  onRename: (() => void) | undefined;
  onDelete: (() => void) | undefined;
}

/** Rename and delete as buttons, or as one menu while the list is too narrow for both beside a readable title. */
function ThreadActions({ title, onRename, onDelete }: IThreadActionsProps): JSX.Element {
  const hasBoth = onRename !== undefined && onDelete !== undefined;
  return (
    <>
      <div className={cn("items-center gap-control-gap", hasBoth ? "hidden @sm/thread-list:flex" : "flex")}>
        {onRename && (
          <Button type="button" aria-label={`Rename ${title}`} onClick={onRename} variant="ghost" size="icon-sm">
            <PencilIcon aria-hidden="true" />
          </Button>
        )}
        {onDelete && (
          <Button type="button" aria-label={`Delete ${title}`} onClick={onDelete} variant="ghost" size="icon-sm">
            <Trash2Icon aria-hidden="true" />
          </Button>
        )}
      </div>
      {hasBoth && (
        <div className="flex @sm/thread-list:hidden">
          <ActionsMenu
            label={`Actions for ${title}`}
            size="icon-sm"
            items={
              <>
                <DropdownMenuItem onClick={onRename}>
                  <PencilIcon aria-hidden="true" />
                  Rename
                </DropdownMenuItem>
                <DropdownMenuItem variant="destructive" onClick={onDelete}>
                  <Trash2Icon aria-hidden="true" />
                  Delete
                </DropdownMenuItem>
              </>
            }
          />
        </div>
      )}
    </>
  );
}

// The actions lie over the end of a selectable row, so its text gives up their width while they show. The width follows
// the density: each action is 2px narrower than one control height, and a control gap separates them.
const ONE_ACTION_SPACE =
  "group-focus-within:pe-[calc(var(--ag-control-h)+4px)] group-hover:pe-[calc(var(--ag-control-h)+4px)] group-has-aria-expanded:pe-[calc(var(--ag-control-h)+4px)] [@media(hover:none)]:pe-[calc(var(--ag-control-h)+4px)]";
const TWO_ACTIONS_SPACE =
  "@sm/thread-list:group-focus-within:pe-[calc(var(--ag-control-h)*2+var(--ag-control-gap)+2px)] @sm/thread-list:group-hover:pe-[calc(var(--ag-control-h)*2+var(--ag-control-gap)+2px)] @sm/thread-list:[@media(hover:none)]:pe-[calc(var(--ag-control-h)*2+var(--ag-control-gap)+2px)]";

/**
 * Conversations with their dates. The title comes first: in a list narrower than 24rem the date moves under it, and
 * rename and delete share one menu.
 */
export function ThreadList({
  threads,
  activeIndex,
  onActiveIndexChange,
  onRename,
  onDelete,
  className,
  ...props
}: ThreadListProps): JSX.Element {
  const hasActions = onRename !== undefined || onDelete !== undefined;
  const hasBothActions = onRename !== undefined && onDelete !== undefined;
  return (
    <div
      data-testid="ThreadList"
      data-slot="thread-list"
      className={cn("@container/thread-list flex w-full max-w-sm flex-col gap-0.5", className)}
      {...props}
    >
      <div className="px-control-x pb-1.5 text-sm text-muted-foreground">Today</div>
      {threads.map((thread, i) => {
        const active = i === activeIndex;
        const text = (
          <span
            className={cn(
              "flex w-full min-w-0 flex-1 flex-col gap-0.5 @sm/thread-list:flex-row @sm/thread-list:items-baseline @sm/thread-list:gap-2",
              hasActions && onActiveIndexChange && ONE_ACTION_SPACE,
              hasBothActions && onActiveIndexChange && TWO_ACTIONS_SPACE,
            )}
          >
            <span className="min-w-0 flex-1 truncate text-base">{thread.title}</span>
            <span className="flex shrink-0 items-center gap-1.5 text-sm font-normal text-muted-foreground tabular-nums">
              {thread.unread && !active && (
                <>
                  <StatusDot />
                  <span className="sr-only">unread</span>
                </>
              )}
              {thread.time}
            </span>
          </span>
        );
        const actions = hasActions && (
          <ThreadActions
            title={thread.title}
            onRename={onRename && (() => onRename(i))}
            onDelete={onDelete && (() => onDelete(i))}
          />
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
              {text}
            </Button>
            {actions && (
              <div className="absolute end-1 opacity-0 group-focus-within:opacity-100 group-hover:opacity-100 has-aria-expanded:opacity-100 [@media(hover:none)]:opacity-100">
                {actions}
              </div>
            )}
          </div>
        ) : (
          <div
            key={thread.id}
            aria-current={active || undefined}
            className={cn(
              "flex min-h-control items-center gap-2 rounded-sm border px-control-x",
              hasActions ? "py-1 pe-1" : "py-2",
              active ? field : "border-transparent",
            )}
          >
            {text}
            {actions}
          </div>
        );
      })}
    </div>
  );
}
