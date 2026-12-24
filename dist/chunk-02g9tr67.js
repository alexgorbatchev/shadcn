import {
  ContextDisplayRoot3
} from "./chunk-c81616x8.js";
import {
  ContextDisplayTrigger2
} from "./chunk-ch69143f.js";
import {
  ContextDisplayContent2
} from "./chunk-p8rphcaq.js";
import {
  ContextDisplayValue2
} from "./chunk-zm20mdkg.js";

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
