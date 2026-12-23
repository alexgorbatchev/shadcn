import type { JSX } from "react";
import { type ComponentProps } from "react";
import type { IComposerPerson } from "./composer/types.js";
export declare function ComposerPersonItem({ person, active, ...props }: IComposerPersonItemProps): JSX.Element;
interface IComposerPersonItemProps extends Omit<ComponentProps<"button">, "children"> {
    person: IComposerPerson;
    active: boolean;
}
export {};
