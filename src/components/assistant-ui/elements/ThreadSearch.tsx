import type { KeyboardEvent } from "react";
import { InputGroup, InputGroupAddon, InputGroupInput } from "../../InputGroup.js";
import { Button } from "../../Button.js";
import type { JSX } from "react";
import { useId, useRef, type ComponentProps } from "react";
import { PinIcon, SearchIcon } from "lucide-react";
import { cn } from "../../../utils/cn.js";
import { card } from "./constants.js";
import { RowIcon } from "./RowIcon.js";
export interface ISearchableThread {
  id: string;
  title: string;
  group: string;
  preview: string;
  pinned?: boolean;
}
type ThreadSearchInteractionProps =
  | {
      onActiveChange: (id: string) => void;
      onSelect: (id: string) => void;
    }
  | {
      onActiveChange?: (id: string) => void;
      onSelect?: undefined;
    };
type ThreadSearchProps = Omit<
  ComponentProps<"div">,
  "children" | "threads" | "query" | "activeId" | "onQueryChange" | "onActiveChange" | "onSelect"
> & {
  threads: readonly ISearchableThread[];
  query: string;
  activeId: string;
  /**
   * Called with a thread and the pinned state it should take. Adds a pin button beside every result; without it a pinned
   * result only carries a marker.
   */
  onPinnedChange?: (id: string, pinned: boolean) => void;
  onQueryChange?: (query: string) => void;
  variant?: "default" | "scrollable";
} & ThreadSearchInteractionProps;
const LISTBOX_ROLES = { popup: "listbox", group: "group", item: "option" } as const;
// A listbox may hold only options, so results with a pin button beside them form a grid, the other popup a combobox allows.
const GRID_ROLES = { popup: "grid", group: "rowgroup", item: "gridcell" } as const;
export function ThreadSearch({
  threads,
  query,
  activeId,
  onQueryChange,
  onPinnedChange,
  onActiveChange,
  onSelect,
  variant = "default",
  className,
  ...props
}: ThreadSearchProps): JSX.Element {
  const listId = useId();
  const roles = onPinnedChange ? GRID_ROLES : LISTBOX_ROLES;
  const listRef = useRef<HTMLDivElement>(null);
  const optionId = (id: string) => `${listId}-${id}`;
  const matches = threads.filter((thread) =>
    `${thread.title} ${thread.preview}`.toLowerCase().includes(query.toLowerCase()),
  );
  const pinned = matches.filter((thread) => thread.pinned);
  const groups = [...new Set(matches.filter((t) => !t.pinned).map((t) => t.group))];
  const ordered = [
    ...pinned,
    ...groups.flatMap((group) => matches.filter((thread) => !thread.pinned && thread.group === group)),
  ];
  const move = (delta: number) => {
    if (ordered.length === 0 || !onActiveChange) return false;
    const at = ordered.findIndex((thread) => thread.id === activeId);
    // activeId can be filtered out by the query; start from the edge the key implies
    const from = at === -1 ? (delta > 0 ? -1 : 0) : at;
    const next = ordered[(from + delta + ordered.length) % ordered.length];
    if (!next) return false;
    onActiveChange(next.id);
    const list = listRef.current;
    const root = list?.getRootNode();
    if (list && (root instanceof Document || root instanceof ShadowRoot)) {
      const option = root.getElementById(optionId(next.id));
      if (option) {
        const viewport = list.getBoundingClientRect();
        const bounds = option.getBoundingClientRect();
        if (bounds.top < viewport.top) list.scrollTop += bounds.top - viewport.top;
        else if (bounds.bottom > viewport.bottom) list.scrollTop += bounds.bottom - viewport.bottom;
      }
    }
    return true;
  };
  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229) return;
    if (event.key === "ArrowDown") {
      if (move(1)) event.preventDefault();
    } else if (event.key === "ArrowUp") {
      if (move(-1)) event.preventDefault();
    } else if (event.key === "Enter") {
      const active = ordered.find((thread) => thread.id === activeId);
      if (active && onSelect) {
        event.preventDefault();
        onSelect(active.id);
      }
    }
  };
  const row = (thread: ISearchableThread) => {
    const active = thread.id === activeId;
    const content = (
      <span className="flex w-full min-w-0 items-start gap-2">
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="truncate text-base text-foreground">{thread.title}</span>
          <span className="truncate text-sm font-normal text-muted-foreground">{thread.preview}</span>
        </span>
        {thread.pinned && !onPinnedChange && (
          <RowIcon text="base">
            <PinIcon aria-hidden="true" className="size-4 fill-current text-muted-foreground" />
          </RowIcon>
        )}
      </span>
    );
    const option = onSelect ? (
      <Button
        key={thread.id}
        id={optionId(thread.id)}
        type="button"
        role={roles.item}
        tabIndex={-1}
        aria-selected={active}
        onMouseDown={(event) => event.preventDefault()}
        onClick={() => {
          onActiveChange?.(thread.id);
          onSelect(thread.id);
        }}
        variant="ghost"
        align="start"
        size="content"
        fullWidth
        className={cn("min-w-0 shrink", active && "border-primary bg-secondary forced-colors:border-[Highlight]")}
      >
        {content}
      </Button>
    ) : (
      <div
        key={thread.id}
        id={optionId(thread.id)}
        role={roles.item}
        aria-selected={active}
        className={cn(
          "min-w-0 flex-1 rounded-sm border border-transparent px-control-x py-2",
          active && "border-primary bg-secondary forced-colors:border-[Highlight]",
        )}
      >
        {content}
      </div>
    );
    if (!onPinnedChange) return option;
    return (
      <div key={thread.id} role="row" className="flex items-start gap-1">
        {option}
        <div role="gridcell" className="flex shrink-0 border border-transparent py-2">
          <RowIcon text="base" className="w-auto">
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label={`${thread.pinned ? "Unpin" : "Pin"} ${thread.title}`}
              onClick={() => onPinnedChange(thread.id, !thread.pinned)}
            >
              <PinIcon aria-hidden="true" className={thread.pinned ? "fill-current" : undefined} />
            </Button>
          </RowIcon>
        </div>
      </div>
    );
  };
  return (
    <div
      data-testid="ThreadSearch"
      data-slot="thread-search"
      data-scroll="none"
      className={cn(card, "max-w-sm gap-1.5", variant === "scrollable" && "max-h-48", className)}
      {...props}
    >
      <InputGroup className="shrink-0">
        <InputGroupAddon>
          <SearchIcon aria-hidden="true" />
        </InputGroupAddon>
        <InputGroupInput
          value={query}
          readOnly={!onQueryChange}
          onChange={(event) => onQueryChange?.(event.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Search threads"
          aria-label="Search threads"
          role="combobox"
          aria-haspopup={roles.popup}
          aria-expanded={true}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={ordered.some((thread) => thread.id === activeId) ? optionId(activeId) : undefined}
        />
      </InputGroup>

      <div
        id={listId}
        ref={listRef}
        role={roles.popup}
        aria-label="Threads"
        className={cn(
          "flex min-h-0 flex-col gap-1.5",
          variant === "scrollable" && "-mx-0.5 overflow-y-auto p-0.5 [&>*]:shrink-0",
        )}
      >
        {pinned.length > 0 && (
          <div role={roles.group} aria-label="Pinned" className="flex flex-col gap-1">
            <span aria-hidden className={"px-control-x pt-1 text-sm text-muted-foreground"}>
              Pinned
            </span>
            {pinned.map(row)}
          </div>
        )}

        {groups.map((group) => (
          <div key={group} role={roles.group} aria-label={group} className="flex flex-col gap-1">
            <span aria-hidden className={"px-control-x pt-1 text-sm text-muted-foreground"}>
              {group}
            </span>
            {matches.filter((thread) => !thread.pinned && thread.group === group).map(row)}
          </div>
        ))}
      </div>

      {matches.length === 0 && (
        <span role="status" className="text-muted-foreground px-2 py-4 text-center text-sm">
          No thread matches “{query}”
        </span>
      )}
    </div>
  );
}
