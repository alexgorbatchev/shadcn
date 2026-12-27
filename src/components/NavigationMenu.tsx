import { DensityContext } from "../density/DensityContext.js";
import type { IAnalyticsProps } from "../analytics/types.js";
import { useAnalyticsCallback } from "../hooks/useAnalyticsCallback.js";
import type { IDensityProps } from "../density/types.js";
import { useDensity } from "../hooks/useDensity.js";
import { usePortalContainer } from "../hooks/usePortalContainer.js";
import { usePortalNode } from "../hooks/usePortalNode.js";
import { PortalProvider } from "./PortalProvider.js";
import { useDirection } from "./DirectionProvider.js";
import type { ComponentPropsWithRef, ReactElement } from "react";
import { ChevronDownIcon } from "lucide-react";
import { NavigationMenu as NavigationMenuPrimitive } from "@base-ui/react/navigation-menu";
import { cva } from "class-variance-authority";
import { cn } from "../utils/cn.js";
import { wrapControlText } from "../utils/wrapControlText.js";

type NavigationMenuProps<Value> = NavigationMenuPrimitive.Root.Props<Value> &
  Pick<NavigationMenuPrimitive.Positioner.Props, "align"> &
  IDensityProps;

function NavigationMenu<Value>({
  analytics,
  density,
  align = "start",
  className,
  children,
  ...props
}: NavigationMenuProps<Value> & IAnalyticsProps): ReactElement {
  const trackedOnValueChange = useAnalyticsCallback(
    "NavigationMenu",
    analytics,
    { name: "ui.change-request" },
    props.onValueChange,
  );

  const resolvedDensity = useDensity(density);
  return (
    <DensityContext.Provider value={resolvedDensity}>
      <NavigationMenuPrimitive.Root
        data-density={resolvedDensity}
        data-slot="navigation-menu"
        className={(state) =>
          cn(
            "group/navigation-menu relative flex max-w-max flex-1 items-center justify-center",
            typeof className === "function" ? className(state) : className,
          )
        }
        {...props}
        onValueChange={trackedOnValueChange}
      >
        {children}
        <NavigationMenuPositioner density={resolvedDensity} align={align} />
      </NavigationMenuPrimitive.Root>
    </DensityContext.Provider>
  );
}

type NavigationMenuListProps = ComponentPropsWithRef<typeof NavigationMenuPrimitive.List> & IDensityProps;

function NavigationMenuList({ density, className, ...props }: NavigationMenuListProps): ReactElement {
  return (
    <NavigationMenuPrimitive.List
      data-density={density}
      data-slot="navigation-menu-list"
      className={(state) =>
        cn(
          "group flex flex-1 list-none items-center justify-center gap-0",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

type NavigationMenuItemProps = ComponentPropsWithRef<typeof NavigationMenuPrimitive.Item> & IDensityProps;

function NavigationMenuItem({ density, className, ...props }: NavigationMenuItemProps): ReactElement {
  return (
    <NavigationMenuPrimitive.Item
      data-density={density}
      data-slot="navigation-menu-item"
      className={(state) => cn("relative", typeof className === "function" ? className(state) : className)}
      {...props}
    />
  );
}

const navigationMenuTriggerStyle = cva(
  "group/navigation-menu-trigger relative touch-target inline-flex h-control-lg w-max items-center justify-center rounded-sm px-control-x py-1.5 text-sm font-medium transition-colors outline-none hover:bg-muted focus:bg-muted focus-visible:ring-(length:--focus-line) focus-visible:ring-focus disabled:pointer-events-none disabled:opacity-50 data-popup-open:bg-muted/50 data-popup-open:hover:bg-muted data-open:bg-muted/50 data-open:hover:bg-muted data-open:focus:bg-muted control-text-trim",
);

type NavigationMenuTriggerProps = NavigationMenuPrimitive.Trigger.Props & IDensityProps;

function NavigationMenuTrigger({ density, className, children, ...props }: NavigationMenuTriggerProps): ReactElement {
  return (
    <NavigationMenuPrimitive.Trigger
      data-density={density}
      data-slot="navigation-menu-trigger"
      className={(state) =>
        cn(navigationMenuTriggerStyle(), "group", typeof className === "function" ? className(state) : className)
      }
      {...props}
    >
      {wrapControlText(children)} <NavigationMenuIndicator />
    </NavigationMenuPrimitive.Trigger>
  );
}

type NavigationMenuContentProps = NavigationMenuPrimitive.Content.Props & IDensityProps;

function NavigationMenuContent({ density, className, ...props }: NavigationMenuContentProps): ReactElement {
  const resolvedDensity = useDensity(density);
  return (
    <DensityContext.Provider value={resolvedDensity}>
      <NavigationMenuPrimitive.Content
        data-density={density}
        data-slot="navigation-menu-content"
        className={(state) =>
          cn(
            "h-full w-auto p-1 transition-[opacity,transform,translate] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] data-ending-style:opacity-0 data-ending-style:data-[activation-direction=left]:translate-x-[50%] data-ending-style:data-[activation-direction=right]:translate-x-[-50%] data-starting-style:opacity-0 data-starting-style:data-[activation-direction=left]:translate-x-[-50%] data-starting-style:data-[activation-direction=right]:translate-x-[50%]",
            typeof className === "function" ? className(state) : className,
          )
        }
        {...props}
      />
    </DensityContext.Provider>
  );
}

type NavigationMenuPositionerProps = NavigationMenuPrimitive.Positioner.Props & IDensityProps;

function NavigationMenuPositioner({
  density,
  className,
  side = "bottom",
  sideOffset = 8,
  align = "start",
  alignOffset = 0,
  ...props
}: NavigationMenuPositionerProps): ReactElement {
  const resolvedDensity = useDensity(density);
  const direction = useDirection();
  const container = usePortalContainer();
  const portal = usePortalNode();
  return (
    <NavigationMenuPrimitive.Portal container={container} ref={portal.ref}>
      <PortalProvider container={portal.node}>
        <NavigationMenuPrimitive.Positioner
          dir={direction}
          side={side}
          sideOffset={sideOffset}
          align={align}
          alignOffset={alignOffset}
          className={(state) =>
            cn(
              "isolate  h-(--positioner-height) w-(--positioner-width) max-w-(--available-width) transition-[top,left,right,bottom] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] data-instant:transition-none data-[side=bottom]:before:top-[-10px] data-[side=bottom]:before:right-0 data-[side=bottom]:before:left-0",
              typeof className === "function" ? className(state) : className,
            )
          }
          {...props}
        >
          <NavigationMenuPrimitive.Popup
            data-density={resolvedDensity}
            data-slot="navigation-menu-popup"
            className="data-[ending-style]:easing-[ease] xs:w-(--popup-width) relative h-(--popup-height) w-(--popup-width) origin-(--transform-origin) rounded-md bg-popover text-popover-foreground border border-frame-edge shadow-frame transition-[opacity,transform,width,height,translate] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] outline-none  data-ending-style:opacity-0 data-ending-style:duration-150  data-starting-style:opacity-0"
          >
            <NavigationMenuPrimitive.Viewport className="relative size-full overflow-hidden" />
          </NavigationMenuPrimitive.Popup>
        </NavigationMenuPrimitive.Positioner>
      </PortalProvider>
    </NavigationMenuPrimitive.Portal>
  );
}

type NavigationMenuLinkProps = IAnalyticsProps & NavigationMenuPrimitive.Link.Props & IDensityProps;

function NavigationMenuLink({
  analytics,
  density,
  className,
  children,
  ...props
}: NavigationMenuLinkProps): ReactElement {
  const trackedOnClick = useAnalyticsCallback("NavigationMenuLink", analytics, { name: "ui.activate" }, props.onClick);

  return (
    <NavigationMenuPrimitive.Link
      data-density={density}
      data-slot="navigation-menu-link"
      className={(state) =>
        cn(
          "flex min-h-control-lg items-center gap-2 rounded-sm px-control-x py-1.5 text-sm font-medium transition-colors outline-none hover:bg-muted focus:bg-muted focus-visible:ring-(length:--focus-line) focus-visible:ring-focus in-data-[slot=navigation-menu-content]:min-h-(--ag-item-min-h) in-data-[slot=navigation-menu-content]:rounded-md in-data-[slot=navigation-menu-content]:font-normal in-data-[slot=navigation-menu-content]:p-2 data-active:bg-muted/50 data-active:hover:bg-muted data-active:focus:bg-muted [&_svg:not([class*='size-'])]:size-4 control-text-trim",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
      onClick={trackedOnClick}
    >
      {wrapControlText(children)}
    </NavigationMenuPrimitive.Link>
  );
}

type NavigationMenuIndicatorProps = ComponentPropsWithRef<typeof NavigationMenuPrimitive.Icon> & IDensityProps;

function NavigationMenuIndicator({
  density,
  className,
  children,
  ...props
}: NavigationMenuIndicatorProps): ReactElement {
  return (
    <NavigationMenuPrimitive.Icon
      data-density={density}
      data-slot="navigation-menu-indicator"
      className={(state) =>
        cn(
          "ms-1 inline-flex size-3 shrink-0 items-center justify-center transition-transform duration-120 data-popup-open:rotate-180 [&_svg]:size-full",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    >
      {children ?? <ChevronDownIcon />}
    </NavigationMenuPrimitive.Icon>
  );
}

export {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
  NavigationMenuPositioner,
};
