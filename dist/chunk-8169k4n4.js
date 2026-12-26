import {
  Button2
} from "./chunk-s38pbnez.js";

// src/components/assistant-ui/native/VoiceConnectButton.tsx
import { useAuiState, useVoiceControls } from "@assistant-ui/react";
import { PhoneIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function VoiceConnectButton2() {
  const { connect } = useVoiceControls();
  const runOwnsThread = useAuiState((s) => s.thread.isRunning || s.thread.messages.at(-1)?.status?.type === "requires-action");
  return /* @__PURE__ */ jsxs(Button2, {
    variant: "default",
    disabled: runOwnsThread,
    onClick: () => connect(),
    children: [
      /* @__PURE__ */ jsx(PhoneIcon, {
        "data-icon": "inline-start",
        "aria-hidden": "true"
      }),
      " Connect"
    ]
  });
}

export { VoiceConnectButton2 };
