import {
  cn2
} from "./chunk-0crpymmr.js";

// src/components/IconSlot.tsx
import { jsx } from "react/jsx-runtime";
var TEXT_CLASSES = {
  inherit: "",
  sm: "text-sm",
  base: "text-base",
  lg: "text-lg"
};
var LINE_CLASSES = {
  text: "h-[1lh] before:w-0 before:whitespace-pre before:content-['_']",
  cap: "h-[1cap]"
};
function IconSlot2({
  text = "inherit",
  line = "text",
  fit = false,
  pulse = false,
  density,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx("span", {
    "data-slot": "icon-slot",
    "data-density": density,
    "data-pulse": pulse ? "" : undefined,
    className: cn2("inline-flex shrink-0 items-center justify-center [&_svg]:shrink-0", LINE_CLASSES[line], line === "text" && !fit && "w-4", pulse && "animate-pulse motion-reduce:animate-none motion-reduce:opacity-50", TEXT_CLASSES[text], className),
    ...props
  });
}

export { IconSlot2 };
