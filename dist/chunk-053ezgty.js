import {
  AnalyticsButton
} from "./chunk-tcefvfr8.js";
import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  RowIcon
} from "./chunk-e1zc67xj.js";
import {
  TriggerChevron
} from "./chunk-nb59bv2y.js";
import {
  ShimmerLabel2
} from "./chunk-xkx7f1vk.js";
import {
  SwapLabel2
} from "./chunk-ez3jjqvm.js";
import {
  Collapsible2,
  CollapsibleTrigger2,
  CollapsibleContent2
} from "./chunk-fw86vanx.js";
import {
  take
} from "./chunk-v8ks0cfq.js";
import {
  collapsePanel,
  mono
} from "./chunk-4yssm9ne.js";

// src/components/assistant-ui/elements/ReasoningPanel.tsx
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
function ReasoningPanel2({
  steps,
  visibleSteps,
  streaming,
  open,
  onOpenChange,
  restingLabel,
  elapsed
}) {
  const shown = take(steps, visibleSteps);
  return /* @__PURE__ */ jsxs(Collapsible2, {
    "data-testid": "ReasoningPanel",
    "data-slot": "reasoning-panel",
    "data-scroll": "none",
    open,
    onOpenChange: (next) => onOpenChange(next),
    render: /* @__PURE__ */ jsx("div", {
      className: cn2("w-full max-w-sm")
    }),
    children: [
      /* @__PURE__ */ jsxs(CollapsibleTrigger2, {
        render: /* @__PURE__ */ jsx(AnalyticsButton, {
          component: "ReasoningPanel",
          type: "button",
          className: "group/trigger text-muted-foreground hover:text-foreground flex items-center gap-1.5 rounded-sm py-1 text-[13.5px] transition-colors outline-none focus-visible:ring-1 focus-visible:ring-ring"
        }),
        children: [
          /* @__PURE__ */ jsxs(SwapLabel2, {
            active: streaming ? 0 : 1,
            children: [
              /* @__PURE__ */ jsxs(Fragment, {
                children: [
                  /* @__PURE__ */ jsx(ShimmerLabel2, {
                    active: streaming,
                    children: "Thinking"
                  }),
                  elapsed !== undefined && /* @__PURE__ */ jsx("span", {
                    className: cn2(mono, "text-muted-foreground tabular-nums"),
                    children: elapsed
                  })
                ]
              }),
              /* @__PURE__ */ jsx(Fragment, {
                children: restingLabel
              })
            ]
          }),
          /* @__PURE__ */ jsx(TriggerChevron, {
            closed: "down"
          })
        ]
      }),
      /* @__PURE__ */ jsx(CollapsibleContent2, {
        render: /* @__PURE__ */ jsx("div", {
          className: cn2(collapsePanel, "outline-none")
        }),
        children: /* @__PURE__ */ jsx("ol", {
          className: "flex flex-col gap-4 pt-3 pb-1",
          children: shown.map((step, i) => {
            const active = streaming && i === shown.length - 1;
            return /* @__PURE__ */ jsxs("li", {
              className: "fade-in slide-in-from-bottom-1 animate-in fill-mode-both flex gap-3 duration-300",
              children: [
                /* @__PURE__ */ jsx(RowIcon, {
                  text: "base",
                  className: "w-1.5",
                  "aria-hidden": true,
                  children: /* @__PURE__ */ jsx("span", {
                    className: cn2("size-1.5 shrink-0 rounded-full transition-colors duration-300 motion-reduce:animate-none", active ? "animate-pulse bg-primary" : "bg-muted-foreground")
                  })
                }),
                /* @__PURE__ */ jsxs("span", {
                  className: "flex min-w-0 flex-1 flex-col",
                  children: [
                    /* @__PURE__ */ jsx("p", {
                      className: "text-foreground text-base font-medium",
                      children: step.title
                    }),
                    /* @__PURE__ */ jsx("p", {
                      className: "text-muted-foreground mt-0.5 text-sm leading-relaxed break-words",
                      children: step.body
                    })
                  ]
                })
              ]
            }, step.title);
          })
        })
      })
    ]
  });
}

export { ReasoningPanel2 };
