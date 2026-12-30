import {
  cn2
} from "./chunk-0crpymmr.js";
import {
  ShimmerLabel2
} from "./chunk-wteyag0x.js";
import {
  mono
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/ThinkingIndicator.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function ThinkingIndicator2({ label, elapsed, className, ...props }) {
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "ThinkingIndicator",
    "data-slot": "thinking-indicator",
    className: cn2(cn2("text-muted-foreground flex items-start gap-2 text-sm"), className),
    ...props,
    children: [
      /* @__PURE__ */ jsx("span", {
        "aria-hidden": true,
        className: "flex h-[1lh] w-[1em] shrink-0 items-center justify-center",
        children: /* @__PURE__ */ jsx("span", {
          className: "size-1.5 animate-pulse rounded-full bg-primary motion-reduce:animate-none"
        })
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
