import {
  ContextDisplayRoot3
} from "./chunk-js1p270f.js";
import {
  ContextDisplayTrigger2
} from "./chunk-j6hn48ne.js";
import {
  ContextDisplayContent2
} from "./chunk-78e164rp.js";
import {
  ContextDisplayValue2
} from "./chunk-r9cry13c.js";

// src/components/assistant-ui/elements/ContextDisplayText.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function ContextDisplayText2({ side, ...props }) {
  return /* @__PURE__ */ jsxs(ContextDisplayRoot3, {
    ...props,
    children: [
      /* @__PURE__ */ jsx(ContextDisplayTrigger2, {
        "aria-label": "Context usage",
        children: /* @__PURE__ */ jsx(ContextDisplayValue2, {
          variant: "text"
        })
      }),
      /* @__PURE__ */ jsx(ContextDisplayContent2, {
        side
      })
    ]
  });
}

export { ContextDisplayText2 };
