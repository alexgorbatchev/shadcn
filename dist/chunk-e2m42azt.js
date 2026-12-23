import {
  ModelSelectorRoot2
} from "./chunk-k2t9ey7z.js";
import {
  ModelSelectorTrigger2
} from "./chunk-cx2wghjk.js";
import {
  ModelSelectorContent2
} from "./chunk-qs0waf9g.js";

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
