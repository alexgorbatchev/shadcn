import {
  AnalyticsButton
} from "./chunk-tcefvfr8.js";
import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  TriggerChevron
} from "./chunk-nb59bv2y.js";
import {
  Collapsible2,
  CollapsibleTrigger2,
  CollapsibleContent2
} from "./chunk-fw86vanx.js";

// src/components/assistant-ui/native/constants.ts
import { cva } from "class-variance-authority";
var toolGroupVariants = cva("aui-tool-group-root group/tool-group w-full", {
  variants: {
    variant: {
      outline: "rounded-md border",
      ghost: "",
      muted: "border-muted-foreground/30 bg-muted/30 rounded-md border"
    }
  },
  defaultVariants: { variant: "outline" }
});

// src/components/assistant-ui/native/ToolGroup.tsx
import { memo, useCallback, useRef, useState } from "react";
import { LoaderIcon } from "lucide-react";
import { useScrollLock } from "@assistant-ui/react";
import { jsx, jsxs } from "react/jsx-runtime";
var ANIMATION_DURATION = 200;
function ToolGroupRoot2({
  variant,
  open: controlledOpen,
  onOpenChange: controlledOnOpenChange,
  defaultOpen = false,
  children,
  ...props
}) {
  const collapsibleRef = useRef(null);
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const lockScroll = useScrollLock(collapsibleRef, ANIMATION_DURATION);
  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen : uncontrolledOpen;
  const handleOpenChange = useCallback((open) => {
    lockScroll();
    if (!isControlled) {
      setUncontrolledOpen(open);
    }
    controlledOnOpenChange?.(open);
  }, [lockScroll, isControlled, controlledOnOpenChange]);
  return /* @__PURE__ */ jsx(Collapsible2, {
    "data-testid": "ToolGroupRoot",
    ref: collapsibleRef,
    "data-slot": "tool-group-root",
    "data-variant": variant ?? "outline",
    open: isOpen,
    onOpenChange: handleOpenChange,
    ...props,
    render: /* @__PURE__ */ jsx("div", {
      className: cn2(cn2(toolGroupVariants({ variant }), "group/tool-group-root"), "[--animation-duration:200ms]")
    }),
    children
  });
}
function ToolGroupTrigger2({ count, active = false, ...props }) {
  const label = `${count} tool ${count === 1 ? "call" : "calls"}`;
  return /* @__PURE__ */ jsxs(CollapsibleTrigger2, {
    "data-testid": "ToolGroupTrigger",
    "data-slot": "tool-group-trigger",
    ...props,
    render: /* @__PURE__ */ jsx(AnalyticsButton, {
      component: "ToolGroupTrigger",
      className: cn2("aui-tool-group-trigger group/trigger flex cursor-pointer origin-left items-center gap-2 rounded-sm text-sm transition-colors outline-none focus-visible:ring-1 focus-visible:ring-ring focus-visible:ring-inset [&:hover]:bg-accent", "group-data-[variant=ghost]/tool-group-root:px-1 group-data-[variant=ghost]/tool-group-root:py-1.5 group-data-[variant=ghost]/tool-group-root:text-muted-foreground group-data-[variant=ghost]/tool-group-root:hover:text-foreground", "group-data-[variant=outline]/tool-group-root:min-h-[max(40px,var(--ag-target-min))] group-data-[variant=outline]/tool-group-root:w-full group-data-[variant=outline]/tool-group-root:px-4", "group-data-[variant=muted]/tool-group-root:min-h-[max(40px,var(--ag-target-min))] group-data-[variant=muted]/tool-group-root:w-full group-data-[variant=muted]/tool-group-root:px-4")
    }),
    children: [
      active && /* @__PURE__ */ jsx(LoaderIcon, {
        "aria-hidden": "true",
        className: "size-3.5 shrink-0 animate-spin motion-reduce:animate-none"
      }),
      /* @__PURE__ */ jsx("span", {
        "data-slot": "tool-group-trigger-label",
        className: cn2("aui-tool-group-trigger-label-wrapper inline-block text-start text-sm leading-none font-medium", "group-data-[variant=ghost]/tool-group-root:font-normal", "group-data-[variant=outline]/tool-group-root:grow", "group-data-[variant=muted]/tool-group-root:grow", active && "shimmer motion-reduce:animate-none"),
        children: label
      }),
      /* @__PURE__ */ jsx(TriggerChevron, {
        closed: "down"
      })
    ]
  });
}
function ToolGroupContent2({ children, ...props }) {
  return /* @__PURE__ */ jsx(CollapsibleContent2, {
    "data-testid": "ToolGroupContent",
    "data-slot": "tool-group-content",
    ...props,
    render: /* @__PURE__ */ jsx("div", {
      className: cn2("aui-tool-group-content relative overflow-hidden text-sm outline-none", "group/collapsible-content ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:animate-none", "data-closed:animate-collapsible-up", "data-open:animate-collapsible-down", "data-closed:fill-mode-forwards", "data-closed:pointer-events-none", "[--tw-duration:var(--animation-duration)]")
    }),
    children: /* @__PURE__ */ jsx("div", {
      className: cn2("mt-2 flex flex-col gap-2", "group-data-[variant=ghost]/tool-group-root:mt-1 group-data-[variant=ghost]/tool-group-root:gap-1", "group-data-[variant=outline]/tool-group-root:mt-0 group-data-[variant=outline]/tool-group-root:border-t group-data-[variant=outline]/tool-group-root:px-4 group-data-[variant=outline]/tool-group-root:py-3", "group-data-[variant=muted]/tool-group-root:mt-0 group-data-[variant=muted]/tool-group-root:border-t group-data-[variant=muted]/tool-group-root:px-4 group-data-[variant=muted]/tool-group-root:py-3", "group-data-open/collapsible-content:animate-in group-data-open/collapsible-content:fade-in-0 group-data-open/collapsible-content:slide-in-from-top-1 motion-reduce:animate-none"),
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
