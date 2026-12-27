import {
  ModelSelectorRoot2
} from "./chunk-jz896nq2.js";
import {
  ModelSelectorTrigger2
} from "./chunk-p7ggbtsd.js";
import {
  ModelSelectorContent2
} from "./chunk-gsmr2tc0.js";

// src/components/assistant-ui/elements/ModelSelector.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function ModelSelector2({
  searchable = false,
  variant,
  size,
  align,
  popupWidth,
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
        popupWidth,
        searchable
      })
    ]
  });
}

export { ModelSelector2 };
