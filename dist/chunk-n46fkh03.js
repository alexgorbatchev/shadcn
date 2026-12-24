import {
  cn2
} from "./chunk-sz57pn6b.js";

// src/components/assistant-ui/elements/TriggerChevron.tsx
import { ChevronDownIcon, ChevronRightIcon } from "lucide-react";
import { jsx } from "react/jsx-runtime";
function TriggerChevron({ closed = "end" }) {
  const Glyph = closed === "end" ? ChevronRightIcon : ChevronDownIcon;
  return /* @__PURE__ */ jsx(Glyph, {
    "data-testid": "TriggerChevron",
    "data-slot": "trigger-chevron",
    "aria-hidden": "true",
    className: cn2("size-4 shrink-0 transition-transform motion-reduce:transition-none", closed === "end" ? "rtl:rotate-180 group-aria-expanded/trigger:rotate-90 rtl:group-aria-expanded/trigger:rotate-90" : "group-aria-expanded/trigger:rotate-180")
  });
}

export { TriggerChevron };
