import {
  cn2
} from "./chunk-wz4271k5.js";
import {
  Progress2
} from "./chunk-d8a1tb66.js";
import {
  pct
} from "./chunk-v8ks0cfq.js";
import {
  paper,
  mono
} from "./chunk-fgmcbtyt.js";

// src/components/assistant-ui/elements/SubagentList.tsx
import { CheckIcon, Loader2Icon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function SubagentList2({
  agents,
  completedCount,
  progress,
  showSummary,
  summaryAgent,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "SubagentList",
    "data-slot": "subagent-list",
    className: cn2(cn2("flex w-full max-w-xs flex-col gap-2"), className),
    ...props,
    children: [
      agents.map((agent, index) => {
        const done = index < completedCount;
        const width = progress[index] ?? 0;
        const percentage = pct(width, 100);
        return /* @__PURE__ */ jsxs("div", {
          className: cn2(paper, "flex flex-col gap-2 rounded-md px-3.5 py-2.5"),
          children: [
            /* @__PURE__ */ jsxs("div", {
              className: "flex items-center gap-2",
              children: [
                done ? /* @__PURE__ */ jsx(CheckIcon, {
                  "aria-hidden": "true",
                  className: cn2("size-4")
                }) : /* @__PURE__ */ jsx(Loader2Icon, {
                  "aria-hidden": "true",
                  className: cn2("size-4", "animate-spin motion-reduce:animate-none")
                }),
                /* @__PURE__ */ jsx("span", {
                  className: "flex-1 truncate text-base",
                  children: agent.name
                }),
                /* @__PURE__ */ jsx("span", {
                  className: cn2(mono, "text-muted-foreground"),
                  children: agent.model
                })
              ]
            }),
            /* @__PURE__ */ jsx(Progress2, {
              "aria-label": `${agent.name} progress`,
              value: percentage,
              tone: done ? "success" : "muted"
            })
          ]
        }, agent.name);
      }),
      showSummary && /* @__PURE__ */ jsxs("div", {
        className: cn2(paper, "fade-in slide-in-from-bottom-2 animate-in flex flex-col gap-2 rounded-md px-3.5 py-2.5 duration-300"),
        children: [
          /* @__PURE__ */ jsxs("div", {
            className: "flex items-center gap-2",
            children: [
              /* @__PURE__ */ jsx(Loader2Icon, {
                "aria-hidden": "true",
                className: cn2("size-4", "animate-spin motion-reduce:animate-none")
              }),
              /* @__PURE__ */ jsx("span", {
                className: "flex-1 truncate text-base",
                children: summaryAgent.name
              }),
              /* @__PURE__ */ jsx("span", {
                className: cn2(mono, "text-muted-foreground"),
                children: summaryAgent.model
              })
            ]
          }),
          /* @__PURE__ */ jsx(Progress2, {
            "aria-label": `${summaryAgent.name} progress`,
            value: null
          })
        ]
      })
    ]
  });
}

export { SubagentList2 };
