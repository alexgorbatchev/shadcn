import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  IconSlot2
} from "./chunk-kmx549f5.js";
import {
  Progress2
} from "./chunk-tk50g5wd.js";
import {
  TaskStateIcon2
} from "./chunk-jtapdk6e.js";
import {
  pct
} from "./chunk-v8ks0cfq.js";
import {
  card
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/SubagentList.tsx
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
          className: cn2(card, "gap-2"),
          children: [
            /* @__PURE__ */ jsxs("div", {
              className: "flex items-baseline gap-2",
              children: [
                /* @__PURE__ */ jsx(IconSlot2, {
                  text: "base",
                  children: /* @__PURE__ */ jsx(TaskStateIcon2, {
                    state: done ? "done" : "working"
                  })
                }),
                /* @__PURE__ */ jsx("span", {
                  className: "flex-1 truncate text-base",
                  children: agent.name
                }),
                /* @__PURE__ */ jsx("span", {
                  className: "text-sm text-muted-foreground",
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
        className: cn2(card, "fade-in slide-in-from-bottom-2 animate-in gap-2 duration-300"),
        children: [
          /* @__PURE__ */ jsxs("div", {
            className: "flex items-baseline gap-2",
            children: [
              /* @__PURE__ */ jsx(IconSlot2, {
                text: "base",
                children: /* @__PURE__ */ jsx(TaskStateIcon2, {
                  state: "working"
                })
              }),
              /* @__PURE__ */ jsx("span", {
                className: "flex-1 truncate text-base",
                children: summaryAgent.name
              }),
              /* @__PURE__ */ jsx("span", {
                className: "text-sm text-muted-foreground",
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
