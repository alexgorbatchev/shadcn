import type { IAnalyticsProps } from "../analytics/types.js";
import { useAnalyticsCallback } from "../hooks/useAnalyticsCallback.js";
import { useDensity } from "../hooks/useDensity.js";
import { usePortalContainer } from "../hooks/usePortalContainer.js";
import { usePortalNode } from "../hooks/usePortalNode.js";
import { PortalProvider } from "./PortalProvider.js";
import type { IDensityProps } from "../density/types.js";
import type { ReactElement } from "react";
import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip";
import { useDirection } from "./DirectionProvider.js";
import { cn } from "../utils/cn.js";

function TooltipProvider({ delay = 0, ...props }: TooltipPrimitive.Provider.Props): ReactElement {
  return <TooltipPrimitive.Provider data-slot="tooltip-provider" delay={delay} {...props} />;
}

function Tooltip<Payload>({
  analytics,
  ...props
}: TooltipPrimitive.Root.Props<Payload> & IAnalyticsProps): ReactElement {
  const trackedOnOpenChange = useAnalyticsCallback(
    "Tooltip",
    analytics,
    (open, _details) => ({ name: "ui.open-request", open }),
    props.onOpenChange,
  );

  return <TooltipPrimitive.Root<Payload> data-slot="tooltip" {...props} onOpenChange={trackedOnOpenChange} />;
}

function TooltipTrigger<Payload>({ ...props }: TooltipPrimitive.Trigger.Props<Payload>): ReactElement {
  return <TooltipPrimitive.Trigger<Payload> data-slot="tooltip-trigger" {...props} />;
}

type TooltipContentProps = TooltipPrimitive.Popup.Props &
  Pick<TooltipPrimitive.Positioner.Props, "align" | "alignOffset" | "anchor" | "side" | "sideOffset"> &
  IDensityProps;

function TooltipContent({
  density,
  className,
  side = "top",
  sideOffset = 4,
  align = "center",
  alignOffset = 0,
  anchor,
  children,
  ...props
}: TooltipContentProps): ReactElement {
  const resolvedDensity = useDensity(density);
  const direction = useDirection();
  const container = usePortalContainer();
  const portal = usePortalNode();

  return (
    <TooltipPrimitive.Portal container={container} ref={portal.ref}>
      <PortalProvider container={portal.node}>
        <TooltipPrimitive.Positioner
          dir={direction}
          anchor={anchor}
          align={align}
          alignOffset={alignOffset}
          side={side}
          sideOffset={sideOffset}
          className="isolate "
        >
          <TooltipPrimitive.Popup
            data-density={resolvedDensity}
            data-slot="tooltip-content"
            className={(state) =>
              cn(
                "inline-flex w-fit max-w-xs origin-(--transform-origin) items-center gap-control-gap rounded-md border border-frame-edge shadow-frame bg-popover px-3 py-1.5 font-sans text-xs text-popover-foreground has-data-[slot=kbd]:pe-1.5 **:data-[slot=kbd]:relative **:data-[slot=kbd]:isolate **: **:data-[slot=kbd]:rounded-sm data-[state=delayed-open]:animate-in data-[state=delayed-open]:fade-in-0 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0",
                typeof className === "function" ? className(state) : className,
              )
            }
            {...props}
          >
            {children}
            <TooltipPrimitive.Arrow
              className={cn(
                "size-1.5 rotate-45 rounded-[1px] border-0 border-frame-edge bg-popover",
                "data-[side=top]:-bottom-[2.5px] data-[side=top]:border-r data-[side=top]:border-b",
                "data-[side=bottom]:-top-[2.5px] data-[side=bottom]:border-t data-[side=bottom]:border-l",
                "data-[side=left]:-right-[2.5px] data-[side=left]:border-t data-[side=left]:border-r",
                "data-[side=right]:-left-[2.5px] data-[side=right]:border-b data-[side=right]:border-l",
                "data-[side=inline-end]:-start-[2.5px] data-[side=inline-start]:-end-[2.5px]",
                "ltr:data-[side=inline-end]:border-b ltr:data-[side=inline-end]:border-l rtl:data-[side=inline-end]:border-t rtl:data-[side=inline-end]:border-r",
                "ltr:data-[side=inline-start]:border-t ltr:data-[side=inline-start]:border-r rtl:data-[side=inline-start]:border-b rtl:data-[side=inline-start]:border-l",
              )}
            />
          </TooltipPrimitive.Popup>
        </TooltipPrimitive.Positioner>
      </PortalProvider>
    </TooltipPrimitive.Portal>
  );
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider };
