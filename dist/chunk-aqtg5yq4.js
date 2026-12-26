import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  ShowMoreButton
} from "./chunk-gr7mww0g.js";
import {
  IconSlot2
} from "./chunk-fsemjvmp.js";
import {
  TaskStateIcon2
} from "./chunk-jtapdk6e.js";
import {
  clamp
} from "./chunk-v8ks0cfq.js";

// src/components/assistant-ui/elements/TodoList.tsx
import { useId, useState } from "react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
var ICON_STATES = {
  pending: "waiting",
  active: "working",
  done: "done",
  failed: "failed",
  cancelled: "cancelled"
};
function TodoList2({
  items,
  revision,
  title = "Todos",
  description,
  maxVisible,
  className,
  ...props
}) {
  const done = items.filter((item) => item.status === "done").length;
  const total = items.filter((item) => item.status !== "cancelled").length;
  const visibleCount = Math.floor(clamp(maxVisible ?? items.length, 0, items.length));
  const [expanded, setExpanded] = useState(false);
  const listId = useId();
  const hiddenItems = items.filter((item, index) => index >= visibleCount && item.status !== "active" && item.status !== "failed");
  const canFold = maxVisible !== undefined && hiddenItems.length > 0;
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "TodoList",
    "data-slot": "todo-list",
    className: cn2(cn2("flex w-full max-w-sm flex-col gap-3"), className),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "flex items-baseline justify-between gap-3",
        children: [
          /* @__PURE__ */ jsxs("div", {
            className: "min-w-0",
            children: [
              /* @__PURE__ */ jsx("span", {
                className: "text-base font-medium",
                children: title
              }),
              description ? /* @__PURE__ */ jsx("p", {
                className: "text-muted-foreground text-sm leading-snug break-words",
                children: description
              }) : null
            ]
          }),
          /* @__PURE__ */ jsx("span", {
            className: "shrink-0 text-sm whitespace-nowrap text-muted-foreground tabular-nums",
            children: revision === undefined ? `${done}/${total}` : `${done}/${total} · rev ${revision}`
          })
        ]
      }),
      /* @__PURE__ */ jsx("ul", {
        id: listId,
        className: "flex flex-col gap-1",
        children: items.map((item, index) => {
          const collapsed = canFold && index >= visibleCount && item.status !== "active" && item.status !== "failed";
          const rowClassName = "fade-in slide-in-from-bottom-1 animate-in fill-mode-both flex items-start gap-2.5 py-0.5 text-base duration-300 motion-reduce:animate-none";
          const row = /* @__PURE__ */ jsxs(Fragment, {
            children: [
              /* @__PURE__ */ jsx(IconSlot2, {
                children: /* @__PURE__ */ jsx(TaskStateIcon2, {
                  state: ICON_STATES[item.status]
                })
              }),
              /* @__PURE__ */ jsx("span", {
                className: "sr-only",
                children: item.status
              }),
              /* @__PURE__ */ jsxs("div", {
                className: "min-w-0 flex-1 break-words",
                children: [
                  /* @__PURE__ */ jsx("span", {
                    className: cn2("text-foreground", (item.status === "done" || item.status === "cancelled") && "text-foreground/85 line-through decoration-[1.5px]"),
                    children: item.text
                  }),
                  item.status === "failed" ? item.reason ? /* @__PURE__ */ jsx("p", {
                    className: "text-muted-foreground text-sm leading-snug break-words",
                    children: item.reason
                  }) : null : item.status !== "cancelled" && item.description ? /* @__PURE__ */ jsx("p", {
                    className: "text-muted-foreground text-sm leading-snug break-words",
                    children: item.description
                  }) : null
                ]
              })
            ]
          });
          if (collapsed && !expanded)
            return null;
          return /* @__PURE__ */ jsx("li", {
            "data-status": item.status,
            className: rowClassName,
            children: row
          }, item.id);
        })
      }),
      canFold ? /* @__PURE__ */ jsx(ShowMoreButton, {
        isExpanded: expanded,
        onExpandedChange: setExpanded,
        controls: listId,
        moreLabel: `Show ${hiddenItems.length} more`
      }) : null
    ]
  });
}

export { TodoList2 };
