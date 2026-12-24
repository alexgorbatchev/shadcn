import {
  ShikiHighlighter2
} from "./chunk-v97rmvjk.js";

// src/components/assistant-ui/native/SyntaxHighlighter.tsx
import { useAuiState } from "@assistant-ui/react";
import { jsx } from "react/jsx-runtime";
function SyntaxHighlighter3({ node: _node, components: _components, ...props }) {
  const isStreaming = useAuiState((s) => s.optional.part?.status.type === "running");
  return /* @__PURE__ */ jsx(ShikiHighlighter2, {
    ...props,
    streaming: isStreaming
  });
}
SyntaxHighlighter3.displayName = "SyntaxHighlighter";

export { SyntaxHighlighter3 };
