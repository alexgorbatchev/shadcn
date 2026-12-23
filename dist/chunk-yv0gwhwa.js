import {
  cn2
} from "./chunk-wz4271k5.js";
import {
  Button2
} from "./chunk-4je1rgy2.js";
import {
  field,
  mono
} from "./chunk-fgmcbtyt.js";

// src/components/assistant-ui/elements/ThreadList.tsx
import { PencilIcon, Trash2Icon } from "lucide-react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
function ThreadList2({
  threads,
  activeIndex,
  onActiveIndexChange,
  onRename,
  onDelete,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "ThreadList",
    "data-slot": "thread-list",
    className: cn2(cn2("flex w-full max-w-[240px] flex-col gap-0.5"), className),
    ...props,
    children: [
      /* @__PURE__ */ jsx("div", {
        className: cn2(mono, "text-muted-foreground px-3 pb-1.5"),
        children: "Today"
      }),
      threads.map((thread, i) => {
        const active = i === activeIndex;
        const hasActions = onRename !== undefined || onDelete !== undefined;
        const hasTwoActions = onRename !== undefined && onDelete !== undefined;
        const rowClassName = cn2("group relative flex w-full items-center rounded-md text-base transition-colors", active ? field : onActiveIndexChange ? "hover:bg-foreground/[0.03]" : undefined);
        const contentClassName = cn2("flex min-w-0 flex-1 items-center justify-between gap-2 rounded-md px-3 py-2 text-start", hasActions && (onActiveIndexChange ? hasTwoActions ? "group-focus-within:pe-14 group-hover:pe-14" : "group-focus-within:pe-9 group-hover:pe-9" : hasTwoActions ? "pe-14" : "pe-9"));
        const content = /* @__PURE__ */ jsxs(Fragment, {
          children: [
            /* @__PURE__ */ jsx("span", {
              className: "flex-1 truncate",
              children: thread.title
            }),
            /* @__PURE__ */ jsxs("span", {
              className: cn2(mono, "text-muted-foreground flex items-center gap-1.5 tabular-nums", hasActions && onActiveIndexChange && "group-focus-within:hidden group-hover:hidden"),
              children: [
                thread.unread && !active && /* @__PURE__ */ jsxs(Fragment, {
                  children: [
                    /* @__PURE__ */ jsx("span", {
                      "aria-hidden": true,
                      className: "size-1.5 rounded-full bg-primary bg-primary"
                    }),
                    /* @__PURE__ */ jsx("span", {
                      className: "sr-only",
                      children: "unread"
                    })
                  ]
                }),
                thread.time
              ]
            })
          ]
        });
        return /* @__PURE__ */ jsxs("div", {
          className: rowClassName,
          children: [
            onActiveIndexChange ? /* @__PURE__ */ jsx(Button2, {
              type: "button",
              "aria-current": active || undefined,
              onClick: () => onActiveIndexChange(i),
              variant: "ghost",
              align: "start",
              size: "content",
              fullWidth: true,
              children: content
            }) : /* @__PURE__ */ jsx("div", {
              "aria-current": active || undefined,
              className: contentClassName,
              children: content
            }),
            hasActions && /* @__PURE__ */ jsxs("div", {
              className: cn2("absolute end-2 flex items-center gap-0.5", onActiveIndexChange && "opacity-0 group-focus-within:opacity-100 group-hover:opacity-100"),
              children: [
                onRename && /* @__PURE__ */ jsx(Button2, {
                  type: "button",
                  "aria-label": `Rename ${thread.title}`,
                  onClick: () => onRename(i),
                  variant: "ghost",
                  size: "icon",
                  children: /* @__PURE__ */ jsx(PencilIcon, {
                    "aria-hidden": "true",
                    "data-icon": "inline-start"
                  })
                }),
                onDelete && /* @__PURE__ */ jsx(Button2, {
                  type: "button",
                  "aria-label": `Delete ${thread.title}`,
                  onClick: () => onDelete(i),
                  variant: "ghost",
                  size: "icon",
                  children: /* @__PURE__ */ jsx(Trash2Icon, {
                    "aria-hidden": "true",
                    "data-icon": "inline-start"
                  })
                })
              ]
            })
          ]
        }, thread.id);
      })
    ]
  });
}

export { ThreadList2 };
