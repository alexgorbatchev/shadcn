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
  field,
  collapsePanel,
  mono
} from "./chunk-fgmcbtyt.js";

// src/components/assistant-ui/elements/ToolCall.tsx
import { CheckIcon, ChevronRightIcon } from "lucide-react";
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
          className: "group/trigger text-muted-foreground hover:text-foreground flex w-full items-center gap-2 rounded-md py-1 text-[13.5px] transition-colors outline-none"
        }),
        children: [
          /* @__PURE__ */ jsx(ChevronRightIcon, {
            "aria-hidden": "true",
            className: cn2("size-4")
          }),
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
            className: cn2(mono, "bg-foreground/[0.06] text-muted-foreground min-w-0 truncate rounded-md px-1.5 py-0.5"),
            children: query
          }),
          /* @__PURE__ */ jsx("span", {
            className: "ms-auto flex w-4 shrink-0 items-center justify-end",
            children: !running && /* @__PURE__ */ jsx(CheckIcon, {
              "aria-hidden": "true",
              className: cn2("size-4")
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
              className: "px-3.5 pt-2.5 pb-2",
              children: [
                /* @__PURE__ */ jsx("p", {
                  className: cn2(mono, "text-muted-foreground mb-1"),
                  children: "Request"
                }),
                /* @__PURE__ */ jsx("p", {
                  className: "text-muted-foreground font-mono break-words",
                  children: request
                })
              ]
            }),
            /* @__PURE__ */ jsx("div", {
              className: "bg-foreground/[0.06] mx-3.5 h-px"
            }),
            /* @__PURE__ */ jsxs("div", {
              className: "px-3.5 pt-2 pb-2.5",
              children: [
                /* @__PURE__ */ jsx("p", {
                  className: cn2(mono, "text-muted-foreground mb-1"),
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
