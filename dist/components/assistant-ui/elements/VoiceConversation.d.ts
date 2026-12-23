import type { JSX } from "react";
import type { IConversationTurn } from "./types.js";
type VoiceConversationProps = Omit<ComponentProps<"div">, "children" | "mode" | "amplitude" | "transcript" | "muted" | "onToggleMute" | "onInterrupt" | "onEnd"> & {
    mode: VoiceMode;
    amplitude: number;
    transcript: readonly IVoiceTurn[];
    muted?: boolean;
    onToggleMute?: () => void;
    onInterrupt?: () => void;
    onEnd?: () => void;
};
import type { ComponentProps } from "react";
export type VoiceMode = "connecting" | "listening" | "thinking" | "speaking";
export type IVoiceTurn = IConversationTurn;
export declare function VoiceConversation({ mode, amplitude, transcript, muted, onToggleMute, onInterrupt, onEnd, className, ...props }: VoiceConversationProps): JSX.Element;
export {};
