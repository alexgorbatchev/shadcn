import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  IconText2
} from "./chunk-823emc7r.js";
import {
  TaskStateIcon2
} from "./chunk-jtapdk6e.js";
import {
  paper,
  mono
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/AgentStatus.tsx
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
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
    className: cn2(paper, "flex min-h-control min-w-0 items-center gap-2 rounded-sm px-2.5 py-1.5", className),
    ...props,
    children: [
      /* @__PURE__ */ jsx(IconText2, {
        line: "text",
        gap: "md",
        truncate: true,
        startEnhancer: /* @__PURE__ */ jsxs(Fragment, {
          children: [
            /* @__PURE__ */ jsx(TaskStateIcon2, {
              state
            }),
            /* @__PURE__ */ jsx("span", {
              className: "sr-only",
              children: state
            })
          ]
        }),
        className: "flex-1 text-sm",
        children: /* @__PURE__ */ jsx("span", {
          className: "fade-in blur-in-[2px] animate-in duration-300 motion-reduce:animate-none",
          children: label
        }, label)
      }),
      elapsed !== undefined && state !== "done" && state !== "failed" && /* @__PURE__ */ jsx("span", {
        className: cn2(mono, "text-muted-foreground shrink-0 tabular-nums"),
        children: elapsed
      }),
      endEnhancer !== undefined && /* @__PURE__ */ jsx("span", {
        "aria-hidden": true,
        "data-slot": "agent-status-end-enhancer",
        className: "flex shrink-0 items-center justify-center text-muted-foreground",
        children: endEnhancer
      })
    ]
  });
}

export { AgentStatus3 };
