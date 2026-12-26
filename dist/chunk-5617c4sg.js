import {
  ModelSelectorRoot2
} from "./chunk-yhq59jnx.js";
import {
  ModelSelectorTrigger2
} from "./chunk-qxx01qez.js";
import {
  ModelSelectorContent2
} from "./chunk-kymnah7x.js";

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
