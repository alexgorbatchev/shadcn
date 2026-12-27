import { DensityContext } from "../density/DensityContext.js";
import type { IAnalyticsProps } from "../analytics/types.js";
import { useAnalyticsCallback } from "../hooks/useAnalyticsCallback.js";
import { useDensity } from "../hooks/useDensity.js";
import { usePortalContainer } from "../hooks/usePortalContainer.js";
import { usePortalNode } from "../hooks/usePortalNode.js";
import { PortalProvider } from "./PortalProvider.js";
import type { IDensityProps } from "../density/types.js";
import type { CSSProperties, ReactElement } from "react";
import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip";
import { useDirection } from "./DirectionProvider.js";
import { cn } from "../utils/cn.js";

const HORIZONTAL_COLLISION_PADDING = 16;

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

type TooltipContentProps = TooltipPrimitive.Popup.Props & {
  /** Omit the pointer when a shared anchor spans several controls. */ hideArrow?: boolean;
} & Pick<TooltipPrimitive.Positioner.Props, "align" | "alignOffset" | "anchor" | "side" | "sideOffset"> &
  IDensityProps;

function TooltipContent({
  density,
  className,
  hideArrow = false,
  side = "top",
  sideOffset = 8,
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
    <DensityContext.Provider value={resolvedDensity}>
      <TooltipPrimitive.Portal container={container} ref={portal.ref}>
        <PortalProvider container={portal.node}>
          <TooltipPrimitive.Positioner
            // A body portal must not expand the document while the anchor moves on resize.
            positionMethod={container ? "absolute" : "fixed"}
            dir={direction}
            anchor={anchor}
            align={align}
            alignOffset={alignOffset}
            side={side}
            sideOffset={sideOffset}
            collisionPadding={{
              top: 5,
              bottom: 5,
              left: HORIZONTAL_COLLISION_PADDING,
              right: HORIZONTAL_COLLISION_PADDING,
            }}
            style={{ "--tooltip-viewport-gutters": `${2 * HORIZONTAL_COLLISION_PADDING}px` } as CSSProperties}
            className="isolate "
          >
            <TooltipPrimitive.Popup
              data-density={resolvedDensity}
              data-slot="tooltip-content"
              className={(state) =>
                cn(
                  "inline-flex w-fit max-w-[min(var(--container-xs),calc(100dvw-var(--tooltip-viewport-gutters)),var(--available-width,100dvw))] origin-(--transform-origin) items-center gap-control-gap rounded-md border border-frame-edge shadow-frame bg-popover px-control-x py-control-gap font-sans text-xs wrap-anywhere text-popover-foreground has-data-[slot=kbd]:pe-1.5 **:data-[slot=kbd]:relative **:data-[slot=kbd]:isolate **: **:data-[slot=kbd]:rounded-sm data-[state=delayed-open]:animate-in data-[state=delayed-open]:fade-in-0 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0",
                  typeof className === "function" ? className(state) : className,
                )
              }
              {...props}
            >
              {children}
              {/* The arrow's base covers the popup's border, so one outline runs around both. */}
              {!hideArrow && (
                <TooltipPrimitive.Arrow
                  className={cn(
                    "h-[7px] w-3",
                    "data-[side=bottom]:-top-[6px] data-[side=top]:-bottom-[6px] data-[side=top]:rotate-180",
                    "data-[side=left]:-right-[8.5px] data-[side=left]:rotate-90",
                    "data-[side=right]:-left-[8.5px] data-[side=right]:-rotate-90",
                    "data-[side=inline-end]:-start-[8.5px] ltr:data-[side=inline-end]:-rotate-90 rtl:data-[side=inline-end]:rotate-90",
                    "data-[side=inline-start]:-end-[8.5px] ltr:data-[side=inline-start]:rotate-90 rtl:data-[side=inline-start]:-rotate-90",
                  )}
                >
                  <svg viewBox="0 0 12 7" className="block h-full w-full">
                    <path d="M0 7 6 1 12 7Z" className="fill-popover" />
                    <path d="M0 6.5h.5L6 1l5.5 5.5h.5" className="fill-none stroke-frame-edge" />
                  </svg>
                </TooltipPrimitive.Arrow>
              )}
            </TooltipPrimitive.Popup>
          </TooltipPrimitive.Positioner>
        </PortalProvider>
      </TooltipPrimitive.Portal>
    </DensityContext.Provider>
  );
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider };
