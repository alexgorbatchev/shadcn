import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  checkboxMarkClasses,
  radioMarkClasses
} from "./chunk-5kxcn1va.js";

// src/components/ChoiceMark.tsx
import { CheckIcon } from "lucide-react";
import { jsx } from "react/jsx-runtime";
function RadioDot() {
  return /* @__PURE__ */ jsx("span", {
    className: "size-2 rounded-full bg-current"
  });
}
function ChoiceMark({ kind, state, className, ...props }) {
  return /* @__PURE__ */ jsx("span", {
    "aria-hidden": "true",
    ...props,
    "data-checked": state.checked ? "" : undefined,
    "data-disabled": state.disabled ? "" : undefined,
    "data-readonly": state.readOnly ? "" : undefined,
    className: cn2(kind === "radio" ? radioMarkClasses : checkboxMarkClasses, className),
    children: state.checked && (kind === "radio" ? /* @__PURE__ */ jsx(RadioDot, {}) : /* @__PURE__ */ jsx(CheckIcon, {}))
  });
}

export { RadioDot, ChoiceMark };
