import {
  VoiceOrb3
} from "./chunk-1wdr4nxv.js";
import {
  deriveVoiceOrbState
} from "./chunk-vygzdvrk.js";

// src/components/assistant-ui/native/VoiceOrb.tsx
import { useVoiceState, useVoiceVolume } from "@assistant-ui/react";
import { memo } from "react";
import { jsx } from "react/jsx-runtime";
var VoiceOrb2 = memo(function VoiceOrb({ state: stateProp, ...rest }) {
  const voiceState = useVoiceState();
  const volume = useVoiceVolume();
  const state = stateProp ?? deriveVoiceOrbState(voiceState);
  return /* @__PURE__ */ jsx(VoiceOrb3, {
    state,
    volume,
    ...rest
  });
});

export { VoiceOrb2 };
