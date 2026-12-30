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
  IconSlot2
} from "./chunk-hf8tp1xr.js";
import {
  CollapsibleTrigger2
} from "./chunk-0ak37v66.js";
import {
  ToolDisclosureRoot,
  ToolDisclosureContent
} from "./chunk-p8vcb7vw.js";
import {
  disclosureTrigger
} from "./chunk-0xcz6fc4.js";

// src/components/assistant-ui/native/constants.ts
import { cva } from "class-variance-authority";
var toolGroupVariants = cva("aui-tool-group-root group/tool-group w-full", {
  variants: {
    variant: {
      outline: "rounded-md border",
      ghost: "",
      line: "",
      muted: "border-muted-foreground/30 bg-muted/30 rounded-md border"
    }
  },
  defaultVariants: { variant: "outline" }
});

// src/components/assistant-ui/native/ToolGroup.tsx
import { memo } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
function ToolGroupRoot2({ variant, ...props }) {
  return /* @__PURE__ */ jsx(ToolDisclosureRoot, {
    "data-testid": "ToolGroupRoot",
    "data-slot": "tool-group-root",
    "data-variant": variant ?? "outline",
    ...props,
    frameClassName: cn2(toolGroupVariants({ variant }), "group/tool-group-root")
  });
}
function ToolGroupTrigger2({
  count,
  active = false,
  label = `${count} tool ${count === 1 ? "call" : "calls"}`,
  icon,
  ...props
}) {
  return /* @__PURE__ */ jsxs(CollapsibleTrigger2, {
    "data-testid": "ToolGroupTrigger",
    "data-slot": "tool-group-trigger",
    ...props,
    render: /* @__PURE__ */ jsx(AnalyticsButton, {
      component: "ToolGroupTrigger",
      className: cn2(disclosureTrigger, "aui-tool-group-trigger", "group-data-[variant=outline]/tool-group-root:min-h-[max(40px,var(--ag-target-min))] group-data-[variant=outline]/tool-group-root:w-full group-data-[variant=outline]/tool-group-root:px-panel group-data-[variant=outline]/tool-group-root:text-foreground", "group-data-[variant=muted]/tool-group-root:min-h-[max(40px,var(--ag-target-min))] group-data-[variant=muted]/tool-group-root:w-full group-data-[variant=muted]/tool-group-root:px-panel group-data-[variant=muted]/tool-group-root:text-foreground", "group-data-[variant=line]/tool-group-root:relative group-data-[variant=line]/tool-group-root:touch-target group-data-[variant=line]/tool-group-root:-ms-1 group-data-[variant=line]/tool-group-root:min-h-0 group-data-[variant=line]/tool-group-root:max-w-full group-data-[variant=line]/tool-group-root:items-start group-data-[variant=line]/tool-group-root:py-1 group-data-[variant=line]/tool-group-root:hover:bg-transparent group-data-[variant=line]/tool-group-root:not-focus-visible:outline-transparent")
    }),
    children: [
      active ? /* @__PURE__ */ jsx(TaskStateIcon2, {
        state: "working"
      }) : icon && /* @__PURE__ */ jsx(IconSlot2, {
        "aria-hidden": "true",
        fit: true,
        className: "[&_svg]:size-[1em]",
        children: icon
      }),
      /* @__PURE__ */ jsx("span", {
        "data-slot": "tool-group-trigger-label",
        className: cn2("aui-tool-group-trigger-label-wrapper inline-block min-w-0 text-start text-sm leading-none font-medium", "group-data-[variant=ghost]/tool-group-root:font-normal", "group-data-[variant=line]/tool-group-root:leading-[1lh] group-data-[variant=line]/tool-group-root:font-normal", "group-data-[variant=outline]/tool-group-root:grow", "group-data-[variant=muted]/tool-group-root:grow", active && "shimmer motion-reduce:animate-none"),
        children: label
      }),
      /* @__PURE__ */ jsx(IconSlot2, {
        className: "group-not-data-[variant=line]/tool-group-root:h-auto",
        children: /* @__PURE__ */ jsx(TriggerChevron, {
          closed: "down"
        })
      })
    ]
  });
}
function ToolGroupContent2({ children, ...props }) {
  return /* @__PURE__ */ jsx(ToolDisclosureContent, {
    "data-testid": "ToolGroupContent",
    "data-slot": "tool-group-content",
    ...props,
    frameClassName: "aui-tool-group-content",
    children: /* @__PURE__ */ jsx("div", {
      className: cn2("mt-2 flex flex-col gap-2", "group-data-[variant=ghost]/tool-group-root:mt-1 group-data-[variant=ghost]/tool-group-root:gap-1", "group-data-[variant=line]/tool-group-root:mt-1", "group-data-[variant=outline]/tool-group-root:mt-0 group-data-[variant=outline]/tool-group-root:border-t group-data-[variant=outline]/tool-group-root:px-panel group-data-[variant=outline]/tool-group-root:py-3", "group-data-[variant=muted]/tool-group-root:mt-0 group-data-[variant=muted]/tool-group-root:border-t group-data-[variant=muted]/tool-group-root:px-panel group-data-[variant=muted]/tool-group-root:py-3", "group-data-open/collapsible-content:animate-in group-data-open/collapsible-content:fade-in-0 group-data-open/collapsible-content:slide-in-from-top-1 motion-reduce:animate-none"),
      children
    })
  });
}
var ToolGroup3 = Object.assign(memo(function ToolGroup({ children, startIndex, endIndex }) {
  const toolCount = endIndex - startIndex + 1;
  return /* @__PURE__ */ jsxs(ToolGroupRoot2, {
    children: [
      /* @__PURE__ */ jsx(ToolGroupTrigger2, {
        count: toolCount
      }),
      /* @__PURE__ */ jsx(ToolGroupContent2, {
        children
      })
    ]
  });
}), { Root: ToolGroupRoot2, Trigger: ToolGroupTrigger2, Content: ToolGroupContent2 });

export { ToolGroupRoot2, ToolGroupTrigger2, ToolGroupContent2, ToolGroup3 };
