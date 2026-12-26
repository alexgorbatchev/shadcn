import type { JSX, ReactNode } from "react";
interface IFracProps {
    over: ReactNode;
    under: ReactNode;
    /** Use the smaller math fraction when it sits within a line of text. */
    inline?: boolean;
}
export declare function Frac({ over, under, inline }: IFracProps): JSX.Element;
export {};
