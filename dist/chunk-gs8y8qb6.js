import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  paper
} from "./chunk-4yssm9ne.js";

// src/components/assistant-ui/elements/TypingIndicator.tsx
import { jsx } from "react/jsx-runtime";
var DOT_DELAYS = ["[animation-delay:-0.32s]", "[animation-delay:-0.16s]", "[animation-delay:0s]"];
function TypingIndicator2({ variant = "bubble", className, ...props }) {
  const dots = DOT_DELAYS.map((delay) => /* @__PURE__ */ jsx("span", {
    "aria-hidden": true,
    className: cn2("size-1.5 animate-pulse bg-muted-foreground rounded-full motion-reduce:animate-none [animation-duration:1.1s]", delay)
  }, delay));
  if (variant === "bare") {
    return /* @__PURE__ */ jsx("div", {
      "data-testid": "TypingIndicator",
      "data-slot": "typing-indicator",
      "data-variant": "bare",
      role: "status",
      "aria-label": "Assistant is typing",
      className: cn2(cn2("flex gap-1"), className),
      ...props,
      children: dots
    });
  }
  return /* @__PURE__ */ jsx("div", {
    "data-testid": "TypingIndicator",
    "data-slot": "typing-indicator",
    "data-variant": "bubble",
    className: cn2(cn2(paper, "w-fit rounded-md px-3 py-2.5"), className),
    ...props,
    children: /* @__PURE__ */ jsx("div", {
      role: "status",
      "aria-label": "Assistant is typing",
      className: "flex gap-1",
      children: dots
    })
  });
}

export { TypingIndicator2 };
