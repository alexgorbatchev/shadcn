import type { JSX } from "react";
import { type ComponentProps } from "react";
export declare function ComposerModelTrigger({ model, open, ...props }: IComposerModelTriggerProps): JSX.Element;
interface IComposerModelTriggerProps extends Omit<Omit<ComponentProps<"button">, "children">, "className" | "style"> {
    model: string;
    open: boolean;
}
export {};
