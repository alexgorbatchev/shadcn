import type { Density, IDensityProps } from "../density/types.js";
import type { ComponentProps, ReactElement } from "react";
import { useRender } from "@base-ui/react/use-render";
import { type VariantProps } from "class-variance-authority";
import { Separator } from "./Separator.js";
type ItemGroupProps = ComponentProps<"div"> & IDensityProps;
declare function ItemGroup({ density, className, ...props }: ItemGroupProps): ReactElement;
declare function ItemSeparator({ density, className, ...props }: ComponentProps<typeof Separator>): ReactElement;
declare const itemVariants: (props?: ({
    variant?: "default" | "outline" | "muted" | null | undefined;
    size?: "default" | "xs" | "sm" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
type ItemProps = useRender.ComponentProps<"div"> & VariantProps<typeof itemVariants> & IDensityProps;
declare function Item({ density, className, variant, size, render, ...props }: ItemProps): ReactElement;
declare const itemMediaVariants: (props?: ({
    variant?: "default" | "image" | "icon" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
type ItemMediaProps = ComponentProps<"div"> & VariantProps<typeof itemMediaVariants> & IDensityProps;
declare function ItemMedia({ density, className, variant, ...props }: ItemMediaProps): ReactElement;
type ItemContentProps = ComponentProps<"div"> & IDensityProps;
declare function ItemContent({ density, className, ...props }: ItemContentProps): ReactElement;
type ItemTitleProps = ComponentProps<"div"> & IDensityProps & {
    /** Keep the complete title visible, including long unbroken names. */
    wrap?: boolean;
    /** Clip to a single line with an ellipsis only when the title overflows its available width. */
    truncate?: boolean;
};
declare function ItemTitle({ density, className, wrap, truncate, children, ...props }: ItemTitleProps): ReactElement;
type ItemDescriptionProps = ComponentProps<"p"> & IDensityProps & {
    /** Keep every line of the description visible instead of clamping it to two lines. */
    wrap?: boolean;
};
declare function ItemDescription({ density, className, wrap, ...props }: ItemDescriptionProps): ReactElement;
type ItemActionsProps = ComponentProps<"div"> & IDensityProps;
declare function ItemActions({ density, className, ...props }: ItemActionsProps): ReactElement;
type ItemLinkState = {
    slot: "item-link";
    density?: Density;
};
type ItemLinkProps = useRender.ComponentProps<"a", ItemLinkState> & IDensityProps;
/**
 * The link an item leads to, placed in its `ItemTitle`. Its hit area stretches over the whole item, so the row is the
 * target, while `ItemActions` and a control in `ItemMedia` stay above it as their own targets. Pass a router's link through
 * `render` to navigate without a page load.
 */
declare function ItemLink({ density, className, render, ...props }: ItemLinkProps): ReactElement;
type ItemHeaderProps = ComponentProps<"div"> & IDensityProps;
declare function ItemHeader({ density, className, ...props }: ItemHeaderProps): ReactElement;
type ItemFooterProps = ComponentProps<"div"> & IDensityProps;
declare function ItemFooter({ density, className, ...props }: ItemFooterProps): ReactElement;
export { Item, ItemMedia, ItemContent, ItemActions, ItemGroup, ItemSeparator, ItemTitle, ItemDescription, ItemHeader, ItemFooter, ItemLink, };
