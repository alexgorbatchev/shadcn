import {
  cn2
} from "./chunk-en44w1pn.js";

// src/components/Separator.tsx
import { Separator as SeparatorPrimitive } from "@base-ui/react/separator";
import { jsx } from "react/jsx-runtime";
function Separator2({
  density,
  className,
  thickness = "default",
  orientation = "horizontal",
  ...props
}) {
  return /* @__PURE__ */ jsx(SeparatorPrimitive, {
    "data-density": density,
    "data-slot": "separator",
    orientation,
    className: (state) => cn2("shrink-0 bg-border data-[orientation=horizontal]:w-full data-[orientation=vertical]:self-stretch", thickness === "strong" ? "data-[orientation=horizontal]:h-0.5 data-[orientation=vertical]:w-0.5" : "data-[orientation=horizontal]:h-px data-[orientation=vertical]:w-px", typeof className === "function" ? className(state) : className),
    ...props
  });
}

export { Separator2 };
