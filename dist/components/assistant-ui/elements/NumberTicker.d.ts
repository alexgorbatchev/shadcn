import type { JSX } from "react";
type NumberTickerProps = Omit<ComponentProps<"div">, "children" | "value" | "label"> & {
    value: number;
    label: string;
};
import type { ComponentProps } from "react";
export declare function NumberTicker({ value, label, className, ...props }: NumberTickerProps): JSX.Element;
export {};
