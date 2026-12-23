import type { ReactElement } from "react";
import { useRender } from "@base-ui/react/use-render";
import type { IDensityProps } from "../density/types.js";
import type { ContainerWidth, LayoutSpacing, LayoutState } from "../layout/types.js";
type ContainerProps = useRender.ComponentProps<"div", LayoutState> & IDensityProps & {
    /** Maximum inline size: `xs` 20rem, `sm` 24rem, `md` 42rem, `lg` 64rem, `xl` 80rem, or `full`. */
    width?: ContainerWidth;
    padding?: LayoutSpacing;
};
/** Horizontally centered column with a maximum width. Use `render` for a semantic element such as `main`. */
declare function Container({ width, padding, density, className, render, ...props }: ContainerProps): ReactElement;
export { Container };
export type { ContainerProps };
