import { type ReactElement, type ReactNode } from "react";
interface ISwapLabelProps {
    active: 0 | 1;
    children: [ReactNode, ReactNode];
}
export declare function SwapLabel({ active, children }: ISwapLabelProps): ReactElement;
export {};
