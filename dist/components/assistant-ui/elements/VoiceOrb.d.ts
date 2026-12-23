export type VoiceOrbState = "idle" | "connecting" | "listening" | "speaking" | "muted";
export type VoiceOrbVariant = "default" | "primary" | "success" | "warning";
export type VoiceOrbProps = {
    state?: VoiceOrbState;
    volume?: number;
    variant?: VoiceOrbVariant;
};
export declare const VoiceOrb: import("react").MemoExoticComponent<({ state, volume, variant }: VoiceOrbProps) => import("react").JSX.Element>;
