import {
  cn2
} from "./chunk-wz4271k5.js";
import {
  Button2
} from "./chunk-4je1rgy2.js";
import {
  InputGroup2,
  InputGroupAddon2,
  InputGroupInput2
} from "./chunk-jp6c8hez.js";
import {
  paper,
  mono
} from "./chunk-fgmcbtyt.js";

// src/components/assistant-ui/elements/ThreadSearch.tsx
import { useId, useRef } from "react";
import { PinIcon, SearchIcon } from "lucide-react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
function ThreadSearch2({
  threads,
  query,
  activeId,
  onQueryChange,
  onActiveChange,
  onSelect,
  variant = "default",
  className,
  ...props
}) {
  const listId = useId();
  const listRef = useRef(null);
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
    const next = ordered[(from + delta + ordered.length) % ordered.length];
    if (!next)
      return false;
    onActiveChange(next.id);
    const root = listRef.current?.getRootNode();
    if (root instanceof Document || root instanceof ShadowRoot) {
      root.getElementById(optionId(next.id))?.scrollIntoView({ block: "nearest" });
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
    const className = cn2("flex flex-col gap-0.5 rounded-md px-2 py-1 text-start transition-colors", thread.id === activeId ? "bg-foreground/[0.05]" : onSelect ? "hover:bg-foreground/[0.03]" : undefined);
    const content = /* @__PURE__ */ jsxs(Fragment, {
      children: [
        /* @__PURE__ */ jsxs("span", {
          className: "flex items-center gap-1.5",
          children: [
            thread.pinned && /* @__PURE__ */ jsx(PinIcon, {
              "aria-hidden": "true",
              className: cn2("size-4")
            }),
            /* @__PURE__ */ jsx("span", {
              className: "min-w-0 flex-1 truncate text-base",
              children: thread.title
            })
          ]
        }),
        /* @__PURE__ */ jsx("span", {
          className: "text-muted-foreground truncate text-sm",
          children: thread.preview
        })
      ]
    });
    return onSelect ? /* @__PURE__ */ jsx(Button2, {
      id: optionId(thread.id),
      type: "button",
      role: "option",
      tabIndex: -1,
      "aria-selected": thread.id === activeId,
      onMouseDown: (event) => event.preventDefault(),
      onClick: () => {
        onActiveChange?.(thread.id);
        onSelect(thread.id);
      },
      variant: "ghost",
      align: "start",
      size: "content",
      fullWidth: true,
      children: content
    }, thread.id) : /* @__PURE__ */ jsx("div", {
      id: optionId(thread.id),
      role: "option",
      "aria-selected": thread.id === activeId,
      className,
      children: content
    }, thread.id);
  };
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "ThreadSearch",
    "data-slot": "thread-search",
    className: cn2(cn2(paper, "flex w-full max-w-sm flex-col gap-1.5 rounded-md p-3", variant === "scrollable" && "max-h-48 overflow-y-auto"), className),
    ...props,
    children: [
      /* @__PURE__ */ jsxs(InputGroup2, {
        children: [
          /* @__PURE__ */ jsx(InputGroupAddon2, {
            children: /* @__PURE__ */ jsx(SearchIcon, {
              "aria-hidden": "true"
            })
          }),
          /* @__PURE__ */ jsx(InputGroupInput2, {
            value: query,
            onChange: (event) => onQueryChange?.(event.target.value),
            onKeyDown,
            placeholder: "Search threads",
            "aria-label": "Search threads",
            role: "combobox",
            "aria-expanded": true,
            "aria-controls": listId,
            "aria-autocomplete": "list",
            "aria-activedescendant": ordered.some((thread) => thread.id === activeId) ? optionId(activeId) : undefined
          })
        ]
      }),
      /* @__PURE__ */ jsxs("div", {
        id: listId,
        ref: listRef,
        role: "listbox",
        "aria-label": "Threads",
        className: "flex flex-col gap-1.5",
        children: [
          pinned.length > 0 && /* @__PURE__ */ jsxs("div", {
            role: "group",
            "aria-label": "Pinned",
            className: "flex flex-col",
            children: [
              /* @__PURE__ */ jsx("span", {
                "aria-hidden": true,
                className: cn2(mono, "text-muted-foreground px-2 pb-1"),
                children: "pinned"
              }),
              pinned.map(row)
            ]
          }),
          groups.map((group) => /* @__PURE__ */ jsxs("div", {
            role: "group",
            "aria-label": group,
            className: "flex flex-col",
            children: [
              /* @__PURE__ */ jsx("span", {
                "aria-hidden": true,
                className: cn2(mono, "text-muted-foreground px-2 pb-1"),
                children: group
              }),
              matches.filter((thread) => !thread.pinned && thread.group === group).map(row)
            ]
          }, group))
        ]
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
