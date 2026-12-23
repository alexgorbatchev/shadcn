import type { IAnalyticsProps } from "../analytics/types.js";
import type { ComponentProps, ReactElement, ReactNode } from "react";
import type { IDensityProps } from "../density/types.js";
import type { SidebarStyle, SidebarPartState, SidebarMenuButtonState, SidebarMenuSubButtonState } from "../sidebar/types.js";
import { useRender } from "@base-ui/react/use-render";
import { type VariantProps } from "class-variance-authority";
import { Button } from "./Button.js";
import { Input } from "./Input.js";
import { Separator } from "./Separator.js";
import { TooltipContent } from "./Tooltip.js";
type SidebarProviderProps = Omit<ComponentProps<"div">, "style"> & IDensityProps & {
    defaultOpen?: boolean;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    style?: SidebarStyle;
};
declare function SidebarProvider({ density, defaultOpen, open: openProp, onOpenChange, className, style, children, onKeyDown, ...props }: SidebarProviderProps): ReactElement;
type SidebarProps = Omit<ComponentProps<"aside">, "style"> & IDensityProps & {
    side?: "left" | "right";
    variant?: "sidebar" | "floating" | "inset";
    collapsible?: "offcanvas" | "icon" | "none";
    position?: "viewport" | "container";
    style?: SidebarStyle;
};
declare function Sidebar({ density, side, variant, collapsible, position, className, children, dir, style, ref, ...props }: SidebarProps): ReactElement;
declare function SidebarTrigger({ density, className, onClick, ...props }: ComponentProps<typeof Button> & IDensityProps): ReactElement;
declare function SidebarRail({ density, className, onClick, type, ...props }: ComponentProps<"button"> & IDensityProps): ReactElement;
declare function SidebarInset({ density, className, ...props }: ComponentProps<"main"> & IDensityProps): ReactElement;
declare function SidebarInput({ density, className, ...props }: ComponentProps<typeof Input> & IDensityProps): ReactElement;
declare function SidebarHeader({ density, className, ...props }: ComponentProps<"div"> & IDensityProps): ReactElement;
declare function SidebarFooter({ density, className, ...props }: ComponentProps<"div"> & IDensityProps): ReactElement;
declare function SidebarSeparator({ density, className, ...props }: ComponentProps<typeof Separator> & IDensityProps): ReactElement;
declare function SidebarContent({ density, className, ...props }: ComponentProps<"div"> & IDensityProps): ReactElement;
declare function SidebarGroup({ density, className, ...props }: ComponentProps<"div"> & IDensityProps): ReactElement;
declare function SidebarGroupLabel({ density, className, render, children, ...props }: useRender.ComponentProps<"div", SidebarPartState> & ComponentProps<"div"> & IDensityProps): ReactElement;
declare function SidebarGroupAction({ analytics, density, className, render, type, ...props }: useRender.ComponentProps<"button", SidebarPartState> & ComponentProps<"button"> & IDensityProps & IAnalyticsProps): ReactElement;
declare function SidebarGroupContent({ density, className, ...props }: ComponentProps<"div"> & IDensityProps): ReactElement;
declare function SidebarMenu({ density, className, ...props }: ComponentProps<"ul"> & IDensityProps): ReactElement;
declare function SidebarMenuItem({ density, className, ...props }: ComponentProps<"li"> & IDensityProps): ReactElement;
declare const sidebarMenuButtonVariants: (props?: ({
    variant?: "default" | "outline" | null | undefined;
    size?: "default" | "sm" | "lg" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
declare function SidebarMenuButton({ analytics, render, isActive, variant, size, tooltip, type, density, className, children, trailing, ...props }: useRender.ComponentProps<"button", SidebarMenuButtonState> & ComponentProps<"button"> & {
    trailing?: ReactNode;
    isActive?: boolean;
    tooltip?: string | ComponentProps<typeof TooltipContent>;
} & VariantProps<typeof sidebarMenuButtonVariants> & IDensityProps & IAnalyticsProps): ReactElement;
declare function SidebarMenuAction({ analytics, density, className, render, type, showOnHover, ...props }: useRender.ComponentProps<"button", SidebarPartState> & ComponentProps<"button"> & {
    showOnHover?: boolean;
} & IDensityProps & IAnalyticsProps): ReactElement;
declare function SidebarMenuBadge({ density, className, ...props }: ComponentProps<"div"> & IDensityProps): ReactElement;
declare function SidebarMenuSkeleton({ density, className, showIcon, ...props }: ComponentProps<"div"> & {
    showIcon?: boolean;
} & IDensityProps): ReactElement;
declare function SidebarMenuSub({ density, className, ...props }: ComponentProps<"ul"> & IDensityProps): ReactElement;
declare function SidebarMenuSubItem({ density, className, ...props }: ComponentProps<"li"> & IDensityProps): ReactElement;
declare function SidebarMenuSubButton({ analytics, render, size, isActive, density, className, children, ...props }: useRender.ComponentProps<"a", SidebarMenuSubButtonState> & ComponentProps<"a"> & {
    size?: "sm" | "md";
    isActive?: boolean;
} & IDensityProps & IAnalyticsProps): ReactElement;
export { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupAction, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInput, SidebarInset, SidebarMenu, SidebarMenuAction, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem, SidebarMenuSkeleton, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem, SidebarProvider, SidebarRail, SidebarSeparator, SidebarTrigger, };
