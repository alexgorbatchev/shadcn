import {
  cn2
} from "./chunk-sz57pn6b.js";

// src/components/assistant-ui/elements/RowIcon.tsx
import { jsx } from "react/jsx-runtime";
var TEXT_CLASSES = { inherit: "", sm: "text-sm", base: "text-base", lg: "text-lg" };
function RowIcon({ text = "inherit", className, children, ...props }) {
  return /* @__PURE__ */ jsx("span", {
    "data-testid": "RowIcon",
    "data-slot": "row-icon",
    className: cn2("inline-flex h-[1lh] w-4 shrink-0 items-center justify-center before:w-0 before:whitespace-pre before:content-['_'] [&_svg]:shrink-0", TEXT_CLASSES[text], className),
    ...props,
    children
  });
}

export { RowIcon };
