import type { JSX } from "react";
type SpeakerIdentityProps = Omit<ComponentProps<"div">, "children" | "turns"> & {
    turns: readonly ISpeakerTurn[];
};
import type { ComponentProps } from "react";
export type SpeakerKind = "user" | "agent" | "subagent" | "tool";
export interface ISpeakerTurn {
    id: string;
    kind: SpeakerKind;
    name: string;
    detail?: string;
    text: string;
}
export declare function SpeakerIdentity({ turns, className, ...props }: SpeakerIdentityProps): JSX.Element;
export {};
