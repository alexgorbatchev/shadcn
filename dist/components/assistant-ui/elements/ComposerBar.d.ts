import type { JSX } from "react";
import { type ComponentProps } from "react";
export declare function ComposerBar({ dragActive, ...props }: IComposerBarProps): JSX.Element;
interface IComposerBarProps extends Omit<ComponentProps<"div">, "className" | "style"> {
    dragActive?: boolean;
}
export {};
