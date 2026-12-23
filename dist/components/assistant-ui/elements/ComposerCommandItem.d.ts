import type { JSX } from "react";
import { type ComponentProps } from "react";
import type { IComposerCommand } from "./composer/types.js";
export declare function ComposerCommandItem({ command, active, ...props }: IComposerCommandItemProps): JSX.Element;
interface IComposerCommandItemProps extends Omit<ComponentProps<"button">, "children"> {
    command: IComposerCommand;
    active: boolean;
}
export {};
