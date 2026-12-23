import { type ComponentPropsWithoutRef } from "react";
interface IComposerMenuProps extends Omit<ComponentPropsWithoutRef<"div">, "className" | "style"> {
    open: boolean;
    align?: "start" | "end";
}
export declare const ComposerMenu: import("react").ForwardRefExoticComponent<IComposerMenuProps & import("react").RefAttributes<HTMLDivElement>>;
export {};
