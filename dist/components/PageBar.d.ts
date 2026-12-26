import type { ReactElement } from "react";
import { useRender } from "@base-ui/react/use-render";
import { type VariantProps } from "class-variance-authority";
import type { Density, IDensityProps } from "../density/types.js";
declare const pageBarVariants: (props?: ({
    layout?: "row" | "stack" | "block" | null | undefined;
    padding?: "default" | "none" | "sm" | null | undefined;
    divider?: "bottom" | "top" | "none" | null | undefined;
    surface?: "card" | "background" | null | undefined;
    sticky?: boolean | "bottom" | "top" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
type PageBarVariants = VariantProps<typeof pageBarVariants>;
type PageBarState = {
    slot: "page-bar";
    layout: NonNullable<PageBarVariants["layout"]>;
    density?: Density;
};
type PageBarProps = useRender.ComponentProps<"div", PageBarState> & IDensityProps & {
    /** `row` (the default) is one line of controls, `stack` puts rows under each other, `block` leaves its child alone. */
    layout?: NonNullable<PageBarVariants["layout"]>;
    /** `default` lines the content up with a page column, `sm` fits a narrow pane, `none` leaves it to the content. */
    padding?: NonNullable<PageBarVariants["padding"]>;
    /** The edge that carries the rule: `bottom` (the default) for a header, `top` for a footer. */
    divider?: NonNullable<PageBarVariants["divider"]>;
    /** The surface the bar covers, so content scrolling under a sticky bar stays hidden. */
    surface?: NonNullable<PageBarVariants["surface"]>;
    /** Keeps the bar at this edge of its scrolling container. */
    sticky?: "top" | "bottom";
};
/**
 * A bar across a page or a pane, with a rule on one edge: a header, a strip that carries a notice, or a pinned footer.
 * Use `render={<header />}` for a page's header. `PageHeader` holds a page's title, `PanelHeader` a panel's, and
 * `ActionBar` the status and actions that end a form; each can sit inside a `PageBar`.
 */
declare function PageBar({ layout, padding, divider, surface, sticky, density, className, render, ...props }: PageBarProps): ReactElement;
export { PageBar, pageBarVariants };
export type { PageBarProps };
