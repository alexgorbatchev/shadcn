import {
  ContextDisplayRoot3
} from "./chunk-99gpjn3f.js";
import {
  ContextDisplayTrigger2
} from "./chunk-ghj1f2s3.js";
import {
  ContextDisplayContent2
} from "./chunk-cs0mpvg5.js";
import {
  ContextDisplayValue2
} from "./chunk-pay89xgb.js";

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
