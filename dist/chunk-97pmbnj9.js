import {
  DecorativeSpinner
} from "./chunk-ae7p6eka.js";

// src/components/assistant-ui/elements/ImageGeneratingLabel.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function ImageGeneratingLabel() {
  return /* @__PURE__ */ jsxs("span", {
    "data-testid": "ImageGeneratingLabel",
    role: "status",
    className: "flex items-center gap-2 text-sm text-muted-foreground",
    children: [
      /* @__PURE__ */ jsx(DecorativeSpinner, {}),
      "Generating image"
    ]
  });
}

export { ImageGeneratingLabel };
