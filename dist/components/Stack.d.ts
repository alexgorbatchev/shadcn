import type { ReactElement } from "react";
import { useRender } from "@base-ui/react/use-render";
import type { IDensityProps } from "../density/types.js";
import type { LayoutHeight, LayoutSpacing, LayoutState, ResponsiveValue, StackAlign, StackDirection, StackJustify } from "../layout/types.js";
type StackProps = useRender.ComponentProps<"div", LayoutState> & IDensityProps & {
    /** Main axis; pass breakpoint values, such as `{ base: "vertical", md: "horizontal" }`, to change it responsively. */
    direction?: ResponsiveValue<StackDirection>;
    gap?: LayoutSpacing;
    padding?: LayoutSpacing;
    /** Cross-axis alignment of the children. */
    align?: StackAlign;
    /** Main-axis distribution of the children. */
    justify?: StackJustify;
    wrap?: boolean;
    /** Take the remaining space of a parent Stack; content may shrink below its intrinsic size. */
    grow?: boolean;
    height?: LayoutHeight;
};
/** Flex layout along one axis with density-aware spacing. Use `render` for a semantic element. */
declare function Stack({ direction, gap, padding, align, justify, wrap, grow, height, density, className, render, ...props }: StackProps): ReactElement;
export { Stack };
export type { StackProps };
