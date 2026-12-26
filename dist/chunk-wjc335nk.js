import {
  Button2
} from "./chunk-s38pbnez.js";

// src/components/assistant-ui/elements/ComposerVoiceButton.tsx
import { MicIcon, SquareIcon } from "lucide-react";
import { jsx } from "react/jsx-runtime";
function ComposerVoiceButton2({ active, ...props }) {
  return /* @__PURE__ */ jsx(Button2, {
    "data-testid": "ComposerVoiceButton",
    type: "button",
    "aria-label": active ? "Stop recording" : "Start voice input",
    "data-slot": "composer-voice-button",
    variant: active ? "default" : "outline",
    ...props,
    size: "icon",
    children: active ? /* @__PURE__ */ jsx(SquareIcon, {
      "aria-hidden": "true"
    }) : /* @__PURE__ */ jsx(MicIcon, {
      "aria-hidden": "true"
    })
  });
}

export { ComposerVoiceButton2 };
