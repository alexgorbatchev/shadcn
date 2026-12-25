import {
  ModelSelectorRoot2
} from "./chunk-yhq59jnx.js";
import {
  ModelSelectorTrigger2
} from "./chunk-wh82tsnr.js";
import {
  ModelSelectorContent2
} from "./chunk-p9xxp9gx.js";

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
