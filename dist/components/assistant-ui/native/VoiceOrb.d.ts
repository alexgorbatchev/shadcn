import type { ReactElement } from "react";
import { type VoiceOrbState, type VoiceOrbVariant } from "../elements/VoiceOrb.js";
export type VoiceOrbProps = {
    state?: VoiceOrbState;
    variant?: VoiceOrbVariant;
};
export declare const VoiceOrb: import("react").MemoExoticComponent<({ state: stateProp, ...rest }: VoiceOrbProps) => ReactElement>;
