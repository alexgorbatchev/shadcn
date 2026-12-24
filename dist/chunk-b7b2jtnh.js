import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  TriggerChevron
} from "./chunk-nb59bv2y.js";
import {
  CollapsibleTrigger2
} from "./chunk-fw86vanx.js";

// src/components/assistant-ui/elements/ReasoningTrigger.tsx
import { BrainIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function ReasoningTrigger2({ active, duration, className, ...props }) {
  const durationText = duration ? ` (${duration}s)` : "";
  return /* @__PURE__ */ jsxs(CollapsibleTrigger2, {
    "data-testid": "ReasoningTrigger",
    "data-slot": "reasoning-trigger",
    ...props,
    className: (state) => cn2("aui-reasoning-trigger group/trigger flex max-w-[75%] cursor-pointer items-center gap-2 rounded-sm px-1 py-1.5 text-sm text-muted-foreground transition-colors [&:hover]:bg-accent outline-none hover:text-foreground focus-visible:ring-1 focus-visible:ring-ring motion-reduce:transition-none", typeof className === "function" ? className(state) : className),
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
