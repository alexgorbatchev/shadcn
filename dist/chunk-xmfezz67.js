import {
  ContextDisplayRoot3
} from "./chunk-1mx0x5ab.js";
import {
  ContextDisplayRuntimeRoot2
} from "./chunk-vj5dy3z4.js";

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
