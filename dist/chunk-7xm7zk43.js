import {
  ContextDisplayRoot2
} from "./chunk-nhtpqpcf.js";
import {
  ContextDisplayTrigger2
} from "./chunk-1jp1wxfk.js";
import {
  ContextDisplayContent2
} from "./chunk-81jgdhpc.js";
import {
  ContextDisplayValue2
} from "./chunk-qxt0fx4f.js";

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
