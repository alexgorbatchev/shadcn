import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  Progress2
} from "./chunk-tk50g5wd.js";
import {
  IconSlot2
} from "./chunk-kmx549f5.js";
import {
  TaskStateIcon2
} from "./chunk-jtapdk6e.js";
import {
  pct,
  progressOf
} from "./chunk-v8ks0cfq.js";

// src/components/assistant-ui/elements/AgentPlan.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function AgentPlan2({ steps, activeIndex, title = "Plan", ...props }) {
  const total = steps.length;
  const completed = progressOf(activeIndex, total);
  const allDone = completed >= total;
  const progress = pct(completed, total);
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "AgentPlan",
    "data-slot": "agent-plan",
    className: cn2("flex w-full max-w-sm flex-col gap-3"),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "flex items-center justify-between",
        children: [
          /* @__PURE__ */ jsx("span", {
            className: "text-base font-medium",
            children: title
          }),
          /* @__PURE__ */ jsxs("span", {
            className: "text-sm text-muted-foreground tabular-nums",
            children: [
              completed,
              " of ",
              total
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsx(Progress2, {
        "aria-label": `${title} progress`,
        value: progress,
        "aria-valuetext": `${completed} of ${total} steps`
      }),
      /* @__PURE__ */ jsx("ul", {
        className: "flex flex-col gap-2.5",
        children: steps.map((step, i) => {
          const item = typeof step === "string" ? { label: step } : step;
          const done = allDone || i < completed;
          const active = !allDone && i === completed;
          const status = done ? "done" : active ? "in progress" : "not started";
          return /* @__PURE__ */ jsxs("li", {
            className: "flex items-start gap-2.5 text-base",
            children: [
              /* @__PURE__ */ jsx(IconSlot2, {
                children: /* @__PURE__ */ jsx(TaskStateIcon2, {
                  state: done ? "done" : active ? "working" : "waiting"
                })
              }),
              /* @__PURE__ */ jsxs("span", {
                className: "min-w-0 wrap-anywhere",
                children: [
                  /* @__PURE__ */ jsx("span", {
                    className: done ? "text-foreground/85" : "text-foreground",
                    children: item.label
                  }),
                  /* @__PURE__ */ jsx("span", {
                    className: "sr-only",
                    children: ` ${status}`
                  }),
                  active && item.description ? /* @__PURE__ */ jsx("span", {
                    className: "text-muted-foreground mt-0.5 block text-sm",
                    children: item.description
                  }) : null
                ]
              })
            ]
          }, typeof step === "string" ? i : step.id ?? i);
        })
      })
    ]
  });
}

export { AgentPlan2 };
