import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  TriggerChevron
} from "./chunk-n46fkh03.js";
import {
  CollapsibleTrigger2
} from "./chunk-gh4dmhy1.js";
import {
  disclosureTrigger
} from "./chunk-081pz30a.js";

// src/components/assistant-ui/elements/ReasoningTrigger.tsx
import { BrainIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function ReasoningTrigger2({ active, duration, className, ...props }) {
  const durationText = duration ? ` (${duration}s)` : "";
  return /* @__PURE__ */ jsxs(CollapsibleTrigger2, {
    "data-testid": "ReasoningTrigger",
    "data-slot": "reasoning-trigger",
    ...props,
    className: (state) => cn2(disclosureTrigger, "aui-reasoning-trigger max-w-[75%]", typeof className === "function" ? className(state) : className),
    children: [
      /* @__PURE__ */ jsx(BrainIcon, {
        "aria-hidden": "true",
        className: cn2("size-4")
      }),
      /* @__PURE__ */ jsxs("span", {
        "data-slot": "reasoning-trigger-label",
        className: cn2("aui-reasoning-trigger-label-wrapper inline-block leading-none tabular-nums", active && "shimmer motion-reduce:animate-none"),
        children: [
          "Reasoning",
          durationText
        ]
      }),
      /* @__PURE__ */ jsx(TriggerChevron, {
        closed: "down"
      })
    ]
  });
}

export { ReasoningTrigger2 };
