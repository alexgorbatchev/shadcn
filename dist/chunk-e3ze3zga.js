import {
  AnalyticsButton
} from "./chunk-5fcqm47c.js";
import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  IconSlot2
} from "./chunk-fsemjvmp.js";
import {
  TriggerChevron
} from "./chunk-n46fkh03.js";
import {
  Collapsible2,
  CollapsibleTrigger2,
  CollapsibleContent2
} from "./chunk-872qvca1.js";
import {
  ShimmerLabel2
} from "./chunk-3887reqr.js";
import {
  SwapLabel2
} from "./chunk-3ygzenyw.js";
import {
  disclosureTrigger
} from "./chunk-51t1v798.js";
import {
  take
} from "./chunk-v8ks0cfq.js";
import {
  collapsePanel
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/ToolTimeline.tsx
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
          className: disclosureTrigger
        }),
        children: [
          /* @__PURE__ */ jsx(TriggerChevron, {}),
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
          className: "flex flex-col gap-2.5 ps-7 pe-1 pt-2.5",
          children: [
            take(steps, visibleSteps).map((step, index, shown) => {
              const Glyph = step.icon;
              const active = streaming && index === shown.length - 1;
              return /* @__PURE__ */ jsxs("div", {
                className: "fade-in slide-in-from-bottom-1 animate-in fill-mode-both text-muted-foreground flex items-baseline gap-2 text-base duration-300",
                children: [
                  /* @__PURE__ */ jsx(IconSlot2, {
                    children: /* @__PURE__ */ jsx(Glyph, {
                      "aria-hidden": "true",
                      className: "size-4"
                    })
                  }),
                  /* @__PURE__ */ jsx(ShimmerLabel2, {
                    active,
                    children: step.verb
                  }),
                  /* @__PURE__ */ jsx("span", {
                    className: "bg-foreground/[0.06] text-muted-foreground min-w-0 rounded-sm px-1.5 py-0.5 font-mono text-sm wrap-anywhere",
                    children: step.chip
                  })
                ]
              }, step.id ? `id:${step.id}` : index);
            }),
            stats.length > 0 && /* @__PURE__ */ jsx("div", {
              className: "flex flex-wrap gap-1.5 pt-1",
              children: stats.map((stat) => /* @__PURE__ */ jsxs("span", {
                className: "bg-foreground/[0.06] text-muted-foreground inline-flex min-w-0 items-baseline gap-1 rounded-sm px-1.5 py-0.5 font-mono text-sm",
                children: [
                  /* @__PURE__ */ jsx("span", {
                    className: "min-w-0 wrap-anywhere",
                    children: stat.file
                  }),
                  stat.added !== undefined && /* @__PURE__ */ jsxs("span", {
                    className: "text-success",
                    children: [
                      "+",
                      stat.added
                    ]
                  }),
                  stat.removed !== undefined && /* @__PURE__ */ jsxs("span", {
                    className: "text-destructive",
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
