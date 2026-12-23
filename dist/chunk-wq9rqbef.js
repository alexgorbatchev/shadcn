import {
  AnalyticsButton
} from "./chunk-tcefvfr8.js";
import {
  cn2
} from "./chunk-en44w1pn.js";
import {
  Collapsible2,
  CollapsibleTrigger2,
  CollapsibleContent2
} from "./chunk-fw86vanx.js";
import {
  ShimmerLabel2
} from "./chunk-228jkv3n.js";
import {
  SwapLabel2
} from "./chunk-39q6906v.js";
import {
  take
} from "./chunk-v8ks0cfq.js";
import {
  collapsePanel
} from "./chunk-fgmcbtyt.js";

// src/components/assistant-ui/elements/ToolTimeline.tsx
import { ChevronRightIcon } from "lucide-react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
function ToolTimeline2({
  steps,
  visibleSteps,
  streaming,
  open,
  onOpenChange,
  restingLabel,
  activeLabel,
  stats
}) {
  return /* @__PURE__ */ jsxs(Collapsible2, {
    "data-testid": "ToolTimeline",
    "data-slot": "tool-timeline",
    open,
    onOpenChange: (next) => onOpenChange(next),
    render: /* @__PURE__ */ jsx("div", {
      className: cn2("w-full max-w-sm")
    }),
    children: [
      /* @__PURE__ */ jsxs(CollapsibleTrigger2, {
        render: /* @__PURE__ */ jsx(AnalyticsButton, {
          component: "ToolTimeline",
          type: "button",
          className: "group/trigger text-muted-foreground hover:text-foreground flex items-center gap-1.5 rounded-md py-1 text-[13.5px] transition-colors outline-none"
        }),
        children: [
          /* @__PURE__ */ jsx(ChevronRightIcon, {
            "aria-hidden": "true",
            className: cn2("size-4")
          }),
          /* @__PURE__ */ jsxs(SwapLabel2, {
            active: streaming ? 0 : 1,
            children: [
              /* @__PURE__ */ jsx(ShimmerLabel2, {
                active: streaming,
                children: activeLabel
              }),
              /* @__PURE__ */ jsx(Fragment, {
                children: restingLabel
              })
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsx(CollapsibleContent2, {
        render: /* @__PURE__ */ jsx("div", {
          className: cn2(collapsePanel, "outline-none")
        }),
        children: /* @__PURE__ */ jsxs("div", {
          className: "flex flex-col gap-2.5 ps-4 pt-2.5",
          children: [
            take(steps, visibleSteps).map((step, index, shown) => {
              const Glyph = step.icon;
              const active = streaming && index === shown.length - 1;
              return /* @__PURE__ */ jsxs("div", {
                className: "fade-in slide-in-from-bottom-1 animate-in fill-mode-both text-muted-foreground flex items-center gap-2 text-base duration-300",
                children: [
                  /* @__PURE__ */ jsx(Glyph, {
                    "aria-hidden": "true",
                    className: cn2("size-4")
                  }),
                  /* @__PURE__ */ jsx(ShimmerLabel2, {
                    active,
                    children: step.verb
                  }),
                  /* @__PURE__ */ jsx("span", {
                    className: "bg-foreground/[0.06] text-muted-foreground rounded-md px-1.5 py-0.5 font-mono text-[11px]",
                    children: step.chip
                  })
                ]
              }, step.id ? `id:${step.id}` : index);
            }),
            stats.length > 0 && /* @__PURE__ */ jsx("div", {
              className: "flex flex-wrap gap-1.5 pt-1",
              children: stats.map((stat) => /* @__PURE__ */ jsxs("span", {
                className: "bg-foreground/[0.06] text-muted-foreground inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 font-mono text-[11px]",
                children: [
                  /* @__PURE__ */ jsx("span", {
                    children: stat.file
                  }),
                  stat.added !== undefined && /* @__PURE__ */ jsxs("span", {
                    className: "text-success text-success",
                    children: [
                      "+",
                      stat.added
                    ]
                  }),
                  stat.removed !== undefined && /* @__PURE__ */ jsxs("span", {
                    className: "text-destructive text-destructive",
                    children: [
                      "−",
                      stat.removed
                    ]
                  })
                ]
              }, stat.file))
            })
          ]
        })
      })
    ]
  });
}

export { ToolTimeline2 };
