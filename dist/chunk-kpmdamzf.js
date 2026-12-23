import {
  ModelSelectorRoot2
} from "./chunk-c3yp5nf3.js";
import {
  ModelSelectorTrigger2
} from "./chunk-amv3mc04.js";
import {
  ModelSelectorContent2
} from "./chunk-6f9hkbz4.js";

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
