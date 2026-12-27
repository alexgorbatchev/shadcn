"use client";
import { DensityContext } from "../density/DensityContext.js";
import type { IAnalyticsProps } from "../analytics/types.js";
import { useAnalyticsCallback } from "../hooks/useAnalyticsCallback.js";

import { useDensity } from "../hooks/useDensity.js";
import { usePortalContainer } from "../hooks/usePortalContainer.js";
import { usePortalNode } from "../hooks/usePortalNode.js";
import { PortalProvider } from "./PortalProvider.js";
import type { IDensityProps } from "../density/types.js";
import type { ComponentProps, ReactElement } from "react";
import { useDirection } from "@base-ui/react/direction-provider";
import { Popover as PopoverPrimitive } from "@base-ui/react/popover";
import { cn } from "../utils/cn.js";

function Popover<Payload>({
  analytics,
  ...props
}: PopoverPrimitive.Root.Props<Payload> & IAnalyticsProps): ReactElement {
  const trackedOnOpenChange = useAnalyticsCallback(
    "Popover",
    analytics,
    (open, _details) => ({ name: "ui.open-request", open }),
    props.onOpenChange,
  );

  return <PopoverPrimitive.Root data-slot="popover" {...props} onOpenChange={trackedOnOpenChange} />;
}

function PopoverTrigger<Payload>({ ...props }: PopoverPrimitive.Trigger.Props<Payload>): ReactElement {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />;
}

type PopoverContentProps = PopoverPrimitive.Popup.Props &
  Pick<PopoverPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset"> &
  IDensityProps & {
    /**
     * `panel` (the default) is a padded panel 18rem wide. `content` takes the size of its content and adds no padding,
     * for content that brings its own, such as a `Calendar`.
     */
    fit?: "panel" | "content";
  };

function PopoverContent({
  density,
  className,
  align = "center",
  alignOffset = 0,
  side = "bottom",
  sideOffset = 4,
  fit = "panel",
  ...props
}: PopoverContentProps): ReactElement {
  const resolvedDensity = useDensity(density);
  const direction = useDirection();
  const container = usePortalContainer();
  const portal = usePortalNode();

  return (
    <DensityContext.Provider value={resolvedDensity}>
      <PopoverPrimitive.Portal container={container} ref={portal.ref}>
        <PortalProvider container={portal.node}>
          <PopoverPrimitive.Positioner
            dir={direction}
            align={align}
            alignOffset={alignOffset}
            side={side}
            sideOffset={sideOffset}
            className="isolate "
          >
            <PopoverPrimitive.Popup
              dir={direction}
              data-density={resolvedDensity}
              data-slot="popover-content"
              data-scroll="none"
              className={(state) =>
                cn(
                  // Clipped, so content with its own background, such as a calendar, never covers the frame's round corners.
                  "flex origin-(--transform-origin) flex-col overflow-clip gap-panel-sm rounded-md bg-popover text-sm text-popover-foreground border border-frame-edge shadow-frame outline-hidden duration-120 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 motion-reduce:data-open:animate-none motion-reduce:data-closed:animate-none",
                  fit === "panel" ? "w-72 p-panel-sm" : "w-max max-w-(--available-width)",
                  typeof className === "function" ? className(state) : className,
                )
              }
              {...props}
            />
          </PopoverPrimitive.Positioner>
        </PortalProvider>
      </PopoverPrimitive.Portal>
    </DensityContext.Provider>
  );
}

type PopoverHeaderProps = ComponentProps<"div"> & IDensityProps;

function PopoverHeader({ density, className, ...props }: PopoverHeaderProps): ReactElement {
  return (
    <div
      data-density={density}
      data-slot="popover-header"
      className={cn("flex flex-col gap-0.5 text-sm", className)}
      {...props}
    />
  );
}

type PopoverTitleProps = PopoverPrimitive.Title.Props & IDensityProps;

function PopoverTitle({ density, className, ...props }: PopoverTitleProps): ReactElement {
  return (
    <PopoverPrimitive.Title
      data-density={density}
      data-slot="popover-title"
      className={(state) => cn("font-medium", typeof className === "function" ? className(state) : className)}
      {...props}
    />
  );
}

type PopoverDescriptionProps = PopoverPrimitive.Description.Props & IDensityProps;

function PopoverDescription({ density, className, ...props }: PopoverDescriptionProps): ReactElement {
  return (
    <PopoverPrimitive.Description
      data-density={density}
      data-slot="popover-description"
      className={(state) => cn("text-muted-foreground", typeof className === "function" ? className(state) : className)}
      {...props}
    />
  );
}

export { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger };
