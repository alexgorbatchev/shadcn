import {
  ContextDisplayRoot2
} from "./chunk-kfx71w45.js";
import {
  ContextDisplayTrigger2
} from "./chunk-watq3qtg.js";
import {
  ContextDisplayContent2
} from "./chunk-75hygd64.js";
import {
  ContextDisplayValue2
} from "./chunk-zm20mdkg.js";

// src/components/assistant-ui/native/ContextDisplayRing.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function ContextDisplayRing3({ side, ...props }) {
  return /* @__PURE__ */ jsxs(ContextDisplayRoot2, {
    ...props,
    children: [
      /* @__PURE__ */ jsx(ContextDisplayTrigger2, {
        "aria-label": "Context usage",
        children: /* @__PURE__ */ jsx(ContextDisplayValue2, {
          variant: "ring"
        })
      }),
      /* @__PURE__ */ jsx(ContextDisplayContent2, {
        side
      })
    ]
  });
}

export { ContextDisplayRing3 };
