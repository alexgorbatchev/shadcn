import {
  cn2
} from "./chunk-0crpymmr.js";
import {
  wrapControlText
} from "./chunk-311evavt.js";
import {
  useAnalyticsCallback
} from "./chunk-7rgee5rs.js";

// src/components/DisclosureHeader.tsx
import { ChevronDownIcon, ChevronUpIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
var disclosureHeaderClassName = "group/disclosure relative flex w-full min-w-0 flex-1 items-start gap-2 border border-input bg-muted px-control-x py-[calc((max(var(--ag-control-h),var(--ag-target-min))-1cap)/2-1px)] text-start text-sm font-semibold text-foreground wrap-break-word transition-colors outline-none hover:not-data-disabled:underline focus-visible:border-focus focus-visible:ring-(length:--focus-extra) focus-visible:ring-focus focus-visible:ring-inset data-disabled:cursor-not-allowed data-disabled:opacity-50 control-text-trim";
var disclosureContentClassName = "min-w-0 px-[calc(var(--ag-control-x)+1px)] pt-3 pb-4";
function DisclosureChevron({ placement, line = "cap" }) {
  return /* @__PURE__ */ jsxs("span", {
    "data-slot": "accordion-trigger-icon-wrap",
    className: cn2("pointer-events-none inline-flex shrink-0 items-center text-muted-foreground", line === "cap" ? "h-[1cap]" : "h-[1lh]", placement === "end" && "ms-auto"),
    children: [
      /* @__PURE__ */ jsx(ChevronDownIcon, {
        "aria-hidden": "true",
        "data-slot": "accordion-trigger-icon",
        className: "size-4 shrink-0 group-aria-expanded/disclosure:hidden"
      }),
      /* @__PURE__ */ jsx(ChevronUpIcon, {
        "aria-hidden": "true",
        "data-slot": "accordion-trigger-icon",
        className: "hidden size-4 shrink-0 group-aria-expanded/disclosure:inline"
      })
    ]
  });
}

// src/components/Collapsible.tsx
import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible";
import { jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
function Collapsible2({ analytics, ...props }) {
  const trackedOnOpenChange = useAnalyticsCallback("Collapsible", analytics, (open, _details) => ({ name: "ui.open-request", open }), props.onOpenChange);
  return /* @__PURE__ */ jsx2(CollapsiblePrimitive.Root, {
    "data-slot": "collapsible",
    ...props,
    onOpenChange: trackedOnOpenChange
  });
}
function CollapsibleTrigger2({
  variant = "plain",
  className,
  children,
  ...props
}) {
  if (variant === "plain") {
    return /* @__PURE__ */ jsx2(CollapsiblePrimitive.Trigger, {
      "data-slot": "collapsible-trigger",
      className,
      ...props,
      children
    });
  }
  return /* @__PURE__ */ jsxs2(CollapsiblePrimitive.Trigger, {
    "data-slot": "collapsible-trigger",
    className: (state) => cn2(disclosureHeaderClassName, "rounded-sm", typeof className === "function" ? className(state) : className),
    ...props,
    children: [
      wrapControlText(children),
      /* @__PURE__ */ jsx2(DisclosureChevron, {
        placement: "end"
      })
    ]
  });
}
function CollapsibleContent2({ variant = "plain", className, ...props }) {
  return /* @__PURE__ */ jsx2(CollapsiblePrimitive.Panel, {
    "data-slot": "collapsible-content",
    className: (state) => cn2(variant === "section" && cn2(disclosureContentClassName, "text-sm"), typeof className === "function" ? className(state) : className),
    ...props
  });
}

export { disclosureHeaderClassName, disclosureContentClassName, DisclosureChevron, Collapsible2, CollapsibleTrigger2, CollapsibleContent2 };
