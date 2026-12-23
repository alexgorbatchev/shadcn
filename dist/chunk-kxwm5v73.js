import {
  Button2
} from "./chunk-4je1rgy2.js";

// src/components/assistant-ui/elements/EmptyStateSuggestion.tsx
import { jsx } from "react/jsx-runtime";
function EmptyStateSuggestion2({ index = 0, ...props }) {
  return /* @__PURE__ */ jsx("li", {
    "data-testid": "EmptyStateSuggestion",
    className: "animate-in fade-in fill-mode-both duration-300 motion-reduce:animate-none",
    style: { animationDelay: `${Math.max(0, index) * 50}ms` },
    children: /* @__PURE__ */ jsx(Button2, {
      variant: "outline",
      ...props
    })
  });
}

export { EmptyStateSuggestion2 };
