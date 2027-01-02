import { DensityContext } from "../density/DensityContext.js";
import type { IAnalyticsProps } from "../analytics/types.js";
import { useAnalyticsCallback } from "../hooks/useAnalyticsCallback.js";
import { useDensity } from "../hooks/useDensity.js";
import { usePortalContainer } from "../hooks/usePortalContainer.js";
import { usePortalNode } from "../hooks/usePortalNode.js";
import { PortalProvider } from "./PortalProvider.js";
import type { IDensityProps } from "../density/types.js";
import type { ComponentProps, ReactElement } from "react";
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { useDirection } from "@base-ui/react/direction-provider";
import { useMergedRefs } from "@base-ui/utils/useMergedRefs";
import { cn } from "../utils/cn.js";
import { keepAboveKeyboard } from "../utils/keepAboveKeyboard.js";

import { Button } from "./Button.js";
import { XIcon } from "lucide-react";

function Dialog<Payload>({ analytics, ...props }: DialogPrimitive.Root.Props<Payload> & IAnalyticsProps): ReactElement {
  const trackedOnOpenChange = useAnalyticsCallback(
    "Dialog",
    analytics,
    (open, _details) => ({ name: "ui.open-request", open }),
    props.onOpenChange,
  );

  return <DialogPrimitive.Root data-slot="dialog" {...props} onOpenChange={trackedOnOpenChange} />;
}

function DialogTrigger<Payload>({ ...props }: DialogPrimitive.Trigger.Props<Payload>): ReactElement {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />;
}

function DialogPortal({ container, ref, children, ...props }: DialogPrimitive.Portal.Props): ReactElement {
  const resolvedContainer = usePortalContainer(container);
  const portal = usePortalNode(ref);
  return (
    <DialogPrimitive.Portal data-slot="dialog-portal" container={resolvedContainer} ref={portal.ref} {...props}>
      <PortalProvider container={portal.node}>{children}</PortalProvider>
    </DialogPrimitive.Portal>
  );
}

function DialogClose({ ...props }: DialogPrimitive.Close.Props): ReactElement {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />;
}

type DialogOverlayProps = DialogPrimitive.Backdrop.Props & IDensityProps;

function DialogOverlay({ density, className, ...props }: DialogOverlayProps): ReactElement {
  const resolvedDensity = useDensity(density);

  return (
    <DialogPrimitive.Backdrop
      // Base UI leaves out the backdrop of a nested dialog, which would leave the dialog under it looking active.
      forceRender
      data-density={resolvedDensity}
      data-slot="dialog-overlay"
      className={(state) =>
        cn(
          "fixed inset-0 isolate bg-backdrop duration-120 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 motion-reduce:data-open:animate-none motion-reduce:data-closed:animate-none",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

type DialogContentProps = DialogPrimitive.Popup.Props & {
  showCloseButton?: boolean;
  size?: "default" | "wide" | "narrow" | "fullscreen";
} & IDensityProps;

function DialogContent({
  density,
  className,
  children,
  showCloseButton = true,
  size = "default",
  ref,
  ...props
}: DialogContentProps): ReactElement {
  const resolvedDensity = useDensity(density);
  const direction = useDirection();
  const popupRef = useMergedRefs(ref, keepAboveKeyboard);

  return (
    <DensityContext.Provider value={resolvedDensity}>
      <DialogPortal>
        <DialogOverlay />
        <DialogPrimitive.Popup
          ref={popupRef}
          dir={direction}
          data-density={resolvedDensity}
          data-slot="dialog-content"
          data-scroll="none"
          data-close-button={showCloseButton ? "" : undefined}
          className={(state) =>
            cn(
              // `duration-120` times the opening and closing animations. Without `transition-none` it would also make the
              // popup trail the on-screen keyboard.
              "fixed inset-x-0 top-(--visible-top,0px) bottom-(--visible-bottom,0px) flex min-h-0 w-full flex-col gap-panel overscroll-contain bg-popover p-panel text-sm text-popover-foreground border border-frame-edge shadow-frame transition-none duration-120 outline-none data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 motion-reduce:data-open:animate-none motion-reduce:data-closed:animate-none",
              "data-close-button:[&>[data-slot=dialog-title]:first-child]:min-h-control-sm data-close-button:[&>[data-slot=dialog-title]:first-child]:pt-[max(0px,calc((var(--ag-control-h)-2px-1lh)/2))] data-close-button:[&>[data-slot=dialog-title]:first-child]:pe-[calc(var(--ag-control-h)+0.75rem)]",
              size === "fullscreen"
                ? "h-(--visible-height,100dvh) max-h-(--visible-height,100dvh) max-w-none rounded-none"
                : cn(
                    "m-auto h-fit max-h-[calc(var(--visible-height,100dvh)-2rem)] max-w-[calc(100%-2rem)] rounded-md",
                    size === "wide" ? "sm:max-w-xl" : size === "narrow" ? "sm:max-w-48" : "sm:max-w-sm",
                  ),
              typeof className === "function" ? className(state) : className,
            )
          }
          {...props}
        >
          {children}
          {showCloseButton && (
            <DialogPrimitive.Close
              data-slot="dialog-close"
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
            </DialogPrimitive.Close>
          )}
        </DialogPrimitive.Popup>
      </DialogPortal>
    </DensityContext.Provider>
  );
}

type DialogHeaderProps = ComponentProps<"div"> & IDensityProps;

function DialogHeader({ density, className, ...props }: DialogHeaderProps): ReactElement {
  return (
    <div
      data-density={density}
      data-slot="dialog-header"
      // The header ends 12px before the corner Close button, so a long title truncates instead of running under it, and
      // starts its title lower where the button is taller than the title's line, so the two share a centre line.
      className={cn(
        "flex shrink-0 flex-col gap-1 in-data-close-button:min-h-control-sm in-data-close-button:pt-[max(0px,calc((var(--ag-control-h)-2px-var(--ag-text)*1.375)/2))] in-data-close-button:pe-[calc(var(--ag-control-h)+0.75rem)]",
        className,
      )}
      {...props}
    />
  );
}

type DialogFooterProps = ComponentProps<"div"> & {
  showCloseButton?: boolean;
} & IDensityProps;

function DialogFooter({
  density,
  className,
  showCloseButton = false,
  children,
  ...props
}: DialogFooterProps): ReactElement {
  return (
    <div
      data-density={density}
      data-slot="dialog-footer"
      className={cn(
        "-mx-panel -mb-panel flex shrink-0 flex-wrap justify-end gap-2 rounded-b-md border-t bg-muted/50 p-panel",
        className,
      )}
      {...props}
    >
      {children}
      {showCloseButton && (
        <DialogPrimitive.Close render={<Button variant="outline" />}>
          <XIcon aria-hidden="true" data-icon="inline-start" />
          Close
        </DialogPrimitive.Close>
      )}
    </div>
  );
}

type DialogTitleProps = DialogPrimitive.Title.Props & IDensityProps;

function DialogTitle({ density, className, ...props }: DialogTitleProps): ReactElement {
  return (
    <DialogPrimitive.Title
      data-density={density}
      data-slot="dialog-title"
      className={(state) =>
        cn("text-base leading-snug font-medium", typeof className === "function" ? className(state) : className)
      }
      {...props}
    />
  );
}

type DialogDescriptionProps = DialogPrimitive.Description.Props & IDensityProps;

function DialogDescription({ density, className, ...props }: DialogDescriptionProps): ReactElement {
  return (
    <DialogPrimitive.Description
      data-density={density}
      data-slot="dialog-description"
      className={(state) =>
        cn(
          "text-sm text-muted-foreground *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
};
