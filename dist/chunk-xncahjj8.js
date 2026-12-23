import {
  AnalyticsButton
} from "./chunk-5fcqm47c.js";
import {
  useModelSelectorContext
} from "./chunk-ydfx8r6d.js";

// src/components/assistant-ui/elements/ModelSelectorEffort.tsx
import { RadioGroup } from "@base-ui/react/radio-group";
import { Radio } from "@base-ui/react/radio";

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
  if (!efforts?.length)
    return null;
  return /* @__PURE__ */ jsxs("div", {
    ...props,
    "data-testid": "ModelSelectorEffort",
    "data-slot": "model-selector-effort",
    className: "flex items-center justify-between gap-2 border-t border-frame-edge px-2 py-1.5",
    onKeyDown: (event) => {
      onKeyDown?.(event);
      if (event.defaultPrevented)
        return;
      if (event.key === "Home" || event.key === "End")
        event.stopPropagation();
      if (event.key === "ArrowUp" || event.key === "ArrowDown")
        event.currentTarget.closest("[cmdk-root]")?.querySelector("[cmdk-input]")?.focus();
    },
    children: [
      /* @__PURE__ */ jsx("span", {
        className: "text-sm text-muted-foreground",
        children: label
      }),
      /* @__PURE__ */ jsx(RadioGroup, {
        value: effort ?? "",
        onValueChange: setEffort,
        "aria-label": typeof label === "string" ? label : "Reasoning effort",
        render: /* @__PURE__ */ jsx("div", {
          className: "flex items-center gap-0.5"
        }),
        children: efforts.map((option) => /* @__PURE__ */ jsx(Radio.Root, {
          value: option.id,
          nativeButton: true,
          render: /* @__PURE__ */ jsx(AnalyticsButton, {
            component: "ModelSelectorEffort",
            type: "button",
            className: "relative touch-target h-control-sm rounded-sm px-control-x text-sm text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:ring-1 focus-visible:ring-ring data-checked:bg-accent data-checked:font-medium data-checked:text-accent-foreground"
          }),
          children: option.name
        }, option.id))
      })
    ]
  });
}

export { ModelSelectorEffort2 };
