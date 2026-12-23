import {
  cn2
} from "./chunk-en44w1pn.js";
import {
  ShimmerLabel2
} from "./chunk-228jkv3n.js";
import {
  mono
} from "./chunk-fgmcbtyt.js";

// src/components/assistant-ui/elements/ThinkingIndicator.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function ThinkingIndicator2({ label, elapsed, className, ...props }) {
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "ThinkingIndicator",
    "data-slot": "thinking-indicator",
    className: cn2(cn2("text-muted-foreground flex items-center gap-2.5 text-sm"), className),
    ...props,
    children: [
      /* @__PURE__ */ jsx("span", {
        "aria-hidden": true,
        className: "size-1.5 shrink-0 animate-pulse rounded-full bg-primary motion-reduce:animate-none bg-primary"
      }),
      /* @__PURE__ */ jsx(ShimmerLabel2, {
        children: label
      }, label),
      elapsed !== undefined && /* @__PURE__ */ jsx("span", {
        className: cn2(mono, "text-muted-foreground shrink-0 tabular-nums"),
        children: elapsed
      })
    ]
  });
}

export { ThinkingIndicator2 };
