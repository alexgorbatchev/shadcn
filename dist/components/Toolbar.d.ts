import type { IAnalyticsProps } from "../analytics/types.js";
import type { ReactElement } from "react";
import type { IDensityProps } from "../density/types.js";
import { Toolbar as ToolbarPrimitive } from "@base-ui/react/toolbar";
type ToolbarProps = ToolbarPrimitive.Root.Props & IDensityProps & {
    /** `framed` (the default) draws a card around the controls; `plain` lays them out inside another surface. */
    variant?: "framed" | "plain";
};
declare function Toolbar({ density, className, variant, ...props }: ToolbarProps): ReactElement;
/**
 * `outline` (the default) gives a text action a visible boundary at rest. `ghost` is borderless and is only for
 * icon-only buttons whose icon identifies them as controls, such as a formatting toolbar.
 */
type ToolbarItemVariant = "outline" | "ghost";
interface IToolbarItemVariantProps {
    /** `outline` (the default) for text actions; `ghost` only for icon-only buttons. */
    variant?: ToolbarItemVariant;
}
declare function ToolbarButton({ analytics, density, className, variant, children, ...props }: ToolbarPrimitive.Button.Props & IDensityProps & IAnalyticsProps & IToolbarItemVariantProps): ReactElement;
declare function ToolbarLink({ analytics, density, className, variant, children, ...props }: ToolbarPrimitive.Link.Props & IDensityProps & IAnalyticsProps & IToolbarItemVariantProps): ReactElement;
declare function ToolbarInput({ analytics, density, className, ...props }: ToolbarPrimitive.Input.Props & IDensityProps & IAnalyticsProps): ReactElement;
type ToolbarGroupProps = ToolbarPrimitive.Group.Props & IDensityProps & {
    /**
     * Lets the group's controls wrap onto further lines instead of overflowing, as a set of chips does. They run in
     * rows even inside a vertical toolbar, whose arrow keys still move through them in order.
     */
    wrap?: boolean;
};
declare function ToolbarGroup({ density, className, wrap, ...props }: ToolbarGroupProps): ReactElement;
declare function ToolbarSeparator({ density, className, ...props }: ToolbarPrimitive.Separator.Props & IDensityProps): ReactElement;
export { Toolbar, ToolbarButton, ToolbarLink, ToolbarInput, ToolbarGroup, ToolbarSeparator };
