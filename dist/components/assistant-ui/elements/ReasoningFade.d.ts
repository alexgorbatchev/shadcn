import type { ComponentProps } from "react";
import type { JSX } from "react";
type ReasoningFadeProps = ComponentProps<"div"> & {
    side?: "top" | "bottom";
};
export declare function ReasoningFade({ side, className, ...props }: ReasoningFadeProps): JSX.Element;
export {};
