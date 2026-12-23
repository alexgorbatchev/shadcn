import {
  cn2
} from "./chunk-en44w1pn.js";
import {
  TaskStateIcon2
} from "./chunk-nbpvngb8.js";
import {
  Button2
} from "./chunk-3bh94gze.js";
import {
  paper,
  mono
} from "./chunk-fgmcbtyt.js";

// src/components/assistant-ui/elements/TaskCard.tsx
import { Children, useState } from "react";
import { ChevronRightIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
var isRenderable = (node) => node !== undefined && node !== null && node !== false && node !== true;
function TaskCard3({
  label,
  meta,
  state,
  elapsed,
  actions,
  result,
  open,
  onOpenChange,
  children,
  className,
  ...props
}) {
  const hasTranscript = Children.toArray(children).length > 0;
  const inert = open !== undefined && onOpenChange === undefined;
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const isOpen = open ?? uncontrolledOpen;
  const toggle = () => {
    const next = !isOpen;
    if (open === undefined)
      setUncontrolledOpen(next);
    onOpenChange?.(next);
  };
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "TaskCard",
    "data-slot": "task-card",
    "data-scroll": "none",
    "data-state": state,
    className: cn2(paper, "flex w-full max-w-sm flex-col overflow-hidden rounded-md", className),
    ...props,
    children: [
      /* @__PURE__ */ jsxs(Button2, {
        type: "button",
        "aria-expanded": hasTranscript ? isOpen : undefined,
        disabled: !hasTranscript || inert,
        onClick: toggle,
        variant: "ghost",
        children: [
          /* @__PURE__ */ jsx(TaskStateIcon2, {
            state
          }),
          /* @__PURE__ */ jsx("span", {
            className: "sr-only",
            children: state
          }),
          /* @__PURE__ */ jsx("span", {
            className: "min-w-0 flex-1 truncate text-base",
            children: label
          }),
          meta !== undefined && /* @__PURE__ */ jsx("span", {
            className: cn2(mono, "text-muted-foreground max-w-24 shrink-0 truncate"),
            children: meta
          }),
          elapsed !== undefined && /* @__PURE__ */ jsx("span", {
            className: cn2(mono, "text-muted-foreground shrink-0 tabular-nums"),
            children: elapsed
          }),
          hasTranscript && /* @__PURE__ */ jsx(ChevronRightIcon, {
            "aria-hidden": "true",
            "data-icon": "inline-start"
          })
        ]
      }),
      isRenderable(actions) && /* @__PURE__ */ jsx("div", {
        "data-slot": "task-card-actions",
        className: "border-border/60 border-t px-3.5 py-2.5",
        children: actions
      }),
      hasTranscript && isOpen && /* @__PURE__ */ jsx("div", {
        "data-slot": "task-card-transcript",
        className: "border-border/60 flex flex-col gap-2 border-t px-3.5 py-2.5",
        children
      }),
      isRenderable(result) && /* @__PURE__ */ jsx("div", {
        "data-slot": "task-card-result",
        className: "border-border/60 text-muted-foreground border-t px-3.5 py-2 text-sm leading-relaxed",
        children: result
      })
    ]
  });
}

export { TaskCard3 };
