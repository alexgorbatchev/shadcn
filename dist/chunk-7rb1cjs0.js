import {
  Empty2,
  EmptyHeader2,
  EmptyTitle2,
  EmptyDescription2,
  EmptyContent2
} from "./chunk-1n9ja3gc.js";

// src/components/EmptyState.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function EmptyState3({ title, description, children }) {
  return /* @__PURE__ */ jsxs(Empty2, {
    children: [
      /* @__PURE__ */ jsxs(EmptyHeader2, {
        children: [
          /* @__PURE__ */ jsx(EmptyTitle2, {
            children: title
          }),
          /* @__PURE__ */ jsx(EmptyDescription2, {
            children: description
          })
        ]
      }),
      children && /* @__PURE__ */ jsx(EmptyContent2, {
        children
      })
    ]
  });
}

export { EmptyState3 };
