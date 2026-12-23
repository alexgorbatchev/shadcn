import {
  Button2
} from "./chunk-4je1rgy2.js";

// src/components/assistant-ui/elements/ComposerAttachButton.tsx
import { PlusIcon } from "lucide-react";
import { jsx } from "react/jsx-runtime";
function ComposerAttachButton2({ ...props }) {
  return /* @__PURE__ */ jsx(Button2, {
    "data-testid": "ComposerAttachButton",
    type: "button",
    "aria-label": "Add attachment",
    "data-slot": "composer-attach",
    variant: "ghost",
    ...props,
    disabled: props.disabled || !props.onClick,
    size: "icon",
    children: /* @__PURE__ */ jsx(PlusIcon, {
      "aria-hidden": "true",
      "data-icon": "inline-start"
    })
  });
}

export { ComposerAttachButton2 };
