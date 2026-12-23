import type { ComponentProps, JSX } from "react";
import type { IComposerUsage } from "./composer/types.js";
interface IComposerContextProps extends Omit<ComponentProps<"span">, "children" | "className" | "style"> {
    usage: IComposerUsage;
}
export declare function ComposerContext({ usage, ...props }: IComposerContextProps): JSX.Element;
export {};
