import type { ComponentProps, ReactElement } from "react";
export interface IAspectRatioProps extends ComponentProps<"div"> {
    ratio: number;
}
export declare function AspectRatio({ ratio, className, style, ...props }: IAspectRatioProps): ReactElement;
