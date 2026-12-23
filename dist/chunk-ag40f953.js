import {
  CommandInput2
} from "./chunk-k78fyn60.js";

// src/components/assistant-ui/elements/ModelSelectorSearch.tsx
import { jsx } from "react/jsx-runtime";
function ModelSelectorSearch2({
  placeholder = "Search models...",
  ...props
}) {
  return /* @__PURE__ */ jsx(CommandInput2, {
    "data-slot": "model-selector-search",
    "aria-label": "Search models",
    placeholder,
    ...props
  });
}

export { ModelSelectorSearch2 };
