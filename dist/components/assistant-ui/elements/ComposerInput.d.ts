import type { JSX } from "react";
import { type ComponentProps } from "react";
export declare function ComposerInput({ onSubmit, onKeyDown, ...props }: IComposerInputProps): JSX.Element;
interface IComposerInputProps extends Omit<Omit<ComponentProps<"input">, "onSubmit">, "className" | "style"> {
    onSubmit?: () => void;
}
export {};
