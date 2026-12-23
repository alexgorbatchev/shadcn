import type { ComponentProps, ReactElement } from "react";
export interface IModelSelectorTriggerProps extends Omit<ComponentProps<"button">, "className" | "style"> {
    variant?: "outline" | "ghost" | "muted";
    size?: "default" | "sm" | "lg";
}
export declare function ModelSelectorTrigger({ variant, size, children, onKeyDown, ...props }: IModelSelectorTriggerProps): ReactElement;
