import {
  cn2
} from "./chunk-sz57pn6b.js";

// src/components/assistant-ui/elements/ShimmerLabel.tsx
import { jsx } from "react/jsx-runtime";
function ShimmerLabel2({ active = true, ...props }) {
  return /* @__PURE__ */ jsx("span", {
    "data-testid": "ShimmerLabel",
    className: cn2("relative inline-block text-muted-foreground", active && "shimmer motion-reduce:animate-none"),
    ...props
  });
}

export { ShimmerLabel2 };
