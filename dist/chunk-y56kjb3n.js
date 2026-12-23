import {
  cn2
} from "./chunk-en44w1pn.js";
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
    className: cn2("flex min-w-0 items-center gap-2 text-sm leading-snug font-medium wrap-break-word select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50 control-text-trim", className),
    ...props,
    children: wrapControlText(children, { onlyWithSiblingElement: true })
  });
}

export { Label2 };
