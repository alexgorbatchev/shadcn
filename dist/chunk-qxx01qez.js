import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  AnalyticsNamedButton
} from "./chunk-12prn4e2.js";
import {
  PopoverTrigger2
} from "./chunk-h9p7zgmt.js";
import {
  useModelSelectorContext
} from "./chunk-ydfx8r6d.js";
import {
  ModelSelectorValue2
} from "./chunk-0qkdp68h.js";

// src/components/assistant-ui/elements/ModelSelectorTrigger.tsx
import { ChevronDownIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
var MIN_HEIGHT = { default: "min-h-control", sm: "min-h-control-sm", lg: "min-h-control-lg" };
function ModelSelectorTrigger2({
  variant = "outline",
  size = "default",
  children,
  onKeyDown,
  ...props
}) {
  const { setOpen } = useModelSelectorContext();
  return /* @__PURE__ */ jsxs(PopoverTrigger2, {
    render: /* @__PURE__ */ jsx(AnalyticsNamedButton, {
      component: "ModelSelectorTrigger",
      variant: variant === "muted" ? "secondary" : variant,
      size,
      role: "combobox",
      "aria-haspopup": "listbox",
      "data-slot": "model-selector-trigger",
      className: cn2("max-w-full min-w-0 shrink", MIN_HEIGHT[size])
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
        "data-icon": "inline-end",
        className: "text-muted-foreground"
      })
    ]
  });
}

export { ModelSelectorTrigger2 };
