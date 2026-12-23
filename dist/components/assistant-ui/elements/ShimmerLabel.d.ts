import type { ComponentProps, ReactElement } from "react";
interface IShimmerLabelProps extends Omit<ComponentProps<"span">, "className" | "style"> {
    active?: boolean;
}
export declare function ShimmerLabel({ active, ...props }: IShimmerLabelProps): ReactElement;
export {};
