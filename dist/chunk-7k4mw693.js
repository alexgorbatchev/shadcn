import {
  Bubble2,
  BubbleContent2
} from "./chunk-tn5xkfd5.js";

// src/components/assistant-ui/elements/UserBubble.tsx
import { jsx } from "react/jsx-runtime";
function UserBubble({ children, ...props }) {
  return /* @__PURE__ */ jsx(Bubble2, {
    "data-testid": "UserBubble",
    variant: "secondary",
    align: "end",
    ...props,
    children: /* @__PURE__ */ jsx(BubbleContent2, {
      children
    })
  });
}

export { UserBubble };
