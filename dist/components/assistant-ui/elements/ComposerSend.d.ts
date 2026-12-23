import type { JSX } from "react";
import { type ComponentProps } from "react";
export declare function ComposerSend({ streaming, idle, ...props }: IComposerSendProps): JSX.Element;
interface IComposerSendProps extends Omit<Omit<ComponentProps<"button">, "children">, "className" | "style"> {
    streaming: boolean;
    idle: boolean;
}
export {};
