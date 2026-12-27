import type { JSX } from "react";
import type { ComponentProps } from "react";
export interface ILogoProps extends Omit<ComponentProps<"svg">, "className" | "style" | "width" | "height"> {
    size?: "sm" | "md" | "text";
}
export declare function ClaudeLogo({ size, ...props }: ILogoProps): JSX.Element;
