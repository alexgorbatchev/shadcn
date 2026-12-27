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
import { Select as SelectPrimitive } from "@base-ui/react/select";
import { useDirection } from "@base-ui/react/direction-provider";
import { cn } from "../utils/cn.js";
import { wrapControlText } from "../utils/wrapControlText.js";
import { ChevronDownIcon, CheckIcon, ChevronUpIcon } from "lucide-react";

function Select<Value, Multiple extends boolean | undefined = false>({
  analytics,
  ...props
}: SelectPrimitive.Root.Props<Value, Multiple> & IAnalyticsProps): ReactElement {
  const onValueChange = useAnalyticsCallback("Select", analytics, { name: "ui.change-request" }, props.onValueChange);
  const onOpenChange = useAnalyticsCallback(
    "Select",
    analytics,
    (open, _details) => ({ name: "ui.open-request", open }),
    props.onOpenChange,
  );
  return <SelectPrimitive.Root<Value, Multiple> {...props} onValueChange={onValueChange} onOpenChange={onOpenChange} />;
}

type SelectGroupProps = SelectPrimitive.Group.Props & IDensityProps;

function SelectGroup({ density, className, ...props }: SelectGroupProps): ReactElement {
  return (
    <SelectPrimitive.Group
      data-density={density}
      data-slot="select-group"
      className={(state) => cn("scroll-my-1 p-1", typeof className === "function" ? className(state) : className)}
      {...props}
    />
  );
}

type SelectValueProps = SelectPrimitive.Value.Props & IDensityProps;

function SelectValue({ density, className, children, ...props }: SelectValueProps): ReactElement {
  // The primitive resolves labels from `items`, `placeholder` and function children itself, so their text is only
  // available to wrap for trimming when the element renders.
  return (
    <SelectPrimitive.Value
      data-density={density}
      data-slot="select-value"
      className={(state) =>
        cn(
          "flex min-w-0 flex-1 text-start control-text-trim *:data-[slot=control-label]:min-w-0 *:data-[slot=control-label]:overflow-x-clip *:data-[slot=control-label]:text-ellipsis",
          typeof className === "function" ? className(state) : className,
        )
      }
      render={({ children: label, ...valueProps }) => <span {...valueProps}>{wrapControlText(label)}</span>}
      {...props}
    >
      {typeof children === "function" ? children : wrapControlText(children)}
    </SelectPrimitive.Value>
  );
}

type SelectTriggerProps = SelectPrimitive.Trigger.Props & {
  size?: "sm" | "default";
} & IDensityProps;

function SelectTrigger({ density, className, size = "default", children, ...props }: SelectTriggerProps): ReactElement {
  return (
    <SelectPrimitive.Trigger
      data-density={density}
      data-slot="select-trigger"
      data-size={size}
      className={(state) =>
        cn(
          "relative touch-target flex w-fit max-w-full items-center justify-between gap-control-gap rounded-sm border border-input bg-field py-2 pe-control-icon-x ps-control-x text-base whitespace-nowrap transition-colors outline-none select-none focus-visible:not-aria-invalid:border-focus focus-visible:not-aria-invalid:ring-(length:--focus-extra) focus-visible:ring-focus disabled:cursor-not-allowed disabled:border-dashed disabled:border-muted-foreground disabled:bg-transparent disabled:text-muted-foreground data-readonly:not-data-disabled:bg-muted data-readonly:not-data-disabled:not-focus-visible:not-aria-invalid:border-border aria-invalid:border-destructive aria-invalid:focus-visible:field-error-focus data-placeholder:text-faint-foreground data-[size=default]:h-control data-[size=sm]:h-control-sm data-[size=sm]:rounded-sm data-[size=sm]:text-sm *:data-[slot=select-value]:overflow-x-clip *:data-[slot=select-value]:overflow-y-visible *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-control-gap [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[min(1rem,16px)]",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    >
      {children}
      <SelectPrimitive.Icon
        render={<ChevronDownIcon className="pointer-events-none size-[min(1rem,16px)] text-muted-foreground" />}
      />
    </SelectPrimitive.Trigger>
  );
}

type SelectContentProps = SelectPrimitive.Popup.Props &
  Pick<SelectPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset" | "alignItemWithTrigger"> &
  IDensityProps & {
    /** The trigger's size. A popup laid over its trigger then draws the options in the same text size as the value. */
    size?: "sm" | "default";
  };

function SelectContent({
  density,
  className,
  children,
  side = "bottom",
  sideOffset = 4,
  align = "start",
  alignOffset = 0,
  alignItemWithTrigger = true,
  size = "default",
  ...props
}: SelectContentProps): ReactElement {
  const resolvedDensity = useDensity(density);
  const direction = useDirection();
  const container = usePortalContainer();
  const portal = usePortalNode();

  return (
    <DensityContext.Provider value={resolvedDensity}>
      <SelectPrimitive.Portal container={container} ref={portal.ref}>
        <PortalProvider container={portal.node}>
          <SelectPrimitive.Positioner
            side={side}
            sideOffset={sideOffset}
            align={align}
            alignOffset={alignOffset}
            alignItemWithTrigger={alignItemWithTrigger}
            className="isolate "
          >
            <SelectPrimitive.Popup
              dir={direction}
              data-density={resolvedDensity}
              data-slot="select-content"
              data-size={size}
              data-align-trigger={alignItemWithTrigger}
              className={(state) =>
                cn(
                  "group/select-content relative isolate max-h-(--available-height) w-max min-w-[min(var(--available-width),max(--spacing(36),var(--anchor-width)))] max-w-(--available-width) origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-md bg-popover text-popover-foreground border border-frame-edge shadow-frame duration-120 data-[align-trigger=true]:animate-none data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 motion-reduce:animate-none",
                  typeof className === "function" ? className(state) : className,
                )
              }
              {...props}
            >
              <SelectScrollUpButton />
              {/* As much scroll padding as a scroll arrow is tall, so an option reached by keyboard stops clear of the arrow. */}
              <SelectPrimitive.List className="scroll-py-6 has-[>[data-slot=select-item]]:not-has-[>[data-slot=select-group]]:p-1">
                {children}
              </SelectPrimitive.List>
              <SelectScrollDownButton />
            </SelectPrimitive.Popup>
          </SelectPrimitive.Positioner>
        </PortalProvider>
      </SelectPrimitive.Portal>
    </DensityContext.Provider>
  );
}

type SelectLabelProps = SelectPrimitive.GroupLabel.Props & IDensityProps;

function SelectLabel({ density, className, ...props }: SelectLabelProps): ReactElement {
  return (
    <SelectPrimitive.GroupLabel
      data-density={density}
      data-slot="select-label"
      className={(state) =>
        cn(
          "pe-1.5 ps-[calc(var(--ag-control-x)-4px)] py-1 text-xs font-medium text-muted-foreground",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

type SelectItemProps = SelectPrimitive.Item.Props & IDensityProps;

function SelectItem({ density, className, children, ...props }: SelectItemProps): ReactElement {
  return (
    <SelectPrimitive.Item
      data-density={density}
      data-slot="select-item"
      // The start padding makes up the trigger's text inset with the group's 4px, so a popup laid over its trigger shares
      // both its edges and its text's start.
      className={(state) =>
        cn(
          "relative flex min-h-(--ag-item-min-h) w-full cursor-default items-center gap-control-gap rounded-md py-1 pe-[calc(max(4px,var(--ag-control-x)-4px)+1.5rem)] ps-[calc(var(--ag-control-x)-4px)] text-base group-data-[size=sm]/select-content:text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    >
      <SelectPrimitive.ItemText className="flex min-w-0 flex-1 items-center gap-2 wrap-break-word control-text-trim">
        {wrapControlText(children)}
      </SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator
        data-slot="select-item-indicator"
        render={
          <span className="pointer-events-none absolute end-[max(4px,calc(var(--ag-control-x)-4px))] flex size-4 items-center justify-center" />
        }
      >
        <CheckIcon className="pointer-events-none" />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  );
}

type SelectSeparatorProps = SelectPrimitive.Separator.Props & IDensityProps;

function SelectSeparator({ density, className, ...props }: SelectSeparatorProps): ReactElement {
  return (
    <SelectPrimitive.Separator
      data-density={density}
      data-slot="select-separator"
      className={(state) =>
        cn(
          "pointer-events-none -mx-1 my-1 h-px bg-border",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

type SelectScrollUpButtonProps = ComponentProps<typeof SelectPrimitive.ScrollUpArrow> & IDensityProps;

function SelectScrollUpButton({ density, className, ...props }: SelectScrollUpButtonProps): ReactElement {
  return (
    <SelectPrimitive.ScrollUpArrow
      data-density={density}
      data-slot="select-scroll-up-button"
      className={(state) =>
        cn(
          "top-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    >
      <ChevronUpIcon />
    </SelectPrimitive.ScrollUpArrow>
  );
}

type SelectScrollDownButtonProps = ComponentProps<typeof SelectPrimitive.ScrollDownArrow> & IDensityProps;

function SelectScrollDownButton({ density, className, ...props }: SelectScrollDownButtonProps): ReactElement {
  return (
    <SelectPrimitive.ScrollDownArrow
      data-density={density}
      data-slot="select-scroll-down-button"
      className={(state) =>
        cn(
          "bottom-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    >
      <ChevronDownIcon />
    </SelectPrimitive.ScrollDownArrow>
  );
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
};
