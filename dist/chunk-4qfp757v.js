import {
  AnalyticsButton
} from "./chunk-5fcqm47c.js";
import {
  cn2
} from "./chunk-0crpymmr.js";
import {
  TaskStateIcon2
} from "./chunk-k1dgxhqh.js";
import {
  TriggerChevron
} from "./chunk-rrahh95x.js";
import {
  Collapsible2,
  CollapsibleTrigger2,
  CollapsibleContent2
} from "./chunk-0ak37v66.js";
import {
  ShimmerLabel2
} from "./chunk-wteyag0x.js";
import {
  SwapLabel2
} from "./chunk-gvrjrndd.js";
import {
  field,
  collapsePanel,
  mono
} from "./chunk-fw9zexth.js";
import {
  disclosureTrigger
} from "./chunk-0xcz6fc4.js";

// src/components/assistant-ui/elements/ToolCall.tsx
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
function ToolCall2({
  label,
  activeLabel,
  query,
  request,
  result,
  running,
  open,
  onOpenChange
}) {
  return /* @__PURE__ */ jsxs(Collapsible2, {
    "data-testid": "ToolCall",
    "data-slot": "tool-call",
    open,
    onOpenChange: (next) => onOpenChange(next),
    render: /* @__PURE__ */ jsx("div", {
      className: cn2("w-full max-w-sm")
    }),
    children: [
      /* @__PURE__ */ jsxs(CollapsibleTrigger2, {
        render: /* @__PURE__ */ jsx(AnalyticsButton, {
          component: "ToolCall",
          type: "button",
          className: cn2(disclosureTrigger, "w-full")
        }),
        children: [
          /* @__PURE__ */ jsx(TriggerChevron, {}),
          /* @__PURE__ */ jsxs(SwapLabel2, {
            active: running ? 0 : 1,
            children: [
              /* @__PURE__ */ jsx(ShimmerLabel2, {
                active: running,
                children: activeLabel
              }),
              /* @__PURE__ */ jsx(Fragment, {
                children: label
              })
            ]
          }),
          /* @__PURE__ */ jsx("span", {
            className: cn2(mono, "bg-foreground/[0.06] text-muted-foreground min-w-0 truncate rounded-sm px-1.5 py-0.5"),
            children: query
          }),
          /* @__PURE__ */ jsx("span", {
            className: "ms-auto",
            children: /* @__PURE__ */ jsx(TaskStateIcon2, {
              state: running ? "working" : "done"
            })
          })
        ]
      }),
      /* @__PURE__ */ jsx(CollapsibleContent2, {
        render: /* @__PURE__ */ jsx("div", {
          className: cn2(collapsePanel, "outline-none")
        }),
        children: /* @__PURE__ */ jsxs("div", {
          className: cn2(field, "mt-2 overflow-hidden rounded-md text-sm"),
          children: [
            /* @__PURE__ */ jsxs("div", {
              className: "px-panel-sm pt-2.5 pb-2",
              children: [
                /* @__PURE__ */ jsx("p", {
                  className: "mb-1 text-muted-foreground",
                  children: "Request"
                }),
                /* @__PURE__ */ jsx("p", {
                  className: "text-muted-foreground font-mono break-words",
                  children: request
                })
              ]
            }),
            /* @__PURE__ */ jsx("div", {
              className: "mx-panel-sm h-px bg-border"
            }),
            /* @__PURE__ */ jsxs("div", {
              className: "px-panel-sm pt-2 pb-2.5",
              children: [
                /* @__PURE__ */ jsx("p", {
                  className: "mb-1 text-muted-foreground",
                  children: "Result"
                }),
                /* @__PURE__ */ jsx("p", {
                  className: "text-foreground break-words",
                  children: result
                })
              ]
            })
          ]
        })
      })
    ]
  });
}

export { ToolCall2 };
