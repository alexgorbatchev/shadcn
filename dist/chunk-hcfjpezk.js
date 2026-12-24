import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  field
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/ReadOnlySegments.tsx
import { jsx } from "react/jsx-runtime";
function ReadOnlySegments({ segments, value, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-testid": "ReadOnlySegments",
    role: "group",
    className: cn2(field, "flex min-h-control items-stretch gap-0.5 rounded-sm p-0.5"),
    ...props,
    children: segments.map((segment) => /* @__PURE__ */ jsx("span", {
      "aria-current": segment.value === value ? "true" : undefined,
      className: cn2("min-w-0 flex-1 content-center truncate rounded-sm px-control-x text-center text-sm font-medium", segment.value === value ? "bg-background text-foreground" : "text-muted-foreground"),
      children: segment.label
    }, segment.value))
  });
}

export { ReadOnlySegments };
