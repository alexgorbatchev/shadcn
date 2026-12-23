import type { JSX } from "react";
import { type ComponentProps } from "react";
export declare function ComposerMenuItem({ active, shortcut, children, ...props }: IComposerMenuItemProps): JSX.Element;
interface IComposerMenuItemProps extends Omit<ComponentProps<"button">, "className" | "style"> {
    active?: boolean;
    shortcut?: string;
}
export {};
