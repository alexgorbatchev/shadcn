import type { IAnalyticsProps } from "../analytics/types.js";
import { type ReactElement } from "react";
import type { IDensityProps } from "../density/types.js";
import type { MenuPopupProps } from "../menu/types.js";
import { Toolbar as ToolbarPrimitive } from "@base-ui/react/toolbar";
type ToolbarProps = ToolbarPrimitive.Root.Props & IDensityProps & {
    /** `framed` (the default) draws a card around the controls; `plain` lays them out inside another surface. */
    variant?: "framed" | "plain";
    /**
     * Names the button that opens the menu with the controls that do not fit. "More actions" by default.
     */
    overflowLabel?: string;
    /** Distance from the overflow trigger to the menu, in pixels. Can depend on the side where the menu opens. */
    overflowSideOffset?: MenuPopupProps["sideOffset"];
    /**
     * The element that gets focus after someone uses a control from that menu, such as the editor the toolbar works on.
     * The menu's button gets it by default, and always after Escape.
     */
    overflowFinalFocus?: () => HTMLElement | null;
};
/**
 * A row or column of controls with one tab stop; the arrow keys move between them. `ToolbarButton` and `ToolbarLink`
 * controls that do not fit a horizontal toolbar move into a menu at its end, the last ones first, and come back when
 * there is room. A control that a menu item cannot stand for stays in the toolbar: a `ToolbarInput`, a button that opens
 * a popup or has its own `render`, and any other element.
 */
declare function Toolbar({ density, className, variant, overflowLabel, overflowSideOffset, overflowFinalFocus, children, ...props }: ToolbarProps): ReactElement;
/**
 * `outline` (the default) gives a text action a visible boundary at rest. `ghost` is borderless and is only for
 * icon-only buttons whose icon identifies them as controls, such as a formatting toolbar.
 */
type ToolbarItemVariant = "outline" | "ghost";
interface IToolbarItemVariantProps {
    /** `outline` (the default) for text actions; `ghost` only for icon-only buttons. */
    variant?: ToolbarItemVariant;
    /** `default` fits a text label; `icon` is the square for an icon alone, whose control needs an `aria-label`. */
    size?: "default" | "icon";
}
declare function ToolbarButton({ analytics, density, className, variant, size, children, ...props }: ToolbarPrimitive.Button.Props & IDensityProps & IAnalyticsProps & IToolbarItemVariantProps): ReactElement;
declare function ToolbarLink({ analytics, density, className, variant, size, children, ...props }: ToolbarPrimitive.Link.Props & IDensityProps & IAnalyticsProps & IToolbarItemVariantProps): ReactElement;
/** A text field in a toolbar. It narrows with the toolbar down to about 16 characters, then other controls make room. */
declare function ToolbarInput({ analytics, density, className, ...props }: ToolbarPrimitive.Input.Props & IDensityProps & IAnalyticsProps): ReactElement;
type ToolbarGroupProps = ToolbarPrimitive.Group.Props & IDensityProps & {
    /**
     * Lets the group's controls wrap onto further lines instead of overflowing, as a set of chips does. They run in
     * rows even inside a vertical toolbar, whose arrow keys still move through them in order.
     */
    wrap?: boolean;
};
declare function ToolbarGroup({ density, className, wrap, children, ...props }: ToolbarGroupProps): ReactElement;
declare function ToolbarSeparator({ density, className, ...props }: ToolbarPrimitive.Separator.Props & IDensityProps): ReactElement;
export { Toolbar, ToolbarButton, ToolbarLink, ToolbarInput, ToolbarGroup, ToolbarSeparator };
