import type { JSX } from "react";
import { type ComponentProps } from "react";
export declare function ComposerVoice({ recording, seconds, audioLevels, ...props }: IComposerVoiceProps): JSX.Element;
interface IComposerVoiceProps extends Omit<Omit<ComponentProps<"div">, "children">, "className" | "style"> {
    recording: boolean;
    seconds: number;
    audioLevels?: readonly number[];
}
export {};
