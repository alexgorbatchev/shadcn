import {
  cn2
} from "./chunk-en44w1pn.js";
import {
  deriveVoiceOrbState
} from "./chunk-vygzdvrk.js";

// src/components/assistant-ui/native/VoiceStatusDot.tsx
import { useVoiceState } from "@assistant-ui/react";
import { jsx } from "react/jsx-runtime";
function VoiceStatusDot2() {
  const voiceState = useVoiceState();
  const state = deriveVoiceOrbState(voiceState);
  return /* @__PURE__ */ jsx("span", {
    "data-testid": "VoiceStatusDot",
    role: "status",
    "aria-label": `Voice ${state}`,
    className: cn2("aui-voice-status-dot size-2.5 shrink-0 rounded-full transition-all duration-300", state === "idle" && "bg-muted-foreground", state === "connecting" && "animate-pulse bg-warning", state === "listening" && "bg-success", state === "speaking" && "bg-success", state === "muted" && "bg-destructive")
  });
}

export { VoiceStatusDot2 };
