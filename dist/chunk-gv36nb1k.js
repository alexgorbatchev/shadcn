import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  paper,
  mono
} from "./chunk-4yssm9ne.js";

// src/components/assistant-ui/elements/AgentStatus.tsx
import { CheckIcon, PauseIcon, RotateCcwIcon, XIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function AgentStatus3({
  state,
  label,
  elapsed,
  endEnhancer,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxs("output", {
    "data-testid": "AgentStatus",
    "data-slot": "agent-status",
    className: cn2(paper, "flex items-center gap-2.5 rounded-sm py-1.5 ps-2.5 pe-1.5", className),
    ...props,
    children: [
      /* @__PURE__ */ jsx("span", {
        "aria-hidden": true,
        className: "flex size-3.5 shrink-0 items-center justify-center",
        children: state === "done" ? /* @__PURE__ */ jsx(CheckIcon, {
          "aria-hidden": "true",
          className: cn2("size-3.5", "text-success")
        }) : state === "failed" ? /* @__PURE__ */ jsx(XIcon, {
          "aria-hidden": "true",
          className: cn2("size-3.5", "text-destructive")
        }) : /* @__PURE__ */ jsx("span", {
          className: cn2("size-1.5 shrink-0 rounded-full motion-reduce:animate-none", state === "working" ? "animate-pulse bg-primary" : "border border-muted-foreground")
        })
      }),
      /* @__PURE__ */ jsx("span", {
        className: "sr-only",
        children: state
      }),
      /* @__PURE__ */ jsx("span", {
        className: "fade-in blur-in-[2px] animate-in max-w-44 truncate text-sm duration-300 motion-reduce:animate-none",
        children: label
      }, label),
      elapsed !== undefined && state !== "done" && state !== "failed" && /* @__PURE__ */ jsx("span", {
        className: cn2(mono, "text-muted-foreground tabular-nums"),
        children: elapsed
      }),
      /* @__PURE__ */ jsx("span", {
        "aria-hidden": true,
        "data-slot": "agent-status-end-enhancer",
        className: "ms-auto flex size-6 shrink-0 text-muted-foreground items-center justify-center",
        children: endEnhancer !== undefined ? endEnhancer : state === "done" || state === "failed" ? /* @__PURE__ */ jsx(RotateCcwIcon, {
          "aria-hidden": "true",
          className: cn2("size-3.5")
        }) : /* @__PURE__ */ jsx(PauseIcon, {
          "aria-hidden": "true",
          className: cn2("size-3.5")
        })
      })
    ]
  });
}

export { AgentStatus3 };
