"use client";
import { DensityContext } from "../density/DensityContext.js";
import type { IAnalyticsProps } from "../analytics/types.js";
import { useAnalyticsCallback } from "../hooks/useAnalyticsCallback.js";
import { XIcon } from "lucide-react";

import { useDensity } from "../hooks/useDensity.js";
import { usePortalContainer } from "../hooks/usePortalContainer.js";
import { usePortalNode } from "../hooks/usePortalNode.js";
import { PortalProvider } from "./PortalProvider.js";
import type { IDensityProps } from "../density/types.js";
import type { ComponentProps, ReactElement } from "react";
import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog";
import { useDirection } from "@base-ui/react/direction-provider";
import { useMergedRefs } from "@base-ui/utils/useMergedRefs";
import { cn } from "../utils/cn.js";
import { keepAboveKeyboard } from "../utils/keepAboveKeyboard.js";

import { Button } from "./Button.js";

function AlertDialog<Payload>({
  analytics,
  ...props
}: AlertDialogPrimitive.Root.Props<Payload> & IAnalyticsProps): ReactElement {
  const trackedOnOpenChange = useAnalyticsCallback(
    "AlertDialog",
    analytics,
    (open, _details) => ({ name: "ui.open-request", open }),
    props.onOpenChange,
  );

  return <AlertDialogPrimitive.Root data-slot="alert-dialog" {...props} onOpenChange={trackedOnOpenChange} />;
}

function AlertDialogTrigger<Payload>({ ...props }: AlertDialogPrimitive.Trigger.Props<Payload>): ReactElement {
  return <AlertDialogPrimitive.Trigger data-slot="alert-dialog-trigger" {...props} />;
}

function AlertDialogPortal({ container, ref, children, ...props }: AlertDialogPrimitive.Portal.Props): ReactElement {
  const resolvedContainer = usePortalContainer(container);
  const portal = usePortalNode(ref);
  return (
    <AlertDialogPrimitive.Portal
      data-slot="alert-dialog-portal"
      container={resolvedContainer}
      ref={portal.ref}
      {...props}
    >
      <PortalProvider container={portal.node}>{children}</PortalProvider>
    </AlertDialogPrimitive.Portal>
  );
}

type AlertDialogOverlayProps = AlertDialogPrimitive.Backdrop.Props & IDensityProps;

function AlertDialogOverlay({ density, className, ...props }: AlertDialogOverlayProps): ReactElement {
  const resolvedDensity = useDensity(density);

  return (
    <AlertDialogPrimitive.Backdrop
      // Base UI leaves out the backdrop of a nested dialog, which would leave the dialog under it looking active.
      forceRender
      data-density={resolvedDensity}
      data-slot="alert-dialog-overlay"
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

type AlertDialogContentProps = AlertDialogPrimitive.Popup.Props & {
  size?: "default" | "sm";
} & IDensityProps;

function AlertDialogContent({
  density,
  className,
  size = "default",
  ref,
  ...props
}: AlertDialogContentProps): ReactElement {
  const resolvedDensity = useDensity(density);
  const direction = useDirection();
  const popupRef = useMergedRefs(ref, keepAboveKeyboard);

  return (
    <DensityContext.Provider value={resolvedDensity}>
      <AlertDialogPortal>
        <AlertDialogOverlay />
        <AlertDialogPrimitive.Popup
          ref={popupRef}
          dir={direction}
          data-density={resolvedDensity}
          data-slot="alert-dialog-content"
          data-scroll="none"
          data-size={size}
          className={(state) =>
            cn(
              "group/alert-dialog-content fixed inset-x-0 top-(--visible-top,0px) bottom-(--visible-bottom,0px) m-auto flex h-fit min-h-0 max-h-[calc(var(--visible-height,100dvh)-2rem)] w-[calc(100%-2rem)] flex-col gap-panel rounded-md bg-popover p-panel text-sm text-popover-foreground border border-frame-edge shadow-frame transition-none duration-120 outline-none data-[size=default]:max-w-xs data-[size=sm]:max-w-xs data-[size=default]:sm:max-w-sm data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 motion-reduce:data-open:animate-none motion-reduce:data-closed:animate-none",
              typeof className === "function" ? className(state) : className,
            )
          }
          {...props}
        />
      </AlertDialogPortal>
    </DensityContext.Provider>
  );
}

type AlertDialogHeaderProps = ComponentProps<"div"> & IDensityProps;

function AlertDialogHeader({ density, className, ...props }: AlertDialogHeaderProps): ReactElement {
  return (
    <div
      data-density={density}
      data-slot="alert-dialog-header"
      className={cn(
        "grid shrink-0 grid-rows-[auto_1fr] place-items-start gap-control-gap text-start has-data-[slot=alert-dialog-media]:grid-rows-[auto_auto_1fr] has-data-[slot=alert-dialog-media]:gap-x-4 sm:group-data-[size=default]/alert-dialog-content:has-data-[slot=alert-dialog-media]:grid-cols-[auto_1fr] sm:group-data-[size=default]/alert-dialog-content:has-data-[slot=alert-dialog-media]:grid-rows-[auto_1fr]",
        className,
      )}
      {...props}
    />
  );
}

type AlertDialogFooterProps = ComponentProps<"div"> & IDensityProps;

function AlertDialogFooter({ density, className, ...props }: AlertDialogFooterProps): ReactElement {
  return (
    <div
      data-density={density}
      data-slot="alert-dialog-footer"
      className={cn(
        "-mx-panel -mb-panel flex shrink-0 flex-wrap justify-end gap-2 rounded-b-md border-t bg-muted/50 p-panel group-data-[size=sm]/alert-dialog-content:grid group-data-[size=sm]/alert-dialog-content:grid-cols-2",
        className,
      )}
      {...props}
    />
  );
}

type AlertDialogMediaProps = ComponentProps<"div"> & IDensityProps;

function AlertDialogMedia({ density, className, ...props }: AlertDialogMediaProps): ReactElement {
  return (
    <div
      data-density={density}
      data-slot="alert-dialog-media"
      className={cn(
        "mb-2 inline-flex size-10 items-center justify-center rounded-md bg-muted sm:group-data-[size=default]/alert-dialog-content:row-span-2 sm:group-data-[size=default]/alert-dialog-content:mb-0 *:[svg:not([class*='size-'])]:size-control-xs",
        className,
      )}
      {...props}
    />
  );
}

type AlertDialogTitleProps = ComponentProps<typeof AlertDialogPrimitive.Title> & IDensityProps;

function AlertDialogTitle({ density, className, ...props }: AlertDialogTitleProps): ReactElement {
  return (
    <AlertDialogPrimitive.Title
      data-density={density}
      data-slot="alert-dialog-title"
      className={(state) =>
        cn(
          "text-base leading-snug font-medium sm:group-data-[size=default]/alert-dialog-content:group-has-data-[slot=alert-dialog-media]/alert-dialog-content:col-start-2",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

type AlertDialogDescriptionProps = ComponentProps<typeof AlertDialogPrimitive.Description> & IDensityProps;

function AlertDialogDescription({ density, className, ...props }: AlertDialogDescriptionProps): ReactElement {
  return (
    <AlertDialogPrimitive.Description
      data-density={density}
      data-slot="alert-dialog-description"
      className={(state) =>
        cn(
          "text-sm text-pretty text-muted-foreground *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

function AlertDialogAction({ density, className, ...props }: ComponentProps<typeof Button>): ReactElement {
  return <Button data-density={density} data-slot="alert-dialog-action" className={className} {...props} />;
}

type AlertDialogCancelProps = AlertDialogPrimitive.Close.Props &
  Pick<ComponentProps<typeof Button>, "variant" | "size"> &
  IDensityProps;

function AlertDialogCancel({
  density,
  className,
  variant = "outline",
  size = "default",
  children,
  ...props
}: AlertDialogCancelProps): ReactElement {
  return (
    <AlertDialogPrimitive.Close
      data-density={density}
      data-slot="alert-dialog-cancel"
      className={className}
      render={<Button variant={variant} size={size} />}
      {...props}
    >
      {/* A label composed by the caller brings its own icon. */}
      {typeof children === "string" && <XIcon aria-hidden="true" data-icon="inline-start" />}
      {children}
    </AlertDialogPrimitive.Close>
  );
}

export {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogOverlay,
  AlertDialogPortal,
  AlertDialogTitle,
  AlertDialogTrigger,
};
