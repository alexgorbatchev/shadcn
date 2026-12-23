import {
  AnalyticsButton
} from "./chunk-tcefvfr8.js";
import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  PopoverTrigger2
} from "./chunk-8pd05xt1.js";
import {
  useModelSelectorContext
} from "./chunk-ydfx8r6d.js";
import {
  ModelSelectorValue2
} from "./chunk-0qkdp68h.js";

// src/components/assistant-ui/elements/ModelSelectorTrigger.tsx
import { ChevronDownIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function ModelSelectorTrigger2({
  variant = "outline",
  size = "default",
  children,
  onKeyDown,
  ...props
}) {
  const { setOpen } = useModelSelectorContext();
  return /* @__PURE__ */ jsxs(PopoverTrigger2, {
    render: /* @__PURE__ */ jsx(AnalyticsButton, {
      component: "ModelSelectorTrigger",
      type: "button",
      role: "combobox",
      "aria-haspopup": "listbox",
      "data-slot": "model-selector-trigger",
      className: cn2("relative touch-target inline-flex w-fit items-center justify-between gap-1.5 rounded-sm text-sm whitespace-nowrap outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50", size === "sm" ? "h-control-sm px-control-x" : size === "lg" ? "h-control-lg px-control-x" : "h-control px-control-x", variant === "outline" ? "border border-input bg-transparent hover:bg-muted" : variant === "muted" ? "bg-secondary text-secondary-foreground hover:bg-muted" : "hover:bg-muted")
    }),
    onKeyDown: (event) => {
      onKeyDown?.(event);
      if (event.defaultPrevented)
        return;
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        setOpen(true);
      }
    },
    ...props,
    children: [
      children ?? /* @__PURE__ */ jsx(ModelSelectorValue2, {}),
      /* @__PURE__ */ jsx(ChevronDownIcon, {
        "aria-hidden": "true",
        className: "size-4 shrink-0"
      })
    ]
  });
}

export { ModelSelectorTrigger2 };
