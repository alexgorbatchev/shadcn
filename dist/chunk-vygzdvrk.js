// src/components/assistant-ui/utils/deriveVoiceOrbState.ts
function deriveVoiceOrbState(voiceState) {
  if (!voiceState)
    return "idle";
  if (voiceState.status.type === "starting")
    return "connecting";
  if (voiceState.status.type === "ended")
    return "idle";
  if (voiceState.isMuted)
    return "muted";
  if (voiceState.mode === "speaking")
    return "speaking";
  return "listening";
}

export { deriveVoiceOrbState };
