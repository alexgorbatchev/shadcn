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
} from "./chunk-1fssn8bp.js";
import {
  collapsePanel
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/RunActivity.tsx
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
function RunActivity2({
  status,
  statusLabel,
  durationLabel,
  entries,
  open,
  onOpenChange,
  attention,
  children
}) {
  const latestActivity = status === "running" ? entries.findLast((entry) => entry.label.trim())?.label : undefined;
  const summary = /* @__PURE__ */ jsxs("span", {
    className: "min-w-0 text-start wrap-anywhere tabular-nums",
    children: [
      /* @__PURE__ */ jsx("span", {
        className: "font-medium text-foreground",
        children: statusLabel
      }),
      durationLabel !== null && durationLabel !== undefined && /* @__PURE__ */ jsxs(Fragment, {
        children: [
          " ",
          /* @__PURE__ */ jsx("span", {
            className: "ms-1 font-normal text-muted-foreground",
            children: durationLabel
          })
        ]
      })
    ]
  });
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "RunActivity",
    "data-slot": "run-activity",
    "data-status": status,
    className: cn2("flex min-w-0 flex-col gap-3"),
    children: [
      entries.length > 0 ? /* @__PURE__ */ jsxs(Collapsible2, {
        open,
        onOpenChange: (next) => onOpenChange(next),
        children: [
          /* @__PURE__ */ jsxs(CollapsibleTrigger2, {
            "aria-busy": status === "running",
            render: /* @__PURE__ */ jsx(AnalyticsButton, {
              component: "RunActivity",
              type: "button",
              className: "group/trigger text-muted-foreground hover:text-foreground -mx-1 flex max-w-[calc(100%+0.5rem)] items-start gap-1.5 rounded-sm px-1 py-1 text-sm"
            }),
            children: [
              /* @__PURE__ */ jsx(IconSlot2, {
                children: /* @__PURE__ */ jsx(TriggerChevron, {})
              }),
              summary
            ]
          }),
          /* @__PURE__ */ jsx(CollapsibleContent2, {
            render: /* @__PURE__ */ jsx("div", {
              className: cn2(collapsePanel, "peer")
            }),
            children: /* @__PURE__ */ jsx("ol", {
              className: "border-border ms-2 flex min-w-0 flex-col gap-3 border-s mt-1 ps-3.25 pt-1 text-sm wrap-anywhere",
              children: entries.map((entry) => /* @__PURE__ */ jsx("li", {
                "data-activity-kind": entry.kind,
                children: entry.content
              }, entry.id))
            })
          }),
          !open && latestActivity && /* @__PURE__ */ jsx("p", {
            className: "text-muted-foreground ps-5.5 text-sm wrap-anywhere peer-[:not([hidden])]:hidden",
            children: latestActivity
          })
        ]
      }) : /* @__PURE__ */ jsx("p", {
        className: "text-muted-foreground py-1 text-sm",
        children: summary
      }),
      /* @__PURE__ */ jsxs("span", {
        role: "status",
        "aria-atomic": "true",
        className: "sr-only",
        children: [
          statusLabel,
          status !== "running" && durationLabel !== null && durationLabel !== undefined && /* @__PURE__ */ jsxs(Fragment, {
            children: [
              " ",
              durationLabel
            ]
          })
        ]
      }),
      attention,
      children
    ]
  });
}

export { RunActivity2 };
