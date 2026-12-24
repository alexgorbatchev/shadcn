import {
  Kbd2
} from "./chunk-sxtd0s9r.js";
import {
  Button2
} from "./chunk-j96rq7kq.js";

// src/components/assistant-ui/elements/ComposerMenuItem.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function ComposerMenuItem2({
  active = false,
  shortcut,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxs(Button2, {
    "data-testid": "ComposerMenuItem",
    type: "button",
    "data-slot": "composer-menu-item",
    "data-active": active || undefined,
    "aria-current": active || undefined,
    variant: "ghost",
    align: "start",
    fullWidth: true,
    ...props,
    children: [
      children,
      shortcut && /* @__PURE__ */ jsx(Kbd2, {
        "aria-hidden": "true",
        children: shortcut
      })
    ]
  });
}

export { ComposerMenuItem2 };
