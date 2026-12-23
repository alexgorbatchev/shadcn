import {
  Button2
} from "./chunk-4je1rgy2.js";

// src/components/assistant-ui/elements/ComposerSend.tsx
import { ArrowUpIcon, SquareIcon } from "lucide-react";
import { jsx } from "react/jsx-runtime";
function ComposerSend2({ streaming, idle, ...props }) {
  return /* @__PURE__ */ jsx(Button2, {
    "data-testid": "ComposerSend",
    type: "button",
    "aria-label": streaming ? "Stop generating" : "Send message",
    "data-slot": "composer-send",
    variant: "default",
    ...props,
    disabled: props.disabled || idle && !streaming,
    size: "icon",
    children: streaming ? /* @__PURE__ */ jsx(SquareIcon, {
      "aria-hidden": "true",
      "data-icon": "inline-start"
    }) : /* @__PURE__ */ jsx(ArrowUpIcon, {
      "aria-hidden": "true",
      "data-icon": "inline-start"
    })
  });
}

export { ComposerSend2 };
