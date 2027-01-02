import { DensityContext } from "../density/DensityContext.js";
import type { IAnalyticsProps } from "../analytics/types.js";
import { useAnalyticsCallback } from "../hooks/useAnalyticsCallback.js";
import type { IDensityProps } from "../density/types.js";
import { useDensity } from "../hooks/useDensity.js";
import { usePortalContainer } from "../hooks/usePortalContainer.js";
import { usePortalNode } from "../hooks/usePortalNode.js";
import { PortalProvider } from "./PortalProvider.js";
import type { ComponentProps, CSSProperties, ReactElement } from "react";
import { XIcon } from "lucide-react";

import { Dialog as SheetPrimitive } from "@base-ui/react/dialog";
import { useMergedRefs } from "@base-ui/utils/useMergedRefs";
import { cn } from "../utils/cn.js";
import { keepAboveKeyboard } from "../utils/keepAboveKeyboard.js";

import { Button } from "./Button.js";
import { useDirection } from "./DirectionProvider.js";

function Sheet<Payload>({ analytics, ...props }: SheetPrimitive.Root.Props<Payload> & IAnalyticsProps): ReactElement {
  const trackedOnOpenChange = useAnalyticsCallback(
    "Sheet",
    analytics,
    (open, _details) => ({ name: "ui.open-request", open }),
    props.onOpenChange,
  );

  return <SheetPrimitive.Root<Payload> data-slot="sheet" {...props} onOpenChange={trackedOnOpenChange} />;
}

function SheetTrigger<Payload>({ ...props }: SheetPrimitive.Trigger.Props<Payload>): ReactElement {
  return <SheetPrimitive.Trigger<Payload> data-slot="sheet-trigger" {...props} />;
}

function SheetClose({ ...props }: SheetPrimitive.Close.Props): ReactElement {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />;
}

function SheetPortal({ container, ref, children, ...props }: SheetPrimitive.Portal.Props): ReactElement {
  const resolvedContainer = usePortalContainer(container);
  const portal = usePortalNode(ref);
  return (
    <SheetPrimitive.Portal data-slot="sheet-portal" container={resolvedContainer} ref={portal.ref} {...props}>
      <PortalProvider container={portal.node}>{children}</PortalProvider>
    </SheetPrimitive.Portal>
  );
}

type SheetOverlayProps = SheetPrimitive.Backdrop.Props & IDensityProps;

function SheetOverlay({ density, className, ...props }: SheetOverlayProps): ReactElement {
  const resolvedDensity = useDensity(density);

  return (
    <SheetPrimitive.Backdrop
      data-density={resolvedDensity}
      data-slot="sheet-overlay"
      className={(state) =>
        cn(
          "fixed inset-0  bg-backdrop transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

type SheetContentStyle = CSSProperties & { "--sheet-width": string };

type SheetContentProps = SheetPrimitive.Popup.Props & {
  side?: "top" | "right" | "bottom" | "left";
  showCloseButton?: boolean;
  /**
   * Width of a left or right sheet; numbers are pixels. The sheet never grows past the viewport, so
   * narrow screens still get a full-width panel. Without it the sheet takes three quarters of the
   * viewport, at most 24rem. Top and bottom sheets always span the viewport.
   */
  width?: number | string;
} & IDensityProps;

function SheetContent({
  density,
  className,
  children,
  side = "right",
  showCloseButton = true,
  width,
  style,
  ref,
  ...props
}: SheetContentProps): ReactElement {
  const resolvedDensity = useDensity(density);
  const direction = useDirection();
  const popupRef = useMergedRefs(ref, keepAboveKeyboard);
  const sheetWidth = typeof width === "number" ? `${width}px` : width;

  return (
    <DensityContext.Provider value={resolvedDensity}>
      <SheetPortal>
        <SheetOverlay />
        <SheetPrimitive.Popup
          ref={popupRef}
          dir={direction}
          data-density={resolvedDensity}
          data-slot="sheet-content"
          data-scroll="none"
          data-side={side}
          data-close-button={showCloseButton ? "" : undefined}
          data-sized={sheetWidth === undefined ? undefined : ""}
          style={
            sheetWidth === undefined
              ? style
              : (state) => {
                  const sized: SheetContentStyle = {
                    ...(typeof style === "function" ? style(state) : style),
                    "--sheet-width": sheetWidth,
                  };
                  return sized;
                }
          }
          className={(state) =>
            cn(
              "fixed flex max-h-(--visible-height,none) flex-col gap-panel bg-popover bg-clip-padding text-sm text-popover-foreground shadow-frame border border-frame-edge transition duration-200 ease-in-out data-ending-style:opacity-0 data-starting-style:opacity-0 data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-(--visible-bottom,0px) data-[side=bottom]:h-auto data-[side=bottom]:border-t data-[side=bottom]:data-ending-style:translate-y-[2.5rem] data-[side=bottom]:data-starting-style:translate-y-[2.5rem] data-[side=left]:top-(--visible-top,0px) data-[side=left]:bottom-(--visible-bottom,0px) data-[side=left]:left-0 data-[side=left]:h-(--visible-height,100%) data-[side=left]:w-3/4 data-[side=left]:border-r data-[side=left]:data-ending-style:translate-x-[-2.5rem] data-[side=left]:data-starting-style:translate-x-[-2.5rem] data-[side=right]:top-(--visible-top,0px) data-[side=right]:bottom-(--visible-bottom,0px) data-[side=right]:right-0 data-[side=right]:h-(--visible-height,100%) data-[side=right]:w-3/4 data-[side=right]:border-l data-[side=right]:data-ending-style:translate-x-[2.5rem] data-[side=right]:data-starting-style:translate-x-[2.5rem] data-[side=top]:inset-x-0 data-[side=top]:top-(--visible-top,0px) data-[side=top]:h-auto data-[side=top]:border-b data-[side=top]:data-ending-style:translate-y-[-2.5rem] data-[side=top]:data-starting-style:translate-y-[-2.5rem] data-[side=left]:sm:max-w-sm data-[side=right]:sm:max-w-sm data-[side=left]:data-sized:w-[min(var(--sheet-width),100%)] data-[side=left]:data-sized:max-w-none data-[side=right]:data-sized:w-[min(var(--sheet-width),100%)] data-[side=right]:data-sized:max-w-none",
              typeof className === "function" ? className(state) : className,
            )
          }
          {...props}
        >
          {children}
          {showCloseButton && (
            <SheetPrimitive.Close
              data-slot="sheet-close"
              render={
                <Button
                  variant="outline"
                  className="absolute top-panel end-panel [--target-large:min(44px,calc(2*var(--ag-panel-padding)+var(--ag-control-h)-2px))]"
                  size="icon-sm"
                  hitArea="large"
                />
              }
            >
              <XIcon />
              <span className="sr-only">Close</span>
            </SheetPrimitive.Close>
          )}
        </SheetPrimitive.Popup>
      </SheetPortal>
    </DensityContext.Provider>
  );
}

type SheetHeaderProps = ComponentProps<"div"> & IDensityProps;

function SheetHeader({ density, className, ...props }: SheetHeaderProps): ReactElement {
  return (
    <div
      data-density={density}
      data-slot="sheet-header"
      // The header ends 12px before the corner Close button, so a long title wraps instead of running under it, and
      // starts its title lower where the button is taller than the title's line, so the two share a centre line.
      className={cn(
        "flex flex-col gap-0.5 p-panel in-data-close-button:min-h-[calc(2*var(--ag-panel-padding)+var(--ag-control-h)-2px)] in-data-close-button:pt-[calc(var(--ag-panel-padding)+max(0px,(var(--ag-control-h)-2px-var(--ag-text)*1.375)/2))] in-data-close-button:pe-[calc(var(--ag-panel-padding)+var(--ag-control-h)+0.75rem)]",
        className,
      )}
      {...props}
    />
  );
}

type SheetFooterProps = ComponentProps<"div"> & IDensityProps;

function SheetFooter({ density, className, ...props }: SheetFooterProps): ReactElement {
  return (
    <div
      data-density={density}
      data-slot="sheet-footer"
      className={cn("mt-auto flex flex-col gap-2 p-panel", className)}
      {...props}
    />
  );
}

type SheetTitleProps = SheetPrimitive.Title.Props & IDensityProps;

function SheetTitle({ density, className, ...props }: SheetTitleProps): ReactElement {
  return (
    <SheetPrimitive.Title
      data-density={density}
      data-slot="sheet-title"
      className={(state) =>
        cn(
          "text-base leading-snug font-medium text-foreground",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

type SheetDescriptionProps = SheetPrimitive.Description.Props & IDensityProps;

function SheetDescription({ density, className, ...props }: SheetDescriptionProps): ReactElement {
  return (
    <SheetPrimitive.Description
      data-density={density}
      data-slot="sheet-description"
      className={(state) =>
        cn("text-sm text-muted-foreground", typeof className === "function" ? className(state) : className)
      }
      {...props}
    />
  );
}

export { Sheet, SheetTrigger, SheetClose, SheetContent, SheetHeader, SheetFooter, SheetTitle, SheetDescription };
