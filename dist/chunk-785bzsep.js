import {
  TooltipIconButton2
} from "./chunk-918wfphk.js";

// src/components/assistant-ui/native/VoiceDisconnectButton.tsx
import { useVoiceControls } from "@assistant-ui/react";
import { PhoneOffIcon } from "lucide-react";
import { jsx } from "react/jsx-runtime";
function VoiceDisconnectButton2() {
  const { disconnect } = useVoiceControls();
  return /* @__PURE__ */ jsx(TooltipIconButton2, {
    tooltip: "Disconnect",
    onClick: () => disconnect(),
    children: /* @__PURE__ */ jsx(PhoneOffIcon, {
      "aria-hidden": "true",
      className: "size-4 shrink-0"
    })
  });
}

export { VoiceDisconnectButton2 };
