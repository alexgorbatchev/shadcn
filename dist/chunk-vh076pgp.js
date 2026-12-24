import {
  ModelSelectorRoot2
} from "./chunk-n3zgsf0t.js";
import {
  ModelSelectorTrigger2
} from "./chunk-7pv30wq4.js";
import {
  ModelSelectorContent2
} from "./chunk-t3a6pv97.js";

// src/components/assistant-ui/elements/ModelSelector.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function ModelSelector2({
  searchable = false,
  variant,
  size,
  align,
  ...props
}) {
  return /* @__PURE__ */ jsxs(ModelSelectorRoot2, {
    ...props,
    children: [
      /* @__PURE__ */ jsx(ModelSelectorTrigger2, {
        variant,
        size
      }),
      /* @__PURE__ */ jsx(ModelSelectorContent2, {
        align,
        searchable
      })
    ]
  });
}

export { ModelSelector2 };
