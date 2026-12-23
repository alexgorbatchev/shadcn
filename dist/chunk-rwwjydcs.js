import {
  Button2
} from "./chunk-3bh94gze.js";

// src/components/assistant-ui/elements/ComposerModelTrigger.tsx
import { ChevronDownIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function ComposerModelTrigger2({ model, open, ...props }) {
  return /* @__PURE__ */ jsxs(Button2, {
    "data-testid": "ComposerModelTrigger",
    type: "button",
    "aria-expanded": open,
    "data-slot": "composer-model-trigger",
    variant: "outline",
    ...props,
    children: [
      model,
      /* @__PURE__ */ jsx(ChevronDownIcon, {
        "aria-hidden": "true",
        "data-icon": "inline-start"
      })
    ]
  });
}

export { ComposerModelTrigger2 };
