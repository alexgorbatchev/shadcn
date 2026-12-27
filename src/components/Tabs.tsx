import type { IAnalyticsProps } from "../analytics/types.js";
import { useAnalyticsCallback } from "../hooks/useAnalyticsCallback.js";
import type { IDensityProps } from "../density/types.js";
import type { ReactElement } from "react";
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../utils/cn.js";
import { wrapControlText } from "../utils/wrapControlText.js";

type TabsProps = IAnalyticsProps & TabsPrimitive.Root.Props & IDensityProps;

function Tabs({ analytics, density, className, orientation = "horizontal", ...props }: TabsProps): ReactElement {
  const trackedOnValueChange = useAnalyticsCallback(
    "Tabs",
    analytics,
    { name: "ui.change-request" },
    props.onValueChange,
  );

  return (
    <TabsPrimitive.Root
      data-density={density}
      data-slot="tabs"
      orientation={orientation}
      className={(state) =>
        cn(
          "group/tabs flex gap-2 data-[orientation=horizontal]:flex-col",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
      onValueChange={trackedOnValueChange}
    />
  );
}

const tabsListVariants = cva(
  "group/tabs-list inline-flex w-fit [--ag-target-inline:0px] items-center justify-center rounded-sm p-px text-muted-foreground group-data-[orientation=horizontal]/tabs:h-control-frame group-data-[orientation=vertical]/tabs:h-fit group-data-[orientation=vertical]/tabs:flex-col",
  {
    variants: {
      variant: {
        default: "bg-muted",
        // One rule under the whole list; the selected tab's thicker mark covers its stretch of that rule.
        line: "gap-1 rounded-none border-input bg-transparent p-0 group-data-[orientation=horizontal]/tabs:border-b group-data-[orientation=vertical]/tabs:border-e",
        outlined: "gap-1 bg-transparent",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

type TabsListProps = TabsPrimitive.List.Props & VariantProps<typeof tabsListVariants> & IDensityProps;

function TabsList({ density, className, variant = "default", ...props }: TabsListProps): ReactElement {
  return (
    <TabsPrimitive.List
      data-density={density}
      data-slot="tabs-list"
      data-variant={variant}
      className={(state) =>
        cn(tabsListVariants({ variant }), typeof className === "function" ? className(state) : className)
      }
      {...props}
    />
  );
}

type TabsTriggerProps = TabsPrimitive.Tab.Props & IDensityProps;

function TabsTrigger({ density, className, children, ...props }: TabsTriggerProps): ReactElement {
  return (
    <TabsPrimitive.Tab
      data-density={density}
      data-slot="tabs-trigger"
      className={(state) =>
        cn(
          "relative touch-target inline-flex h-full min-w-(--ag-target-min-width) flex-[1_1_var(--ag-target-basis)] items-center justify-center gap-control-gap rounded-sm border border-transparent px-2 py-0.5 text-sm font-medium whitespace-nowrap text-muted-foreground transition-colors outline-none group-data-[orientation=vertical]/tabs:h-auto group-data-[orientation=vertical]/tabs:min-h-[max(var(--ag-control-h),var(--ag-target-min))] group-data-[orientation=vertical]/tabs:w-full group-data-[orientation=vertical]/tabs:justify-start hover:text-foreground focus-visible:z-10 focus-visible:border-focus focus-visible:ring-(length:--focus-extra) focus-visible:ring-focus disabled:pointer-events-none has-data-[icon=inline-end]:pe-1 has-data-[icon=inline-start]:ps-1 aria-disabled:pointer-events-none aria-disabled:font-normal aria-disabled:not-focus-visible:border-dashed aria-disabled:not-focus-visible:border-muted-foreground group-data-[variant=line]/tabs-list:aria-disabled:italic group-data-[variant=default]/tabs-list:data-active:shadow-sm group-data-[variant=line]/tabs-list:data-active:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 control-text-trim",
          "data-active:not-focus-visible:border-input data-active:bg-background data-active:text-foreground group-data-[variant=default]/tabs-list:data-active:not-focus-visible:border-transparent",
          "group-data-[variant=line]/tabs-list:rounded-none group-data-[variant=line]/tabs-list:border-0 group-data-[variant=line]/tabs-list:focus-visible:ring-(length:--focus-line) group-data-[variant=line]/tabs-list:data-active:bg-transparent",
          // Every outlined segment draws its own boundary; the selected one is outlined in the text colour and filled.
          "group-data-[variant=outlined]/tabs-list:not-data-active:not-focus-visible:border-input group-data-[variant=outlined]/tabs-list:data-active:not-focus-visible:border-foreground group-data-[variant=outlined]/tabs-list:data-active:bg-muted",
          "group-data-[variant=default]/tabs-list:data-active:after:opacity-100 group-data-[variant=default]/tabs-list:group-data-[orientation=horizontal]/tabs:after:inset-x-2 group-data-[variant=default]/tabs-list:group-data-[orientation=horizontal]/tabs:after:bottom-0 group-data-[variant=default]/tabs-list:group-data-[orientation=vertical]/tabs:after:inset-y-1 group-data-[variant=default]/tabs-list:group-data-[orientation=vertical]/tabs:after:end-0",
          // The line tab's mark covers the tab's stretch of the list's rule, up to that rule's outer edge.
          "after:absolute after:bg-foreground after:opacity-0 after:transition-opacity group-data-[orientation=horizontal]/tabs:after:inset-x-0 group-data-[orientation=horizontal]/tabs:after:-bottom-px group-data-[orientation=horizontal]/tabs:after:h-0.5 group-data-[orientation=vertical]/tabs:after:inset-y-0 group-data-[orientation=vertical]/tabs:after:-end-px group-data-[orientation=vertical]/tabs:after:w-0.5 group-data-[variant=line]/tabs-list:data-active:after:opacity-100",
          // Forced colours give every tab the same border and fill, so the selected one takes the system's selection colours.
          "forced-colors:not-group-data-[variant=line]/tabs-list:data-active:bg-[Highlight] forced-colors:not-group-data-[variant=line]/tabs-list:data-active:text-[HighlightText] forced-colors:not-group-data-[variant=line]/tabs-list:data-active:forced-color-adjust-none forced-colors:after:bg-[Highlight]",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    >
      {wrapControlText(children)}
    </TabsPrimitive.Tab>
  );
}

type TabsContentProps = TabsPrimitive.Panel.Props & IDensityProps;

function TabsContent({ density, className, ...props }: TabsContentProps): ReactElement {
  return (
    <TabsPrimitive.Panel
      data-density={density}
      data-slot="tabs-content"
      data-scroll="none"
      className={(state) =>
        cn(
          "flex-1 rounded-xs text-sm focus-visible:outline-offset-2",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants };
