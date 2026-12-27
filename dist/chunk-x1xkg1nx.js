import {
  ContextDisplayRoot2
} from "./chunk-xmfezz67.js";
import {
  ContextDisplayTrigger2
} from "./chunk-sp9rfqgp.js";
import {
  ContextDisplayContent2
} from "./chunk-vqvcehqc.js";
import {
  ContextDisplayValue2
} from "./chunk-vnbch4vd.js";

// src/components/assistant-ui/native/ContextDisplayText.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function ContextDisplayText3({ side, ...props }) {
  return /* @__PURE__ */ jsxs(ContextDisplayRoot2, {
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

export { ContextDisplayText3 };
