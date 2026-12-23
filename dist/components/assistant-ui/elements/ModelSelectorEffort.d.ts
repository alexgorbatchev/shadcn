import type { ComponentProps, ReactElement, ReactNode } from "react";
export interface IModelSelectorEffortProps extends Omit<ComponentProps<"div">, "className" | "style"> {
    label?: ReactNode;
}
export declare function ModelSelectorEffort({ label, onKeyDown, ...props }: IModelSelectorEffortProps): ReactElement | null;
