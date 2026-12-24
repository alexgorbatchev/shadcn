import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  Button2
} from "./chunk-j96rq7kq.js";
import {
  StatusDot2
} from "./chunk-e55es2dm.js";
import {
  field,
  mono
} from "./chunk-4yssm9ne.js";

// src/components/assistant-ui/elements/ThreadList.tsx
import { PencilIcon, Trash2Icon } from "lucide-react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
var ACTION_SPACE = {
  1: "group-focus-within:pe-[calc(var(--ag-control-h)+4px)] group-hover:pe-[calc(var(--ag-control-h)+4px)] [@media(hover:none)]:pe-[calc(var(--ag-control-h)+4px)]",
  2: "group-focus-within:pe-[calc(var(--ag-control-h)*2+var(--ag-control-gap)+2px)] group-hover:pe-[calc(var(--ag-control-h)*2+var(--ag-control-gap)+2px)] [@media(hover:none)]:pe-[calc(var(--ag-control-h)*2+var(--ag-control-gap)+2px)]"
};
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
        className: cn2(mono, "text-muted-foreground px-control-x pb-1.5"),
        children: "Today"
      }),
      threads.map((thread, i) => {
        const active = i === activeIndex;
        const actionCount = Number(onRename !== undefined) + Number(onDelete !== undefined);
        const time = /* @__PURE__ */ jsxs("span", {
          className: cn2(mono, "flex shrink-0 items-center gap-1.5 font-normal text-muted-foreground tabular-nums", actionCount > 0 && onActiveIndexChange && "group-focus-within:hidden group-hover:hidden"),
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
            /* @__PURE__ */ jsx("span", {
              className: cn2(actionCount > 0 && onActiveIndexChange && "[@media(hover:none)]:hidden"),
              children: thread.time
            })
          ]
        });
        const actions = actionCount > 0 && /* @__PURE__ */ jsxs("div", {
          className: cn2("flex shrink-0 items-center gap-control-gap", onActiveIndexChange && "absolute end-1 opacity-0 group-focus-within:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100"),
          children: [
            onRename && /* @__PURE__ */ jsx(Button2, {
              type: "button",
              "aria-label": `Rename ${thread.title}`,
              onClick: () => onRename(i),
              variant: "ghost",
              size: "icon-sm",
              children: /* @__PURE__ */ jsx(PencilIcon, {
                "aria-hidden": "true"
              })
            }),
            onDelete && /* @__PURE__ */ jsx(Button2, {
              type: "button",
              "aria-label": `Delete ${thread.title}`,
              onClick: () => onDelete(i),
              variant: "ghost",
              size: "icon-sm",
              children: /* @__PURE__ */ jsx(Trash2Icon, {
                "aria-hidden": "true"
              })
            })
          ]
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
              children: /* @__PURE__ */ jsxs("span", {
                className: cn2("flex w-full min-w-0 items-center gap-2", ACTION_SPACE[actionCount]),
                children: [
                  /* @__PURE__ */ jsx("span", {
                    className: "min-w-0 flex-1 truncate text-base",
                    children: thread.title
                  }),
                  time
                ]
              })
            }),
            actions
          ]
        }, thread.id) : /* @__PURE__ */ jsxs("div", {
          "aria-current": active || undefined,
          className: cn2("flex min-h-control items-center gap-2 rounded-sm border px-control-x text-base", actionCount > 0 ? "py-1 pe-1" : "py-2", active ? field : "border-transparent"),
          children: [
            /* @__PURE__ */ jsx("span", {
              className: "min-w-0 flex-1 truncate",
              children: thread.title
            }),
            time,
            actions
          ]
        }, thread.id);
      })
    ]
  });
}

export { ThreadList2 };
