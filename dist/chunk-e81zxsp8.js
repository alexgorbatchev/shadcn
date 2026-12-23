import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  Button2
} from "./chunk-9dt4nref.js";
import {
  InputGroup2,
  InputGroupAddon2,
  InputGroupInput2
} from "./chunk-xp4yhzem.js";
import {
  RowIcon
} from "./chunk-e1zc67xj.js";
import {
  paper,
  mono
} from "./chunk-4yssm9ne.js";

// src/components/assistant-ui/elements/ThreadSearch.tsx
import { useId, useRef } from "react";
import { PinIcon, SearchIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
var LISTBOX_ROLES = { popup: "listbox", group: "group", item: "option" };
var GRID_ROLES = { popup: "grid", group: "rowgroup", item: "gridcell" };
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
    const active = thread.id === activeId;
    const content = /* @__PURE__ */ jsxs("span", {
      className: "flex w-full min-w-0 items-start gap-2",
      children: [
        /* @__PURE__ */ jsxs("span", {
          className: "flex min-w-0 flex-1 flex-col gap-0.5",
          children: [
            /* @__PURE__ */ jsx("span", {
              className: "truncate text-base text-foreground",
              children: thread.title
            }),
            /* @__PURE__ */ jsx("span", {
              className: "truncate text-sm font-normal text-muted-foreground",
              children: thread.preview
            })
          ]
        }),
        thread.pinned && !onPinnedChange && /* @__PURE__ */ jsx(RowIcon, {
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
      className: cn2("min-w-0 shrink", active && "bg-secondary"),
      children: content
    }, thread.id) : /* @__PURE__ */ jsx("div", {
      id: optionId(thread.id),
      role: roles.item,
      "aria-selected": active,
      className: cn2("min-w-0 flex-1 rounded-sm border border-transparent px-control-x py-2", active && "bg-secondary"),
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
          className: "flex shrink-0 border border-transparent py-2",
          children: /* @__PURE__ */ jsx(RowIcon, {
            text: "base",
            className: "w-auto",
            children: /* @__PURE__ */ jsx(Button2, {
              type: "button",
              variant: "ghost",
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
      /* @__PURE__ */ jsxs("div", {
        id: listId,
        ref: listRef,
        role: roles.popup,
        "aria-label": "Threads",
        className: "flex flex-col gap-1.5",
        children: [
          pinned.length > 0 && /* @__PURE__ */ jsxs("div", {
            role: roles.group,
            "aria-label": "Pinned",
            className: "flex flex-col gap-1",
            children: [
              /* @__PURE__ */ jsx("span", {
                "aria-hidden": true,
                className: cn2(mono, "px-control-x pt-1 text-muted-foreground"),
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
                className: cn2(mono, "px-control-x pt-1 text-muted-foreground"),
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
