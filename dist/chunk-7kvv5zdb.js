import {
  TooltipIconButton2
} from "./chunk-cbx23g3e.js";

// src/components/assistant-ui/native/VoiceMuteButton.tsx
import { useVoiceControls, useVoiceState } from "@assistant-ui/react";
import { MicIcon, MicOffIcon } from "lucide-react";
import { jsx } from "react/jsx-runtime";
function VoiceMuteButton2() {
  const voiceState = useVoiceState();
  const { mute, unmute } = useVoiceControls();
  const isMuted = voiceState?.isMuted ?? false;
  return /* @__PURE__ */ jsx(TooltipIconButton2, {
    tooltip: isMuted ? "Unmute" : "Mute",
    disabled: voiceState === undefined || voiceState.status.type === "ended",
    onClick: () => isMuted ? unmute() : mute(),
    children: isMuted ? /* @__PURE__ */ jsx(MicOffIcon, {
      "aria-hidden": "true",
      className: "size-4 shrink-0"
    }) : /* @__PURE__ */ jsx(MicIcon, {
      "aria-hidden": "true",
      className: "size-4 shrink-0"
    })
  });
}

export { VoiceMuteButton2 };
