import {
  ContextDisplayRoot3
} from "./chunk-c81616x8.js";

// src/components/assistant-ui/native/ContextDisplayRuntimeRoot.tsx
import { useAuiState } from "@assistant-ui/react";
import { useThreadTokenUsage } from "@assistant-ui/ai-sdk";
import { jsx } from "react/jsx-runtime";
function ContextDisplayRuntimeRoot2(props) {
  const usage = useThreadTokenUsage();
  const threadId = useAuiState((state) => state.threadListItem.id);
  return /* @__PURE__ */ jsx(ContextDisplayRoot3, {
    ...props,
    usage,
    resetKey: threadId
  });
}

export { ContextDisplayRuntimeRoot2 };
