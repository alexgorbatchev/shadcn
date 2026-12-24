import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  CollapsibleContent2
} from "./chunk-wqn3yppj.js";
import {
  reasoningPreviewContext
} from "./chunk-f8zc8ceg.js";
import {
  ReasoningFade2
} from "./chunk-jcpqc1vt.js";
import {
  collapsePanel
} from "./chunk-4yssm9ne.js";

// src/components/assistant-ui/elements/ReasoningContent.tsx
import { useContext } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
function ReasoningContent2({
  children,
  className,
  ...props
}) {
  const isPreview = useContext(reasoningPreviewContext);
  return /* @__PURE__ */ jsxs(CollapsibleContent2, {
    "data-testid": "ReasoningContent",
    "data-slot": "reasoning-content",
    ...props,
    className: (state) => cn2(collapsePanel, "aui-reasoning-content text-muted-foreground relative text-sm outline-none data-closed:pointer-events-none", typeof className === "function" ? className(state) : className),
    children: [
      /* @__PURE__ */ jsx(ReasoningFade2, {
        side: "top"
      }),
      children,
      isPreview ? /* @__PURE__ */ jsx(ReasoningFade2, {}) : null
    ]
  });
}

export { ReasoningContent2 };
