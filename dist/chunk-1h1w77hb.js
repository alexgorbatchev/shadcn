import {
  useModelSelectorContext
} from "./chunk-ydfx8r6d.js";
import {
  IconSlot2
} from "./chunk-fsemjvmp.js";

// src/components/assistant-ui/elements/ModelSelectorValue.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function ModelSelectorValue2({
  placeholder = "Select model",
  showEffort = true
}) {
  const { selectedModel, efforts, effort } = useModelSelectorContext();
  if (!selectedModel)
    return /* @__PURE__ */ jsx("span", {
      "data-testid": "ModelSelectorValue",
      "data-slot": "model-selector-value",
      className: "text-muted-foreground",
      children: placeholder
    });
  const effortName = showEffort && effort !== undefined ? efforts?.find((option) => option.id === effort)?.name : undefined;
  return /* @__PURE__ */ jsxs("span", {
    "data-testid": "ModelSelectorValue",
    "data-slot": "model-selector-value",
    className: "flex min-w-0 items-start gap-1.5",
    children: [
      selectedModel.icon && /* @__PURE__ */ jsx(IconSlot2, {
        children: selectedModel.icon
      }),
      /* @__PURE__ */ jsx("span", {
        className: "truncate font-medium",
        children: selectedModel.name
      }),
      effortName && /* @__PURE__ */ jsx("span", {
        className: "truncate text-muted-foreground",
        children: effortName
      })
    ]
  });
}

export { ModelSelectorValue2 };
