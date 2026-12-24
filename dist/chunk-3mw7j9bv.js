import {
  Badge2
} from "./chunk-ytcgx7r8.js";

// src/components/assistant-ui/elements/DiffViewerFileBadge.tsx
import { jsx } from "react/jsx-runtime";
function DiffViewerFileBadge2({ filename, ...props }) {
  const extension = filename?.split(".").pop()?.toUpperCase();
  if (!extension)
    return null;
  return /* @__PURE__ */ jsx(Badge2, {
    "data-testid": "DiffViewerFileBadge",
    "data-slot": "diff-viewer-file-badge",
    variant: "outline",
    ...props,
    children: extension
  });
}

export { DiffViewerFileBadge2 };
