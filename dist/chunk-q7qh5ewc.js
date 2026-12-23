import {
  cn2
} from "./chunk-wz4271k5.js";
import {
  Progress2
} from "./chunk-d8a1tb66.js";
import {
  pct,
  progressOf
} from "./chunk-v8ks0cfq.js";
import {
  mono
} from "./chunk-fgmcbtyt.js";

// src/components/assistant-ui/elements/AgentPlan.tsx
import { CheckIcon, Loader2Icon } from "lucide-react";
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
            className: cn2(mono, "text-muted-foreground tabular-nums"),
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
            className: cn2("flex gap-2.5 text-base", active && item.description ? "items-start" : "items-center"),
            children: [
              /* @__PURE__ */ jsx("span", {
                className: "flex size-4 shrink-0 items-center justify-center",
                children: done ? /* @__PURE__ */ jsx(CheckIcon, {
                  "aria-hidden": "true",
                  className: cn2("size-4")
                }) : active ? /* @__PURE__ */ jsx(Loader2Icon, {
                  "aria-hidden": "true",
                  className: cn2("size-4", "animate-spin motion-reduce:animate-none")
                }) : /* @__PURE__ */ jsx("span", {
                  "aria-hidden": true,
                  className: "bg-foreground/15 inset-ring-border size-1.5 rounded-full inset-ring forced-colors:border"
                })
              }),
              /* @__PURE__ */ jsxs("span", {
                className: "min-w-0",
                children: [
                  /* @__PURE__ */ jsx("span", {
                    className: cn2(done && "text-muted-foreground", active && "text-foreground/90", !done && !active && "text-muted-foreground"),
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
