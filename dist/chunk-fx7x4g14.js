import {
  ContextDisplayRoot3
} from "./chunk-9d21nggv.js";
import {
  ContextDisplayTrigger2
} from "./chunk-pm3ka3k3.js";
import {
  ContextDisplayContent2
} from "./chunk-hht0wat5.js";
import {
  ContextDisplayValue2
} from "./chunk-eaj4z2hm.js";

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
