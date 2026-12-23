import type { JSX } from "react";
import type { ComponentProps } from "react";
export interface IComputerStep {
    id: string;
    action: string;
    target: string;
    x: number;
    y: number;
}
export declare function ComputerUse({ url, steps, activeIndex, children, ...props }: IComputerUseProps): JSX.Element;
interface IComputerUseProps extends Omit<Omit<ComponentProps<"div">, "url" | "steps" | "activeIndex" | "children">, "className" | "style"> {
    url: string;
    steps: readonly IComputerStep[];
    activeIndex: number;
    children: React.ReactNode;
}
export {};
