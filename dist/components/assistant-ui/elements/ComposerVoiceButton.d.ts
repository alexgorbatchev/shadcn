import type { JSX } from "react";
import { type ComponentProps } from "react";
export declare function ComposerVoiceButton({ active, ...props }: IComposerVoiceButtonProps): JSX.Element;
interface IComposerVoiceButtonProps extends Omit<Omit<ComponentProps<"button">, "children">, "className" | "style"> {
    active: boolean;
}
export {};
