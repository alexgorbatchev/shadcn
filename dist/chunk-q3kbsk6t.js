import {
  ItemShortcut,
  useHighlightSource
} from "./chunk-c79b4tq0.js";
import {
  cn2
} from "./chunk-0crpymmr.js";
import {
  wrapControlText
} from "./chunk-311evavt.js";
import {
  Dialog2,
  DialogContent2,
  DialogHeader2,
  DialogTitle2,
  DialogDescription2
} from "./chunk-0jqgcy52.js";
import {
  InputGroup2,
  InputGroupAddon2,
  InputGroupInput2
} from "./chunk-8ntb708w.js";
import {
  useAnalyticsCallback
} from "./chunk-7rgee5rs.js";

// src/components/command/Command.tsx
import {
  Children,
  isValidElement,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState
} from "react";
import { Command as CommandPrimitive } from "cmdk";
import { CheckIcon, SearchIcon } from "lucide-react";
import { useMergedRefs } from "@base-ui/utils/useMergedRefs";
import { jsx, jsxs } from "react/jsx-runtime";
var DISABLED_SELECT = "command-item-disabled-select";
var ITEM = '[cmdk-item=""]';
var STEPS = { ArrowDown: 1, ArrowUp: -1 };
function hasModifier(event) {
  return event.altKey || event.ctrlKey || event.metaKey || event.shiftKey;
}
function moveThroughReasons(event, loop, select) {
  if (hasModifier(event) || event.nativeEvent.isComposing)
    return;
  const items = [...event.currentTarget.querySelectorAll(ITEM)].filter((item) => item.getAttribute("aria-disabled") !== "true" || item.hasAttribute("data-disabled-reason"));
  if (!items.some((item) => item.hasAttribute("data-disabled-reason")))
    return;
  const current = items.findIndex((item) => item.getAttribute("aria-selected") === "true");
  if (event.key === "Enter") {
    const item = items[current];
    if (!item?.hasAttribute("data-disabled-reason"))
      return;
    event.preventDefault();
    item.dispatchEvent(new Event(DISABLED_SELECT));
    return;
  }
  const step = STEPS[event.key];
  const last = items.length - 1;
  let next;
  if (event.key === "Home")
    next = 0;
  else if (event.key === "End")
    next = last;
  else if (step === undefined)
    return;
  else if (current < 0)
    next = step > 0 ? 0 : last;
  else if (loop)
    next = (current + step + items.length) % items.length;
  else
    next = Math.min(Math.max(current + step, 0), last);
  const target = items[next];
  if (!target)
    return;
  event.preventDefault();
  select(target.getAttribute("data-value") ?? "");
}
function revealSelected(root, value) {
  const item = value ? root?.querySelector(`${ITEM}[data-value="${CSS.escape(value)}"]`) : null;
  const list = item?.closest('[cmdk-list=""]');
  if (!item || !list)
    return;
  const heading = item.parentElement?.firstChild === item ? item.closest('[cmdk-group=""]')?.querySelector('[cmdk-group-heading=""]') : null;
  const viewport = list.getBoundingClientRect();
  const padding = getComputedStyle(list);
  const top = viewport.top + (parseFloat(padding.scrollPaddingTop) || 0);
  const bottom = viewport.bottom - (parseFloat(padding.scrollPaddingBottom) || 0);
  const row = item.getBoundingClientRect();
  const start = heading?.getBoundingClientRect().top ?? row.top;
  if (row.bottom > bottom)
    list.scrollTop += row.bottom - bottom;
  else if (start < top)
    list.scrollTop -= Math.min(top - start, bottom - row.bottom);
}
function followActiveOption(root) {
  const sync = () => {
    const id = root.querySelector(`${ITEM}[aria-selected="true"]`)?.id;
    for (const element of root.querySelectorAll('[cmdk-input=""], [cmdk-list=""]')) {
      if (!id)
        element.removeAttribute("aria-activedescendant");
      else if (element.getAttribute("aria-activedescendant") !== id)
        element.setAttribute("aria-activedescendant", id);
    }
  };
  const observer = new MutationObserver(sync);
  observer.observe(root, {
    attributeFilter: ["aria-selected", "aria-activedescendant"],
    childList: true,
    subtree: true
  });
  sync();
  return () => observer.disconnect();
}
function Command2({
  density,
  className,
  value: valueProp,
  defaultValue = "",
  onValueChange,
  onKeyDown,
  loop = false,
  ref,
  ...props
}) {
  const [ownValue, setOwnValue] = useState(defaultValue);
  const value = valueProp ?? ownValue;
  const highlightSource = useHighlightSource();
  const [refusals, setRefusals] = useState(0);
  const root = useRef(null);
  const mergedRef = useMergedRefs(ref, root);
  const [ready, setReady] = useState(!value);
  useLayoutEffect(() => {
    if (!ready)
      setReady(true);
    else
      revealSelected(root.current, value);
  }, [ready, value]);
  useEffect(() => root.current ? followActiveOption(root.current) : undefined, []);
  const select = (next) => {
    if (!ready)
      return;
    if (valueProp === undefined)
      setOwnValue(next);
    else if (next !== valueProp)
      setRefusals((count) => count + 1);
    onValueChange?.(next);
  };
  return /* @__PURE__ */ jsx(CommandPrimitive, {
    ref: mergedRef,
    "data-density": density,
    "data-slot": "command",
    ...highlightSource,
    className: cn2("group/command flex size-full flex-col overflow-hidden bg-popover p-1 text-popover-foreground", className),
    ...props,
    loop,
    value: !ready ? "" : refusals % 2 ? `${value} ` : value,
    onValueChange: select,
    onKeyDown: (event) => {
      onKeyDown?.(event);
      if (!event.defaultPrevented)
        moveThroughReasons(event, loop, select);
    }
  });
}
function CommandDialog2({
  title = "Command Palette",
  description = "Search for a command to run.",
  children,
  density,
  className,
  showCloseButton = false,
  size,
  ...props
}) {
  return /* @__PURE__ */ jsx(Dialog2, {
    ...props,
    children: (state) => /* @__PURE__ */ jsxs(DialogContent2, {
      density,
      size,
      className: cn2("overflow-hidden p-0", showCloseButton && "[&_[data-slot=command-input-wrapper]]:pe-[calc(8px+var(--ag-control-h)+var(--ag-control-gap))] [&>[data-slot=dialog-close]]:end-3 [&>[data-slot=dialog-close]]:top-3 [&>[data-slot=dialog-close]]:size-control", className),
      showCloseButton,
      children: [
        /* @__PURE__ */ jsxs(DialogHeader2, {
          className: "sr-only",
          children: [
            /* @__PURE__ */ jsx(DialogTitle2, {
              children: title
            }),
            /* @__PURE__ */ jsx(DialogDescription2, {
              children: description
            })
          ]
        }),
        typeof children === "function" ? children(state) : children
      ]
    })
  });
}
function CommandInput2({ className, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-slot": "command-input-wrapper",
    className: "p-2 pb-1",
    children: /* @__PURE__ */ jsxs(InputGroup2, {
      children: [
        /* @__PURE__ */ jsx(CommandPrimitive.Input, {
          asChild: true,
          "data-slot": "input-group-control",
          className,
          ...props,
          children: /* @__PURE__ */ jsx(InputGroupInput2, {})
        }),
        /* @__PURE__ */ jsx(InputGroupAddon2, {
          children: /* @__PURE__ */ jsx(SearchIcon, {
            "aria-hidden": "true"
          })
        })
      ]
    })
  });
}
function CommandList2({ className, ...props }) {
  return /* @__PURE__ */ jsx(CommandPrimitive.List, {
    "data-slot": "command-list",
    className: cn2("max-h-[min(28rem,calc(0.6*var(--visible-height,100dvh)))] scroll-py-1 overflow-x-hidden overflow-y-auto pt-1 pb-1 outline-none", className),
    ...props
  });
}
function CommandEmpty2({ className, ...props }) {
  return /* @__PURE__ */ jsx(CommandPrimitive.Empty, {
    "data-slot": "command-empty",
    className: cn2("p-panel text-center text-sm text-muted-foreground", className),
    ...props
  });
}
function CommandGroup2({ className, ...props }) {
  return /* @__PURE__ */ jsx(CommandPrimitive.Group, {
    "data-slot": "command-group",
    className: cn2("overflow-hidden p-1 group-has-[>[data-slot=command-input-wrapper]]/command:px-2 [&_[cmdk-group-heading]]:px-control-x [&_[cmdk-group-heading]]:py-1 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground", className),
    ...props
  });
}
function CommandSeparator2({ className, ...props }) {
  return /* @__PURE__ */ jsx(CommandPrimitive.Separator, {
    "data-slot": "command-separator",
    className: cn2("h-px bg-border", className),
    ...props
  });
}
function CommandItem2({
  analytics,
  className,
  children,
  disabledReason,
  onDisabledSelect,
  ref,
  touchTarget,
  ...props
}) {
  const trackedOnSelect = useAnalyticsCallback("CommandItem", analytics, { name: "ui.activate" }, props.onSelect);
  const reasonId = useId();
  const item = useRef(null);
  const mergedRef = useMergedRefs(ref, item);
  const disabledSelect = useRef(onDisabledSelect);
  useEffect(() => {
    disabledSelect.current = onDisabledSelect;
  });
  useEffect(() => {
    const element = item.current;
    if (!element || !disabledReason)
      return;
    const select = () => disabledSelect.current?.();
    element.addEventListener(DISABLED_SELECT, select);
    return () => element.removeEventListener(DISABLED_SELECT, select);
  }, [disabledReason]);
  let contentChildren = children;
  const shortcutChildren = [];
  if (disabledReason) {
    const rest = [];
    for (const child of Children.toArray(children)) {
      if (isValidElement(child) && child.type === CommandShortcut2)
        shortcutChildren.push(child);
      else
        rest.push(child);
    }
    contentChildren = rest;
  }
  return /* @__PURE__ */ jsxs(CommandPrimitive.Item, {
    ref: mergedRef,
    "data-slot": "command-item",
    "data-disabled-reason": disabledReason ? "" : undefined,
    className: cn2("group/command-item relative flex min-h-(--command-item-h) items-center gap-control-gap rounded-sm px-control-x text-sm outline-none select-none [--command-item-h:var(--ag-control-h)] data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 data-[selected=true]:bg-muted data-[selected=true]:text-foreground data-disabled-reason:data-[disabled=true]:pointer-events-auto data-disabled-reason:data-[disabled=true]:opacity-100 data-disabled-reason:data-[disabled=true]:text-muted-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:size-4 control-text-trim", "in-data-[highlight-source=keyboard]:data-[selected=true]:outline-solid in-data-[highlight-source=keyboard]:data-[selected=true]:outline-(length:--focus-line) in-data-[highlight-source=keyboard]:data-[selected=true]:-outline-offset-2 in-data-[highlight-source=keyboard]:data-[selected=true]:outline-muted-foreground", "[&>[data-slot=control-label]]:my-[calc((var(--command-item-h)-1cap)/2)] [&>:not(svg,[data-slot])]:[text-box:normal] [&>:not(svg,[data-slot])]:my-[max(2px,calc((var(--command-item-h)-1lh)/2))] icon-first-line [--icon-line:var(--command-item-h)]", touchTarget && "pointer-coarse:[--command-item-h:max(2.75rem,var(--ag-control-h))]", className),
    ...props,
    disabled: Boolean(disabledReason) || props.disabled,
    "aria-describedby": [props["aria-describedby"], disabledReason ? reasonId : undefined].filter(Boolean).join(" ") || undefined,
    onClickCapture: disabledReason ? () => onDisabledSelect?.() : props.onClickCapture,
    onSelect: trackedOnSelect,
    children: [
      disabledReason ? /* @__PURE__ */ jsxs("span", {
        className: "flex min-w-0 flex-1 flex-col has-[>:first-child_svg:first-child]:*:data-[slot=command-item-reason]:ps-[calc(1rem+var(--ag-control-gap))]",
        children: [
          /* @__PURE__ */ jsx("span", {
            className: "flex min-h-[1lh] min-w-0 items-center gap-control-gap control-text-trim",
            children: wrapControlText(contentChildren)
          }),
          /* @__PURE__ */ jsx("span", {
            id: reasonId,
            "data-slot": "command-item-reason",
            className: "text-xs text-muted-foreground",
            children: disabledReason
          })
        ]
      }) : wrapControlText(children),
      disabledReason && shortcutChildren,
      /* @__PURE__ */ jsx(CheckIcon, {
        "aria-hidden": "true",
        className: "ms-auto opacity-0 group-has-data-[slot=command-shortcut]/command-item:hidden group-data-[checked=true]/command-item:opacity-100"
      })
    ]
  });
}
function CommandShortcut2({ className, ...props }) {
  return /* @__PURE__ */ jsx(ItemShortcut, {
    "data-slot": "command-shortcut",
    className: cn2("my-[calc((var(--command-item-h)-1cap)/2)] self-start", className),
    ...props
  });
}

export { Command2, CommandDialog2, CommandInput2, CommandList2, CommandEmpty2, CommandGroup2, CommandSeparator2, CommandItem2, CommandShortcut2 };
