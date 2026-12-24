import {
  ToggleGroup2,
  ToggleGroupItem2
} from "./chunk-ada3e0s1.js";
import {
  useModelSelectorContext
} from "./chunk-ydfx8r6d.js";
import {
  useAnalyticsCallback
} from "./chunk-7rgee5rs.js";

// src/components/assistant-ui/hooks/useModelSelectorEfforts.ts
function useModelSelectorEfforts() {
  const { efforts, effort, setEffort } = useModelSelectorContext();
  return { efforts, effort, setEffort };
}

// src/components/assistant-ui/elements/ModelSelectorEffort.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function ModelSelectorEffort2({
  label = "Thinking",
  onKeyDown,
  ...props
}) {
  const { efforts, effort, setEffort } = useModelSelectorEfforts();
  const trackActivation = useAnalyticsCallback("ModelSelectorEffort", undefined, { name: "ui.activate" }, undefined);
  if (!efforts?.length)
    return null;
  return /* @__PURE__ */ jsxs("div", {
    ...props,
    "data-testid": "ModelSelectorEffort",
    "data-slot": "model-selector-effort",
    className: "flex flex-wrap items-center justify-between gap-2 border-t border-border p-2",
    onKeyDown: (event) => {
      onKeyDown?.(event);
      if (event.defaultPrevented)
        return;
      if (event.key === "Home" || event.key === "End" || event.key === "Enter")
        event.stopPropagation();
      if (event.key === "ArrowUp" || event.key === "ArrowDown")
        event.currentTarget.closest("[cmdk-root]")?.querySelector("[cmdk-input]")?.focus();
    },
    children: [
      /* @__PURE__ */ jsx("span", {
        className: "text-sm text-muted-foreground",
        children: label
      }),
      /* @__PURE__ */ jsx(ToggleGroup2, {
        analytics: false,
        value: effort === undefined ? [] : [effort],
        onValueChange: ([next]) => {
          if (next !== undefined)
            setEffort(next);
        },
        "aria-label": typeof label === "string" ? label : "Reasoning effort",
        variant: "outline",
        size: "sm",
        spacing: 0,
        children: efforts.map((option) => /* @__PURE__ */ jsx(ToggleGroupItem2, {
          value: option.id,
          onClick: trackActivation,
          children: option.name
        }, option.id))
      })
    ]
  });
}

export { ModelSelectorEffort2 };
