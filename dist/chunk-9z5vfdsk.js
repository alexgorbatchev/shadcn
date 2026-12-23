import {
  ContextDisplayRoot3
} from "./chunk-y1y0r6mf.js";
import {
  ContextDisplayRuntimeRoot2
} from "./chunk-gcfyrkw2.js";

// src/components/assistant-ui/native/ContextDisplayRoot.tsx
import { jsx } from "react/jsx-runtime";
function ContextDisplayRoot2({ usage, ...props }) {
  return usage !== undefined ? /* @__PURE__ */ jsx(ContextDisplayRoot3, {
    ...props,
    usage
  }) : /* @__PURE__ */ jsx(ContextDisplayRuntimeRoot2, {
    ...props
  });
}

export { ContextDisplayRoot2 };
