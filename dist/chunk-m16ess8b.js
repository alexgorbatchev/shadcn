import {
  cn2
} from "./chunk-en44w1pn.js";
import {
  Badge2
} from "./chunk-20a3wkm0.js";

// src/components/assistant-ui/elements/DiffViewerStats.tsx
import { jsxs } from "react/jsx-runtime";
function DiffViewerStats2({ additions, deletions, className, ...props }) {
  return /* @__PURE__ */ jsxs("span", {
    "data-testid": "DiffViewerStats",
    "data-slot": "diff-viewer-stats",
    className: cn2("flex shrink-0 gap-1.5 tabular-nums", className),
    ...props,
    children: [
      /* @__PURE__ */ jsxs(Badge2, {
        variant: "success",
        "aria-label": String(additions) + " additions",
        children: [
          "+",
          additions
        ]
      }),
      /* @__PURE__ */ jsxs(Badge2, {
        variant: "destructive",
        "aria-label": String(deletions) + " deletions",
        children: [
          "−",
          deletions
        ]
      })
    ]
  });
}

export { DiffViewerStats2 };
