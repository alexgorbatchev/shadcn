import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  Button2
} from "./chunk-n55bgxnb.js";
import {
  InputGroup2,
  InputGroupAddon2,
  InputGroupInput2
} from "./chunk-gvm4k787.js";
import {
  ScrollBar2
} from "./chunk-1cfsr3k6.js";
import {
  IconSlot2
} from "./chunk-fsemjvmp.js";
import {
  card
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/ThreadSearch.tsx
import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area";
import { useId, useRef } from "react";
import { PinIcon, SearchIcon } from "lucide-react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
var LISTBOX_ROLES = { popup: "listbox", group: "group", item: "option" };
var GRID_ROLES = { popup: "grid", group: "rowgroup", item: "gridcell" };
var RESULT_FOCUS_SPACE = 2;
function ThreadSearch2({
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
}) {
  const listId = useId();
  const roles = onPinnedChange ? GRID_ROLES : LISTBOX_ROLES;
  const viewportRef = useRef(null);
  const optionId = (id) => `${listId}-${id}`;
  const matches = threads.filter((thread) => `${thread.title} ${thread.preview}`.toLowerCase().includes(query.toLowerCase()));
  const pinned = matches.filter((thread) => thread.pinned);
  const groups = [...new Set(matches.filter((t) => !t.pinned).map((t) => t.group))];
  const ordered = [
    ...pinned,
    ...groups.flatMap((group) => matches.filter((thread) => !thread.pinned && thread.group === group))
  ];
  const move = (delta) => {
    if (ordered.length === 0 || !onActiveChange)
      return false;
    const at = ordered.findIndex((thread) => thread.id === activeId);
    const from = at === -1 ? delta > 0 ? -1 : 0 : at;
    const nextIndex = (from + delta + ordered.length) % ordered.length;
    const next = ordered[nextIndex];
    if (!next)
      return false;
    onActiveChange(next.id);
    const viewport = viewportRef.current;
    const root = viewport?.getRootNode();
    if (viewport && nextIndex === 0) {
      viewport.scrollTop = 0;
    } else if (viewport && (root instanceof Document || root instanceof ShadowRoot)) {
      const option = root.getElementById(optionId(next.id));
      if (option) {
        const frame = viewport.getBoundingClientRect();
        const row = onPinnedChange ? option.parentElement ?? option : option;
        const bounds = row.getBoundingClientRect();
        const start = bounds.top - frame.top - RESULT_FOCUS_SPACE;
        const end = bounds.bottom - frame.bottom + RESULT_FOCUS_SPACE;
        if (start < 0)
          viewport.scrollTop += start;
        else if (end > 0)
          viewport.scrollTop += end;
      }
    }
    return true;
  };
  const onKeyDown = (event) => {
    if (event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229)
      return;
    if (event.key === "ArrowDown") {
      if (move(1))
        event.preventDefault();
    } else if (event.key === "ArrowUp") {
      if (move(-1))
        event.preventDefault();
    } else if (event.key === "Enter") {
      const active = ordered.find((thread) => thread.id === activeId);
      if (active && onSelect) {
        event.preventDefault();
        onSelect(active.id);
      }
    }
  };
  const row = (thread) => {
    const active = thread.id === activeId;
    const content = /* @__PURE__ */ jsxs("span", {
      className: "flex w-full min-w-0 items-start gap-2",
      children: [
        /* @__PURE__ */ jsxs("span", {
          className: "flex min-w-0 flex-1 flex-col gap-0.5",
          children: [
            /* @__PURE__ */ jsx("span", {
              className: "line-clamp-2 text-base wrap-anywhere whitespace-normal text-foreground",
              children: thread.title
            }),
            /* @__PURE__ */ jsx("span", {
              className: "truncate text-sm font-normal text-muted-foreground",
              children: thread.preview
            })
          ]
        }),
        thread.pinned && !onPinnedChange && /* @__PURE__ */ jsx(IconSlot2, {
          text: "base",
          children: /* @__PURE__ */ jsx(PinIcon, {
            "aria-hidden": "true",
            className: "size-4 fill-current text-muted-foreground"
          })
        })
      ]
    });
    const option = onSelect ? /* @__PURE__ */ jsx(Button2, {
      id: optionId(thread.id),
      type: "button",
      role: roles.item,
      tabIndex: -1,
      "aria-selected": active,
      onMouseDown: (event) => event.preventDefault(),
      onClick: () => {
        onActiveChange?.(thread.id);
        onSelect(thread.id);
      },
      variant: "ghost",
      align: "start",
      size: "content",
      fullWidth: true,
      className: cn2("min-w-0 shrink py-control-gap", active && "border-primary bg-secondary forced-colors:border-[Highlight]"),
      children: content
    }, thread.id) : /* @__PURE__ */ jsx("div", {
      id: optionId(thread.id),
      role: roles.item,
      "aria-selected": active,
      className: cn2("min-w-0 flex-1 rounded-sm border border-transparent px-control-x py-control-gap", active && "border-primary bg-secondary forced-colors:border-[Highlight]"),
      children: content
    }, thread.id);
    if (!onPinnedChange)
      return option;
    return /* @__PURE__ */ jsxs("div", {
      role: "row",
      className: "flex items-start gap-1",
      children: [
        option,
        /* @__PURE__ */ jsx("div", {
          role: "gridcell",
          className: "flex shrink-0 border border-transparent py-control-gap",
          children: /* @__PURE__ */ jsx(IconSlot2, {
            text: "base",
            className: "w-auto",
            children: /* @__PURE__ */ jsx(Button2, {
              type: "button",
              variant: "outline",
              size: "icon",
              "aria-label": `${thread.pinned ? "Unpin" : "Pin"} ${thread.title}`,
              onClick: () => onPinnedChange(thread.id, !thread.pinned),
              children: /* @__PURE__ */ jsx(PinIcon, {
                "aria-hidden": "true",
                className: thread.pinned ? "fill-current" : undefined
              })
            })
          })
        })
      ]
    }, thread.id);
  };
  const results = /* @__PURE__ */ jsxs(Fragment, {
    children: [
      pinned.length > 0 && /* @__PURE__ */ jsxs("div", {
        role: roles.group,
        "aria-label": "Pinned",
        className: "flex flex-col gap-1",
        children: [
          /* @__PURE__ */ jsx("span", {
            "aria-hidden": true,
            className: "px-control-x pt-1 text-sm text-muted-foreground",
            children: "Pinned"
          }),
          pinned.map(row)
        ]
      }),
      groups.map((group) => /* @__PURE__ */ jsxs("div", {
        role: roles.group,
        "aria-label": group,
        className: "flex flex-col gap-1",
        children: [
          /* @__PURE__ */ jsx("span", {
            "aria-hidden": true,
            className: "px-control-x pt-1 text-sm text-muted-foreground",
            children: group
          }),
          matches.filter((thread) => !thread.pinned && thread.group === group).map(row)
        ]
      }, group))
    ]
  });
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "ThreadSearch",
    "data-slot": "thread-search",
    "data-scroll": "none",
    className: cn2(card, "max-w-sm gap-1.5", variant === "scrollable" && "max-h-48", className),
    ...props,
    children: [
      /* @__PURE__ */ jsxs(InputGroup2, {
        className: "shrink-0",
        children: [
          /* @__PURE__ */ jsx(InputGroupAddon2, {
            children: /* @__PURE__ */ jsx(SearchIcon, {
              "aria-hidden": "true"
            })
          }),
          /* @__PURE__ */ jsx(InputGroupInput2, {
            value: query,
            readOnly: !onQueryChange,
            onChange: (event) => onQueryChange?.(event.target.value),
            onKeyDown,
            placeholder: "Search threads",
            "aria-label": "Search threads",
            role: "combobox",
            "aria-haspopup": roles.popup,
            "aria-expanded": true,
            "aria-controls": listId,
            "aria-autocomplete": "list",
            "aria-activedescendant": ordered.some((thread) => thread.id === activeId) ? optionId(activeId) : undefined
          })
        ]
      }),
      variant === "scrollable" ? /* @__PURE__ */ jsxs(ScrollAreaPrimitive.Root, {
        className: "relative -mx-0.5 flex min-h-0 flex-col",
        children: [
          /* @__PURE__ */ jsx(ScrollAreaPrimitive.Viewport, {
            id: listId,
            ref: viewportRef,
            role: roles.popup,
            "aria-label": "Threads",
            tabIndex: -1,
            className: "min-h-0 scroll-py-0.5 px-0.5 data-has-overflow-y:pe-3",
            children: /* @__PURE__ */ jsx(ScrollAreaPrimitive.Content, {
              className: "flex min-w-0! flex-col gap-1.5 py-0.5",
              children: results
            })
          }),
          /* @__PURE__ */ jsx(ScrollBar2, {
            className: "absolute inset-y-0 end-0 rounded-full bg-muted [&_[data-slot=scroll-area-thumb]]:bg-muted-foreground"
          })
        ]
      }) : /* @__PURE__ */ jsx("div", {
        id: listId,
        role: roles.popup,
        "aria-label": "Threads",
        className: "flex min-h-0 flex-col gap-1.5",
        children: results
      }),
      matches.length === 0 && /* @__PURE__ */ jsxs("span", {
        role: "status",
        className: "text-muted-foreground px-2 py-4 text-center text-sm",
        children: [
          "No thread matches “",
          query,
          "”"
        ]
      })
    ]
  });
}

export { ThreadSearch2 };
