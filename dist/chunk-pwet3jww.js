import {
  IconSlot2
} from "./chunk-fsemjvmp.js";

// src/components/assistant-ui/elements/QueryChip.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function QueryChip({ icon, children }) {
  return /* @__PURE__ */ jsxs("span", {
    "data-testid": "QueryChip",
    className: "inline-flex w-fit max-w-full items-start gap-1.5 rounded-sm bg-secondary px-3 py-1.5 text-sm text-muted-foreground",
    children: [
      /* @__PURE__ */ jsx(IconSlot2, {
        children: icon
      }),
      /* @__PURE__ */ jsx("span", {
        className: "min-w-0 wrap-anywhere",
        children
      })
    ]
  });
}

export { QueryChip };
