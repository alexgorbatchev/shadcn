import { useVoiceState } from "@assistant-ui/react";
import type { JSX } from "react";

import type { VoiceOrbState } from "../../../../../assistant-ui/elements/VoiceOrb.js";
import { deriveVoiceOrbState } from "../../../../../assistant-ui/utils/deriveVoiceOrbState.js";

const STATE_LABELS: Record<VoiceOrbState, string> = {
  idle: "Idle",
  connecting: "Connecting",
  listening: "Listening",
  speaking: "Speaking",
  muted: "Muted",
};

interface IVoiceStateLabelProps {
  state?: VoiceOrbState;
}

export function VoiceStateLabel({ state: explicitState }: IVoiceStateLabelProps): JSX.Element {
  const voice = useVoiceState();
  return <span aria-hidden="true">{STATE_LABELS[explicitState ?? deriveVoiceOrbState(voice)]}</span>;
}
