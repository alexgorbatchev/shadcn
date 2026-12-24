import {
  Resizable2,
  ResizablePanel2,
  ResizableHandle2
} from "./chunk-bhfkk5h5.js";
import {
  Thread2
} from "./chunk-5xsq3rg8.js";

// src/components/assistant-ui/native/AssistantSidebar.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function AssistantSidebar2({ children }) {
  return /* @__PURE__ */ jsxs(Resizable2, {
    orientation: "horizontal",
    children: [
      /* @__PURE__ */ jsx(ResizablePanel2, {
        children
      }),
      /* @__PURE__ */ jsx(ResizableHandle2, {}),
      /* @__PURE__ */ jsx(ResizablePanel2, {
        children: /* @__PURE__ */ jsx(Thread2, {})
      })
    ]
  });
}

export { AssistantSidebar2 };
