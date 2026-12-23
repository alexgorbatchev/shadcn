import {
  MermaidZoom2
} from "./chunk-yaykzhek.js";
import {
  MermaidDiagram3
} from "./chunk-9rcht6ba.js";

// src/components/assistant-ui/native/MermaidDiagram.tsx
import { memo } from "react";
import { useAuiState } from "@assistant-ui/react";
import { jsx } from "react/jsx-runtime";
var MermaidDiagram2 = Object.assign(memo(function MermaidDiagram({
  code,
  node: _node,
  components: _components,
  language: _language
}) {
  const isStreaming = useAuiState((s) => s.optional.part?.status.type === "running");
  return /* @__PURE__ */ jsx(MermaidDiagram3, {
    code,
    streaming: isStreaming
  });
}), { Zoom: MermaidZoom2 });
MermaidDiagram2.displayName = "MermaidDiagram";

export { MermaidDiagram2 };
