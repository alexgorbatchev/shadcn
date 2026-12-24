import {
  CommandList2,
  CommandGroup2
} from "./chunk-xwn1783t.js";
import {
  useModelSelectorContext
} from "./chunk-ydfx8r6d.js";
import {
  ModelSelectorEmpty2
} from "./chunk-vcjramx7.js";
import {
  ModelSelectorItem2
} from "./chunk-hqsxp6a3.js";

// src/components/assistant-ui/elements/ModelSelectorList.tsx
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
function ModelSelectorList2({ children, ...props }) {
  const { models } = useModelSelectorContext();
  return /* @__PURE__ */ jsx(CommandList2, {
    "data-slot": "model-selector-list",
    ...props,
    children: children ?? /* @__PURE__ */ jsxs(Fragment, {
      children: [
        /* @__PURE__ */ jsx(ModelSelectorEmpty2, {}),
        /* @__PURE__ */ jsx(CommandGroup2, {
          children: models.map((model) => /* @__PURE__ */ jsx(ModelSelectorItem2, {
            model
          }, model.id))
        })
      ]
    })
  });
}

export { ModelSelectorList2 };
