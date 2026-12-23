import type { JSX } from "react";
import type { ComponentProps } from "react";
export interface IMessageBranchesProps extends Omit<Omit<ComponentProps<"div">, "children">, "className" | "style"> {
    variants: readonly string[];
    index: number;
    onIndexChange: (index: number) => void;
}
export declare function MessageBranches({ variants, index, onIndexChange, ...props }: IMessageBranchesProps): JSX.Element;
