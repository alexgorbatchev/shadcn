import type { ReactElement } from "react";
import { useRender } from "@base-ui/react/use-render";
import type { Density, IDensityProps } from "../density/types.js";
type ListGap = "none" | "sm" | "md";
type ListState = {
    slot: "list";
    density?: Density;
};
type ListProps = useRender.ComponentProps<"ul", ListState> & IDensityProps & {
    /** Number the items (`ol`) when their order matters; otherwise they get bullets (`ul`). */
    ordered?: boolean;
    /** The space between items. */
    gap?: ListGap;
};
/**
 * A plain bulleted or numbered list with `<li>` children, for a few points on an app's own screen. It takes the color
 * and size of the text around it, so it also fits an alert. Rows with their own surface are an `ItemGroup`, and rendered
 * documents style their lists with `typeset`.
 */
declare function List({ ordered, gap, density, className, render, ...props }: ListProps): ReactElement;
export { List };
export type { ListGap, ListProps };
