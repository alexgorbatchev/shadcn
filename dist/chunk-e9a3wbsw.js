import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  IconSlot2
} from "./chunk-kmx549f5.js";
import {
  TaskName
} from "./chunk-ejnnvrsb.js";
import {
  TaskStateIcon2
} from "./chunk-jtapdk6e.js";
import {
  PanelHeader2
} from "./chunk-xceevn92.js";
import {
  TriggerChevron
} from "./chunk-n46fkh03.js";
import {
  paper,
  cardBand,
  cardDivider,
  mono
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/TaskCard.tsx
import { Children, useState } from "react";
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
  const canToggle = hasTranscript && (open === undefined || onOpenChange !== undefined);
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
      /* @__PURE__ */ jsx(PanelHeader2, {
        component: "TaskCard",
        isOpen,
        onToggle: canToggle ? toggle : undefined,
        children: /* @__PURE__ */ jsxs("span", {
          className: "flex min-w-0 flex-1 items-baseline gap-1.5",
          children: [
            /* @__PURE__ */ jsx(IconSlot2, {
              children: /* @__PURE__ */ jsx(TaskStateIcon2, {
                state
              })
            }),
            /* @__PURE__ */ jsx("span", {
              className: "sr-only",
              children: state
            }),
            /* @__PURE__ */ jsx(TaskName, {
              label,
              meta
            }),
            elapsed !== undefined && /* @__PURE__ */ jsx("span", {
              className: cn2(mono, "text-muted-foreground shrink-0 tabular-nums"),
              children: elapsed
            }),
            canToggle && /* @__PURE__ */ jsxs("span", {
              className: "inline-flex shrink-0 items-baseline gap-1 text-xs",
              children: [
                /* @__PURE__ */ jsx(IconSlot2, {
                  text: isRenderable(result) ? "inherit" : "base",
                  children: /* @__PURE__ */ jsx(TriggerChevron, {})
                }),
                isRenderable(result) && "Log"
              ]
            })
          ]
        })
      }),
      isRenderable(actions) && /* @__PURE__ */ jsx("div", {
        "data-slot": "task-card-actions",
        className: cn2(cardDivider, "p-panel-sm"),
        children: actions
      }),
      hasTranscript && isOpen && /* @__PURE__ */ jsx("div", {
        "data-slot": "task-card-transcript",
        className: cn2(cardBand, cardDivider, "flex flex-col gap-2"),
        children
      }),
      isRenderable(result) && /* @__PURE__ */ jsx("div", {
        "data-slot": "task-card-result",
        className: cn2(cardBand, cardDivider, "text-sm leading-relaxed text-muted-foreground"),
        children: result
      })
    ]
  });
}

export { TaskCard3 };
