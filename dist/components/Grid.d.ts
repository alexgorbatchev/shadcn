import type { ReactElement } from "react";
import { useRender } from "@base-ui/react/use-render";
import type { IDensityProps } from "../density/types.js";
import type { GridAlign, GridColumns, GridMinColumnWidth, GridSpan, LayoutHeight, LayoutSpacing, LayoutState, ResponsiveValue } from "../layout/types.js";
type GridProps = useRender.ComponentProps<"div", LayoutState> & IDensityProps & {
    /** Column count, optionally per viewport breakpoint, such as `{ base: 1, md: 2, xl: 4 }`. */
    columns?: ResponsiveValue<GridColumns>;
    /** Fit as many equal columns of at least this width as the grid's own width allows; replaces `columns`. */
    minColumnWidth?: GridMinColumnWidth;
    gap?: LayoutSpacing;
    padding?: LayoutSpacing;
    /** Block-axis alignment of items within their rows. */
    align?: GridAlign;
    /** Take the remaining space of a parent Stack; content may shrink below its intrinsic size. */
    grow?: boolean;
    height?: LayoutHeight;
};
/** CSS grid with breakpoint or intrinsic columns and density-aware spacing. Use `render` for a semantic element. */
declare function Grid({ columns, minColumnWidth, gap, padding, align, grow, height, density, className, render, ...props }: GridProps): ReactElement;
type GridItemProps = useRender.ComponentProps<"div", LayoutState> & IDensityProps & {
    /** Columns to span, optionally per viewport breakpoint; `full` spans every column at any count. */
    span?: ResponsiveValue<GridSpan>;
};
/** A grid cell that spans several columns. Use `render` for a semantic element. */
declare function GridItem({ span, density, className, render, ...props }: GridItemProps): ReactElement;
export { Grid, GridItem };
export type { GridProps, GridItemProps };
