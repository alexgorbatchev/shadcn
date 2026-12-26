import {
  VoiceConversation3
} from "./chunk-5fvb6zwf.js";

// src/components/assistant-ui/native/VoiceConversation.tsx
import { useVoiceControls, useVoiceState as useVoiceState2, useVoiceVolume } from "@assistant-ui/react";

// src/components/assistant-ui/hooks/useVoiceTranscript.ts
import { useAuiState, useVoiceState } from "@assistant-ui/react";
import { useMemo, useState } from "react";
var toIVoiceTurn = (message) => ({
  id: message.id,
  role: message.role === "user" ? "user" : "assistant",
  text: message.content.filter((part) => part.type === "text").map((part) => part.text).join("")
});
var useVoiceTranscript2 = () => {
  const voice = useVoiceState();
  const active = voice !== undefined && voice.status.type !== "ended";
  const messages = useAuiState((s) => s.thread.messages);
  const [session, setSession] = useState({ active, start: messages.length });
  if (session.active !== active || !active && session.start !== messages.length) {
    setSession({ active, start: active ? session.start : messages.length });
  }
  const start = active ? session.start : messages.length;
  return useMemo(() => messages.slice(start).filter((message) => message.metadata.modality === "voice").map(toIVoiceTurn), [messages, start]);
};

// src/components/assistant-ui/native/VoiceConversation.tsx
import { jsx } from "react/jsx-runtime";
var deriveVoiceMode = (voice) => {
  if (voice === undefined || voice.status.type === "ended")
    return;
  if (voice.status.type === "starting")
    return "connecting";
  return voice.mode;
};
function VoiceConversation2() {
  const voice = useVoiceState2();
  const amplitude = useVoiceVolume();
  const transcript = useVoiceTranscript2();
  const { mute, unmute, disconnect } = useVoiceControls();
  const mode = deriveVoiceMode(voice);
  if (mode === undefined || voice === undefined)
    return null;
  return /* @__PURE__ */ jsx(VoiceConversation3, {
    mode,
    amplitude,
    transcript: transcript.slice(-2),
    muted: voice.isMuted,
    onToggleMute: voice.isMuted ? unmute : mute,
    onEnd: disconnect
  });
}

export { useVoiceTranscript2, VoiceConversation2 };
