import type { IAnalyticsProps } from "../../analytics/types.js";
import { useAnalyticsCallback } from "../../hooks/useAnalyticsCallback.js";
import { useHighlightSource } from "../../hooks/useHighlightSource.js";
import {
  Children,
  isValidElement,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentProps,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
} from "react";
import type { IDensityProps } from "../../density/types.js";
import { Command as CommandPrimitive } from "cmdk";
import { CheckIcon, SearchIcon } from "lucide-react";
import { cn } from "../../utils/cn.js";
import { wrapControlText } from "../../utils/wrapControlText.js";
import { useMergedRefs } from "@base-ui/utils/useMergedRefs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../Dialog.js";
import { ItemShortcut } from "../ItemShortcut.js";
import { InputGroup, InputGroupAddon, InputGroupInput } from "../InputGroup.js";

type CommandProps = ComponentProps<typeof CommandPrimitive> & IDensityProps;

/** Dispatched on a highlighted item that explains why it is disabled when Enter selects it. */
const DISABLED_SELECT = "command-item-disabled-select";
const ITEM = '[cmdk-item=""]';
const STEPS: Record<string, number> = { ArrowDown: 1, ArrowUp: -1 };

function hasModifier(event: KeyboardEvent): boolean {
  return event.altKey || event.ctrlKey || event.metaKey || event.shiftKey;
}

/**
 * cmdk skips disabled items while navigating. Items with a disabled reason must stay reachable, so while any is
 * listed the arrow, Home and End keys move through every enabled item and every item with a reason.
 */
function moveThroughReasons(
  event: KeyboardEvent<HTMLDivElement>,
  loop: boolean,
  select: (value: string) => void,
): void {
  if (hasModifier(event) || event.nativeEvent.isComposing) return;
  const items = [...event.currentTarget.querySelectorAll<HTMLElement>(ITEM)].filter(
    (item) => item.getAttribute("aria-disabled") !== "true" || item.hasAttribute("data-disabled-reason"),
  );
  if (!items.some((item) => item.hasAttribute("data-disabled-reason"))) return;
  const current = items.findIndex((item) => item.getAttribute("aria-selected") === "true");
  if (event.key === "Enter") {
    const item = items[current];
    if (!item?.hasAttribute("data-disabled-reason")) return;
    event.preventDefault();
    item.dispatchEvent(new Event(DISABLED_SELECT));
    return;
  }
  const step = STEPS[event.key];
  const last = items.length - 1;
  let next: number;
  if (event.key === "Home") next = 0;
  else if (event.key === "End") next = last;
  else if (step === undefined) return;
  else if (current < 0) next = step > 0 ? 0 : last;
  else if (loop) next = (current + step + items.length) % items.length;
  else next = Math.min(Math.max(current + step, 0), last);
  const target = items[next];
  if (!target) return;
  event.preventDefault();
  select(target.getAttribute("data-value") ?? "");
}

/** Brings the highlighted item, and its group heading when it leads the group, into view as cmdk does. */
function revealSelected(root: HTMLElement | null, value: string): void {
  const item = value ? root?.querySelector<HTMLElement>(`${ITEM}[data-value="${CSS.escape(value)}"]`) : null;
  const list = item?.closest<HTMLElement>('[cmdk-list=""]');
  if (!item || !list) return;
  const heading =
    item.parentElement?.firstChild === item
      ? item.closest('[cmdk-group=""]')?.querySelector('[cmdk-group-heading=""]')
      : null;
  // A controlled highlight can change while the entire palette is offscreen.
  // Scroll only its list so mounting a palette never moves the document.
  const viewport = list.getBoundingClientRect();
  const padding = getComputedStyle(list);
  const top = viewport.top + (parseFloat(padding.scrollPaddingTop) || 0);
  const bottom = viewport.bottom - (parseFloat(padding.scrollPaddingBottom) || 0);
  const row = item.getBoundingClientRect();
  const start = heading?.getBoundingClientRect().top ?? row.top;
  if (row.bottom > bottom) list.scrollTop += row.bottom - bottom;
  else if (start < top) list.scrollTop -= Math.min(top - start, bottom - row.bottom);
}

/**
 * cmdk keeps the ID of the option highlighted before when a controlled highlight moves to an option that has only just
 * appeared, so assistive technology would announce the wrong one. This follows the option that is highlighted.
 */
function followActiveOption(root: HTMLElement): () => void {
  const sync = (): void => {
    const id = root.querySelector(`${ITEM}[aria-selected="true"]`)?.id;
    for (const element of root.querySelectorAll('[cmdk-input=""], [cmdk-list=""]')) {
      if (!id) element.removeAttribute("aria-activedescendant");
      else if (element.getAttribute("aria-activedescendant") !== id) element.setAttribute("aria-activedescendant", id);
    }
  };
  const observer = new MutationObserver(sync);
  observer.observe(root, {
    attributeFilter: ["aria-selected", "aria-activedescendant"],
    childList: true,
    subtree: true,
  });
  sync();
  return () => observer.disconnect();
}

function Command({
  density,
  className,
  value: valueProp,
  defaultValue = "",
  onValueChange,
  onKeyDown,
  loop = false,
  ref,
  ...props
}: CommandProps): ReactElement {
  // The highlight is controlled here so items with disabled reasons can receive it from the keyboard.
  const [ownValue, setOwnValue] = useState(defaultValue);
  const value = valueProp ?? ownValue;
  const highlightSource = useHighlightSource();
  const [refusals, setRefusals] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const mergedRef = useMergedRefs(ref, root);
  // cmdk calls scrollIntoView on the initial selection, scrolling every ancestor.
  // Apply a supplied value after registration, before paint, then reveal it in the list alone.
  const [ready, setReady] = useState(!value);
  useLayoutEffect(() => {
    if (!ready) setReady(true);
    else revealSelected(root.current, value);
  }, [ready, value]);
  useEffect(() => (root.current ? followActiveOption(root.current) : undefined), []);
  const select = (next: string): void => {
    if (!ready) return;
    if (valueProp === undefined) setOwnValue(next);
    else if (next !== valueProp) setRefusals((count) => count + 1);
    onValueChange?.(next);
  };
  return (
    <CommandPrimitive
      ref={mergedRef}
      data-density={density}
      data-slot="command"
      {...highlightSource}
      className={cn(
        "group/command flex size-full flex-col overflow-hidden bg-popover p-1 text-popover-foreground",
        className,
      )}
      {...props}
      loop={loop}
      // cmdk moves its own highlight before it asks, such as to nothing when no listed item is enabled, and never
      // learns that the owner kept the old one. It trims the value, so a space makes it read an unchanged one again.
      value={!ready ? "" : refusals % 2 ? `${value} ` : value}
      onValueChange={select}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (!event.defaultPrevented) moveThroughReasons(event, loop, select);
      }}
    />
  );
}

type CommandDialogProps<Payload> = ComponentProps<typeof Dialog<Payload>> &
  IDensityProps & {
    title?: string;
    description?: string;
    className?: string;
    showCloseButton?: boolean;
    size?: ComponentProps<typeof DialogContent>["size"];
  };

function CommandDialog<Payload>({
  title = "Command Palette",
  description = "Search for a command to run.",
  children,
  density,
  className,
  showCloseButton = false,
  size,
  ...props
}: CommandDialogProps<Payload>): ReactElement {
  return (
    <Dialog<Payload> {...props}>
      {(state) => (
        <DialogContent
          density={density}
          size={size}
          className={cn(
            "overflow-hidden p-0",
            // The Close button is as tall as the search field beside it, and both keep the same 12px from the frame.
            showCloseButton &&
              "[&_[data-slot=command-input-wrapper]]:pe-[calc(8px+var(--ag-control-h)+var(--ag-control-gap))] [&>[data-slot=dialog-close]]:end-3 [&>[data-slot=dialog-close]]:top-3 [&>[data-slot=dialog-close]]:size-control",
            className,
          )}
          showCloseButton={showCloseButton}
        >
          <DialogHeader className="sr-only">
            <DialogTitle>{title}</DialogTitle>
            <DialogDescription>{description}</DialogDescription>
          </DialogHeader>
          {typeof children === "function" ? children(state) : children}
        </DialogContent>
      )}
    </Dialog>
  );
}

function CommandInput({ className, ...props }: ComponentProps<typeof CommandPrimitive.Input>): ReactElement {
  return (
    <div data-slot="command-input-wrapper" className="p-2 pb-1">
      <InputGroup>
        <CommandPrimitive.Input asChild data-slot="input-group-control" className={className} {...props}>
          <InputGroupInput />
        </CommandPrimitive.Input>
        <InputGroupAddon>
          <SearchIcon aria-hidden="true" />
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}

function CommandList({ className, ...props }: ComponentProps<typeof CommandPrimitive.List>): ReactElement {
  return (
    <CommandPrimitive.List
      data-slot="command-list"
      className={cn(
        "max-h-[min(28rem,calc(0.6*var(--visible-height,100dvh)))] scroll-py-1 overflow-x-hidden overflow-y-auto pt-1 pb-1 outline-none",
        className,
      )}
      {...props}
    />
  );
}

function CommandEmpty({ className, ...props }: ComponentProps<typeof CommandPrimitive.Empty>): ReactElement {
  return (
    <CommandPrimitive.Empty
      data-slot="command-empty"
      className={cn("p-panel text-center text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

function CommandGroup({ className, ...props }: ComponentProps<typeof CommandPrimitive.Group>): ReactElement {
  return (
    <CommandPrimitive.Group
      data-slot="command-group"
      className={cn(
        // Under a visible search field the rows are as far from the frame as the field, so both share their edges. A field
        // a caller hides in a wrapper of its own leaves the rows as near the frame as a menu's.
        "overflow-hidden p-1 group-has-[>[data-slot=command-input-wrapper]]/command:px-2 [&_[cmdk-group-heading]]:px-control-x [&_[cmdk-group-heading]]:py-1 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

function CommandSeparator({ className, ...props }: ComponentProps<typeof CommandPrimitive.Separator>): ReactElement {
  return (
    <CommandPrimitive.Separator data-slot="command-separator" className={cn("h-px bg-border", className)} {...props} />
  );
}

type CommandItemProps = ComponentProps<typeof CommandPrimitive.Item> &
  IAnalyticsProps & {
    /**
     * Disables the item while keeping it reachable with the arrow keys, and shows why as visible secondary text that
     * the item references through `aria-describedby`.
     */
    disabledReason?: string;
    /** Runs instead of `onSelect` when Enter or a click selects an item with a disabled reason, to announce it. */
    onDisabledSelect?: () => void;
    /** Gives the item a minimum height of 44px when the primary pointer is coarse. */
    touchTarget?: boolean;
  };

function CommandItem({
  analytics,
  className,
  children,
  disabledReason,
  onDisabledSelect,
  ref,
  touchTarget,
  ...props
}: CommandItemProps): ReactElement {
  const trackedOnSelect = useAnalyticsCallback("CommandItem", analytics, { name: "ui.activate" }, props.onSelect);
  const reasonId = useId();
  const item = useRef<HTMLDivElement>(null);
  const mergedRef = useMergedRefs(ref, item);
  const disabledSelect = useRef(onDisabledSelect);
  useEffect(() => {
    disabledSelect.current = onDisabledSelect;
  });
  useEffect(() => {
    const element = item.current;
    if (!element || !disabledReason) return;
    const select = (): void => disabledSelect.current?.();
    element.addEventListener(DISABLED_SELECT, select);
    return () => element.removeEventListener(DISABLED_SELECT, select);
  }, [disabledReason]);

  let contentChildren: ReactNode = children;
  const shortcutChildren: ReactNode[] = [];
  if (disabledReason) {
    const rest: ReactNode[] = [];
    for (const child of Children.toArray(children)) {
      if (isValidElement(child) && child.type === CommandShortcut) shortcutChildren.push(child);
      else rest.push(child);
    }
    contentChildren = rest;
  }

  return (
    <CommandPrimitive.Item
      ref={mergedRef}
      data-slot="command-item"
      data-disabled-reason={disabledReason ? "" : undefined}
      className={cn(
        "group/command-item relative flex min-h-(--command-item-h) items-center gap-control-gap rounded-sm px-control-x text-sm outline-none select-none [--command-item-h:var(--ag-control-h)] data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 data-[selected=true]:bg-muted data-[selected=true]:text-foreground data-disabled-reason:data-[disabled=true]:pointer-events-auto data-disabled-reason:data-[disabled=true]:opacity-100 data-disabled-reason:data-[disabled=true]:text-muted-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:size-4 control-text-trim",
        "in-data-[highlight-source=keyboard]:data-[selected=true]:outline-solid in-data-[highlight-source=keyboard]:data-[selected=true]:outline-(length:--focus-line) in-data-[highlight-source=keyboard]:data-[selected=true]:-outline-offset-2 in-data-[highlight-source=keyboard]:data-[selected=true]:outline-muted-foreground",
        // The content brings its own space, so the first line sits where the only line of a one-line row does and a row
        // of several lines grows. Icons and shortcuts stay beside that first line.
        "[&>[data-slot=control-label]]:my-[calc((var(--command-item-h)-1cap)/2)] [&>:not(svg,[data-slot])]:[text-box:normal] [&>:not(svg,[data-slot])]:my-[max(2px,calc((var(--command-item-h)-1lh)/2))] icon-first-line [--icon-line:var(--command-item-h)]",
        touchTarget && "pointer-coarse:[--command-item-h:max(2.75rem,var(--ag-control-h))]",
        className,
      )}
      {...props}
      disabled={Boolean(disabledReason) || props.disabled}
      aria-describedby={
        [props["aria-describedby"], disabledReason ? reasonId : undefined].filter(Boolean).join(" ") || undefined
      }
      // cmdk ignores clicks on disabled items, so the capture phase announces why instead.
      onClickCapture={disabledReason ? () => onDisabledSelect?.() : props.onClickCapture}
      onSelect={trackedOnSelect}
    >
      {disabledReason ? (
        // The reason starts under the label when an icon leads the row.
        <span className="flex min-w-0 flex-1 flex-col has-[>:first-child_svg:first-child]:*:data-[slot=command-item-reason]:ps-[calc(1rem+var(--ag-control-gap))]">
          <span className="flex min-h-[1lh] min-w-0 items-center gap-control-gap control-text-trim">
            {wrapControlText(contentChildren)}
          </span>
          <span id={reasonId} data-slot="command-item-reason" className="text-xs text-muted-foreground">
            {disabledReason}
          </span>
        </span>
      ) : (
        wrapControlText(children)
      )}
      {disabledReason && shortcutChildren}
      <CheckIcon
        aria-hidden="true"
        className="ms-auto opacity-0 group-has-data-[slot=command-shortcut]/command-item:hidden group-data-[checked=true]/command-item:opacity-100"
      />
    </CommandPrimitive.Item>
  );
}

function CommandShortcut({ className, ...props }: ComponentProps<typeof ItemShortcut>): ReactElement {
  return (
    <ItemShortcut
      data-slot="command-shortcut"
      className={cn("my-[calc((var(--command-item-h)-1cap)/2)] self-start", className)}
      {...props}
    />
  );
}

export {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandSeparator,
  CommandShortcut,
};
