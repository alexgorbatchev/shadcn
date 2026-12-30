import {
  cn2
} from "./chunk-0crpymmr.js";
import {
  CollapsibleContent2
} from "./chunk-0ak37v66.js";
import {
  collapsePanel
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/ReasoningContent.tsx
import { jsx } from "react/jsx-runtime";
function ReasoningContent2({
  children,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(CollapsibleContent2, {
    "data-testid": "ReasoningContent",
    "data-slot": "reasoning-content",
    ...props,
    className: (state) => cn2(collapsePanel, "aui-reasoning-content text-muted-foreground text-sm outline-none before:block before:mt-1 before:border-t before:border-border data-closed:pointer-events-none", typeof className === "function" ? className(state) : className),
    children
  });
}

export { ReasoningContent2 };
