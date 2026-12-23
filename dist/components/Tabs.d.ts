import type { IAnalyticsProps } from "../analytics/types.js";
import type { IDensityProps } from "../density/types.js";
import type { ReactElement } from "react";
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { type VariantProps } from "class-variance-authority";
type TabsProps = IAnalyticsProps & TabsPrimitive.Root.Props & IDensityProps;
declare function Tabs({ analytics, density, className, orientation, ...props }: TabsProps): ReactElement;
declare const tabsListVariants: (props?: ({
    variant?: "default" | "line" | "outlined" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
type TabsListProps = TabsPrimitive.List.Props & VariantProps<typeof tabsListVariants> & IDensityProps;
declare function TabsList({ density, className, variant, ...props }: TabsListProps): ReactElement;
type TabsTriggerProps = TabsPrimitive.Tab.Props & IDensityProps;
declare function TabsTrigger({ density, className, children, ...props }: TabsTriggerProps): ReactElement;
type TabsContentProps = TabsPrimitive.Panel.Props & IDensityProps;
declare function TabsContent({ density, className, ...props }: TabsContentProps): ReactElement;
export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants };
