import {
  cn2
} from "./chunk-sz57pn6b.js";

// src/components/ItemShortcut.tsx
import { jsx } from "react/jsx-runtime";
function ItemShortcut({ density, className, children, ...props }) {
  return /* @__PURE__ */ jsx("span", {
    "data-density": density,
    className: cn2("ms-auto shrink-0 ps-4 whitespace-nowrap text-muted-foreground [text-box:trim-both_cap_alphabetic]", "group-focus/menu-item:[&_[data-slot=kbd]]:border-input group-focus/menu-item:[&_[data-slot=kbd]]:bg-popover", "group-focus/menu-item:text-accent-foreground group-data-[selected=true]/command-item:text-foreground", className),
    ...props,
    children: /* @__PURE__ */ jsx("span", {
      className: "text-xs",
      children
    })
  });
}

export { ItemShortcut };
