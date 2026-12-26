import {
  ContextDisplayRoot3
} from "./chunk-js1p270f.js";
import {
  ContextDisplayTrigger2
} from "./chunk-bb210se1.js";
import {
  ContextDisplayContent2
} from "./chunk-78e164rp.js";
import {
  ContextDisplayValue2
} from "./chunk-yge2z7jb.js";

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
