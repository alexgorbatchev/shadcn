import {
  cn2
} from "./chunk-en44w1pn.js";

// src/components/Skeleton.tsx
import { cva } from "class-variance-authority";
import { jsx } from "react/jsx-runtime";
var skeletonVariants = cva("animate-pulse rounded-md bg-muted motion-reduce:animate-none", {
  variants: {
    size: {
      line: "h-4 w-full",
      xs: "h-10 w-full",
      sm: "h-12 w-full",
      md: "h-16 w-full",
      lg: "h-24 w-full",
      xl: "h-32 w-full",
      "2xl": "h-64 w-full"
    }
  }
});
function Skeleton2({ density, className, size, ...props }) {
  const isNamed = props["aria-label"] !== undefined || props["aria-labelledby"] !== undefined;
  return /* @__PURE__ */ jsx("div", {
    "data-density": density,
    "data-slot": "skeleton",
    role: isNamed ? "status" : undefined,
    className: cn2(skeletonVariants({ size }), className),
    ...props
  });
}

export { Skeleton2 };
