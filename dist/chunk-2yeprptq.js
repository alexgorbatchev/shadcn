import {
  cn2
} from "./chunk-0crpymmr.js";

// src/components/image-viewer/FramedImage.tsx
import { cva } from "class-variance-authority";
import { jsx } from "react/jsx-runtime";
var framedImageVariants = cva("rounded-xs border border-media-edge object-contain", {
  variants: {
    size: {
      intrinsic: "h-auto max-h-[70vh] w-auto max-w-full self-start",
      fill: "block h-auto w-full",
      contain: "block h-auto max-h-full w-auto max-w-full"
    }
  },
  defaultVariants: { size: "intrinsic" }
});
function FramedImage2({ size, className, alt = "", ...props }) {
  return /* @__PURE__ */ jsx("img", {
    "data-slot": "framed-image",
    "data-size": size ?? "intrinsic",
    alt,
    className: cn2(framedImageVariants({ size }), className),
    ...props
  });
}

export { FramedImage2 };
