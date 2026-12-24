import {
  ContextDisplayRoot2
} from "./chunk-78f24r8h.js";
import {
  ContextDisplayTrigger2
} from "./chunk-13n87r28.js";
import {
  ContextDisplayContent2
} from "./chunk-8gvcgwwd.js";
import {
  ContextDisplayValue2
} from "./chunk-pt7nssz9.js";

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
