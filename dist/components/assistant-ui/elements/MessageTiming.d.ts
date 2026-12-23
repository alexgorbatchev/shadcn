import type { JSX } from "react";
import type { ILabelValue } from "../../../options/types.js";
import type { ComponentProps } from "react";
export type ITimingStat = ILabelValue;
export declare function MessageTiming({ stats, streaming, className, ...props }: IMessageTimingProps): JSX.Element;
interface IMessageTimingProps extends Omit<ComponentProps<"dl">, "children" | "stats" | "streaming"> {
    stats: readonly ITimingStat[];
    streaming?: boolean;
}
export {};
