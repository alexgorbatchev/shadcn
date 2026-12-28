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

// src/components/assistant-ui/elements/ContextDisplayPreset.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function ContextDisplayPreset({
  root: Root = ContextDisplayRoot3,
  variant,
  side,
  ...props
}) {
  return /* @__PURE__ */ jsxs(Root, {
    ...props,
    children: [
      /* @__PURE__ */ jsx(ContextDisplayTrigger2, {
        "aria-label": "Context usage",
        children: /* @__PURE__ */ jsx(ContextDisplayValue2, {
          variant
        })
      }),
      /* @__PURE__ */ jsx(ContextDisplayContent2, {
        side
      })
    ]
  });
}

export { ContextDisplayPreset };
