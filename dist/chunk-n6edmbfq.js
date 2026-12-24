import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  wrapControlText
} from "./chunk-311evavt.js";

// src/components/Label.tsx
import { jsx } from "react/jsx-runtime";
"use client";
function Label2({ density, className, children, ...props }) {
  return /* @__PURE__ */ jsx("label", {
    "data-density": density,
    "data-slot": "label",
    className: cn2("flex min-w-0 items-center gap-2 has-[>:is([role=checkbox],[role=radio],[role=switch])]:items-baseline text-sm leading-snug font-medium wrap-break-word select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:text-muted-foreground peer-disabled:cursor-not-allowed peer-disabled:text-muted-foreground control-text-trim", className),
    ...props,
    children: wrapControlText(children, { onlyWithSiblingElement: true })
  });
}

export { Label2 };
