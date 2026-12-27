import {
  ContextDisplayRoot3
} from "./chunk-1mx0x5ab.js";
import {
  ContextDisplayTrigger2
} from "./chunk-sp9rfqgp.js";
import {
  ContextDisplayContent2
} from "./chunk-vqvcehqc.js";
import {
  ContextDisplayValue2
} from "./chunk-3qv43hdz.js";

// src/components/assistant-ui/elements/ContextDisplayRing.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function ContextDisplayRing2({ side, ...props }) {
  return /* @__PURE__ */ jsxs(ContextDisplayRoot3, {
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

export { ContextDisplayRing2 };
