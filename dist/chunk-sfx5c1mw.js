import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  Button2
} from "./chunk-fm5bxy14.js";
import {
  MenuItem2
} from "./chunk-4eaqtbtd.js";
import {
  ActionsMenu2
} from "./chunk-p7vs9r6p.js";
import {
  StatusDot2
} from "./chunk-1z72hr07.js";
import {
  field
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/ThreadList.tsx
import { PencilIcon, Trash2Icon } from "lucide-react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
function ThreadActions({ title, onRename, onDelete }) {
  const hasBoth = onRename !== undefined && onDelete !== undefined;
  return /* @__PURE__ */ jsxs(Fragment, {
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: cn2("items-center gap-control-gap", hasBoth ? "hidden @sm/thread-list:flex" : "flex"),
        children: [
          onRename && /* @__PURE__ */ jsx(Button2, {
            type: "button",
            "aria-label": `Rename ${title}`,
            onClick: onRename,
            variant: "ghost",
            size: "icon-sm",
            children: /* @__PURE__ */ jsx(PencilIcon, {
              "aria-hidden": "true"
            })
          }),
          onDelete && /* @__PURE__ */ jsx(Button2, {
            type: "button",
            "aria-label": `Delete ${title}`,
            onClick: onDelete,
            variant: "ghost",
            size: "icon-sm",
            children: /* @__PURE__ */ jsx(Trash2Icon, {
              "aria-hidden": "true"
            })
          })
        ]
      }),
      hasBoth && /* @__PURE__ */ jsx("div", {
        className: "flex @sm/thread-list:hidden",
        children: /* @__PURE__ */ jsx(ActionsMenu2, {
          label: `Actions for ${title}`,
          size: "icon-sm",
          items: /* @__PURE__ */ jsxs(Fragment, {
            children: [
              /* @__PURE__ */ jsxs(MenuItem2, {
                onClick: onRename,
                children: [
                  /* @__PURE__ */ jsx(PencilIcon, {
                    "aria-hidden": "true"
                  }),
                  "Rename"
                ]
              }),
              /* @__PURE__ */ jsxs(MenuItem2, {
                variant: "destructive",
                onClick: onDelete,
                children: [
                  /* @__PURE__ */ jsx(Trash2Icon, {
                    "aria-hidden": "true"
                  }),
                  "Delete"
                ]
              })
            ]
          })
        })
      })
    ]
  });
}
var ONE_ACTION_SPACE = "group-focus-within:pe-[calc(var(--ag-control-h)+4px)] group-hover:pe-[calc(var(--ag-control-h)+4px)] group-has-aria-expanded:pe-[calc(var(--ag-control-h)+4px)] [@media(hover:none)]:pe-[calc(var(--ag-control-h)+4px)]";
var TWO_ACTIONS_SPACE = "@sm/thread-list:group-focus-within:pe-[calc(var(--ag-control-h)*2+var(--ag-control-gap)+2px)] @sm/thread-list:group-hover:pe-[calc(var(--ag-control-h)*2+var(--ag-control-gap)+2px)] @sm/thread-list:[@media(hover:none)]:pe-[calc(var(--ag-control-h)*2+var(--ag-control-gap)+2px)]";
function ThreadList2({
  threads,
  activeIndex,
  onActiveIndexChange,
  onRename,
  onDelete,
  className,
  ...props
}) {
  const hasActions = onRename !== undefined || onDelete !== undefined;
  const hasBothActions = onRename !== undefined && onDelete !== undefined;
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "ThreadList",
    "data-slot": "thread-list",
    className: cn2("@container/thread-list flex w-full max-w-sm flex-col gap-0.5", className),
    ...props,
    children: [
      /* @__PURE__ */ jsx("div", {
        className: "px-control-x pb-1.5 text-sm text-muted-foreground",
        children: "Today"
      }),
      threads.map((thread, i) => {
        const active = i === activeIndex;
        const text = /* @__PURE__ */ jsxs("span", {
          className: cn2("flex w-full min-w-0 flex-1 flex-col gap-0.5 @sm/thread-list:flex-row @sm/thread-list:items-baseline @sm/thread-list:gap-2", hasActions && onActiveIndexChange && ONE_ACTION_SPACE, hasBothActions && onActiveIndexChange && TWO_ACTIONS_SPACE),
          children: [
            /* @__PURE__ */ jsx("span", {
              className: "min-w-0 flex-1 truncate text-base",
              children: thread.title
            }),
            /* @__PURE__ */ jsxs("span", {
              className: "flex shrink-0 items-center gap-1.5 text-sm font-normal text-muted-foreground tabular-nums",
              children: [
                thread.unread && !active && /* @__PURE__ */ jsxs(Fragment, {
                  children: [
                    /* @__PURE__ */ jsx(StatusDot2, {}),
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
        const actions = hasActions && /* @__PURE__ */ jsx(ThreadActions, {
          title: thread.title,
          onRename: onRename && (() => onRename(i)),
          onDelete: onDelete && (() => onDelete(i))
        });
        return onActiveIndexChange ? /* @__PURE__ */ jsxs("div", {
          className: "group relative flex items-center",
          children: [
            /* @__PURE__ */ jsx(Button2, {
              type: "button",
              "aria-current": active || undefined,
              onClick: () => onActiveIndexChange(i),
              variant: "ghost",
              align: "start",
              size: "content",
              fullWidth: true,
              className: active ? "bg-secondary" : undefined,
              children: text
            }),
            actions && /* @__PURE__ */ jsx("div", {
              className: "absolute end-1 opacity-0 group-focus-within:opacity-100 group-hover:opacity-100 has-aria-expanded:opacity-100 [@media(hover:none)]:opacity-100",
              children: actions
            })
          ]
        }, thread.id) : /* @__PURE__ */ jsxs("div", {
          "aria-current": active || undefined,
          className: cn2("flex min-h-control items-center gap-2 rounded-sm border px-control-x", hasActions ? "py-1 pe-1" : "py-2", active ? field : "border-transparent"),
          children: [
            text,
            actions
          ]
        }, thread.id);
      })
    ]
  });
}

export { ThreadList2 };
