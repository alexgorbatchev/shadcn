import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  field
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/ReadOnlySegments.tsx
import { CheckIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function ReadOnlySegments({ segments, value, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-testid": "ReadOnlySegments",
    role: "group",
    className: cn2(field, "flex min-h-control items-stretch gap-0.5 rounded-sm p-0.5"),
    ...props,
    children: segments.map((segment) => /* @__PURE__ */ jsxs("span", {
      className: cn2("flex min-w-0 flex-1 items-center justify-center gap-1.5 px-control-x text-sm font-medium", segment.value === value ? "rounded-sm bg-secondary text-foreground" : "text-muted-foreground"),
      children: [
        segment.value === value && /* @__PURE__ */ jsx(CheckIcon, {
          "aria-hidden": "true",
          className: "size-3.5 shrink-0"
        }),
        /* @__PURE__ */ jsx("span", {
          className: "truncate",
          "aria-current": segment.value === value ? "true" : undefined,
          children: segment.label
        })
      ]
    }, segment.value))
  });
}

export { ReadOnlySegments };
