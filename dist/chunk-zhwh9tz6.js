import {
  ContextDisplayRoot2
} from "./chunk-056z8fc3.js";
import {
  ContextDisplayTrigger2
} from "./chunk-hzrhhjjy.js";
import {
  ContextDisplayContent2
} from "./chunk-vneyvqxe.js";
import {
  ContextDisplayValue2
} from "./chunk-qxt0fx4f.js";

// src/components/assistant-ui/native/ContextDisplayBar.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function ContextDisplayBar3({ side, ...props }) {
  return /* @__PURE__ */ jsxs(ContextDisplayRoot2, {
    ...props,
    children: [
      /* @__PURE__ */ jsx(ContextDisplayTrigger2, {
        "aria-label": "Context usage",
        children: /* @__PURE__ */ jsx(ContextDisplayValue2, {
          variant: "bar"
        })
      }),
      /* @__PURE__ */ jsx(ContextDisplayContent2, {
        side
      })
    ]
  });
}

export { ContextDisplayBar3 };
