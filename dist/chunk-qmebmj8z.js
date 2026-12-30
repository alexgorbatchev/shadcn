import {
  cn2
} from "./chunk-0crpymmr.js";
import {
  TriggerChevron
} from "./chunk-rrahh95x.js";
import {
  IconSlot2
} from "./chunk-hf8tp1xr.js";
import {
  CollapsibleTrigger2
} from "./chunk-0ak37v66.js";
import {
  disclosureTrigger
} from "./chunk-0xcz6fc4.js";

// src/components/assistant-ui/elements/ReasoningTrigger.tsx
import { BrainIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function ReasoningTrigger2({ active, duration, className, ...props }) {
  const durationText = duration ? ` (${duration}s)` : "";
  return /* @__PURE__ */ jsxs(CollapsibleTrigger2, {
    "data-testid": "ReasoningTrigger",
    "data-slot": "reasoning-trigger",
    ...props,
    className: (state) => cn2(disclosureTrigger, "aui-reasoning-trigger max-w-full items-start data-panel-open:bg-muted", typeof className === "function" ? className(state) : className),
    children: [
      /* @__PURE__ */ jsx(IconSlot2, {
        children: /* @__PURE__ */ jsx(BrainIcon, {
          "aria-hidden": "true",
          className: "size-4"
        })
      }),
      /* @__PURE__ */ jsxs("span", {
        "data-slot": "reasoning-trigger-label",
        className: "aui-reasoning-trigger-label-wrapper min-w-0 wrap-anywhere tabular-nums",
        children: [
          /* @__PURE__ */ jsx("span", {
            className: cn2("font-medium text-foreground", active && "shimmer motion-reduce:animate-none"),
            children: "Reasoning"
          }),
          durationText
        ]
      }),
      /* @__PURE__ */ jsx(IconSlot2, {
        children: /* @__PURE__ */ jsx(TriggerChevron, {
          closed: "down"
        })
      })
    ]
  });
}

export { ReasoningTrigger2 };
