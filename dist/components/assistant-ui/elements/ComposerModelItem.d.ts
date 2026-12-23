import type { JSX } from "react";
import { type ComponentProps } from "react";
import type { IComposerModel } from "./composer/types.js";
export declare function ComposerModelItem({ entry, selected, ...props }: IComposerModelItemProps): JSX.Element;
interface IComposerModelItemProps extends Omit<ComponentProps<"button">, "children"> {
    entry: IComposerModel;
    selected: boolean;
}
export {};
