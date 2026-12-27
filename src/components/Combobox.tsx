import { DensityContext } from "../density/DensityContext.js";
import type { IAnalyticsProps } from "../analytics/types.js";
import { useAnalyticsCallback } from "../hooks/useAnalyticsCallback.js";
import { useDensity } from "../hooks/useDensity.js";
import { usePortalContainer } from "../hooks/usePortalContainer.js";
import { usePortalNode } from "../hooks/usePortalNode.js";
import { PortalProvider } from "./PortalProvider.js";
import type { IDensityProps } from "../density/types.js";
import { createContext, use, useState, type ComponentPropsWithRef, type ReactElement } from "react";
import { useDirection } from "@base-ui/react/direction-provider";
import { Combobox as ComboboxPrimitive } from "@base-ui/react/combobox";
import { cn } from "../utils/cn.js";
import { wrapControlText } from "../utils/wrapControlText.js";

import { Button } from "./Button.js";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "./InputGroup.js";
import { ChevronDownIcon, XIcon, CheckIcon } from "lucide-react";

interface IComboboxHighlight {
  isKeyboard: boolean;
  setIsKeyboard: (isKeyboard: boolean) => void;
}

/** Whether the keyboard moved the highlight last. Focus stays in the input, so the rows cannot tell by themselves. */
const ComboboxHighlightContext = createContext<IComboboxHighlight | null>(null);

function Combobox<Value, Multiple extends boolean | undefined = false, Item = Value>({
  analytics,
  ...props
}: ComboboxPrimitive.Root.Props<Value, Multiple, Item> & IAnalyticsProps): ReactElement {
  const onValueChange = useAnalyticsCallback("Combobox", analytics, { name: "ui.change-request" }, props.onValueChange);
  const onOpenChange = useAnalyticsCallback(
    "Combobox",
    analytics,
    (open, _details) => ({ name: "ui.open-request", open }),
    props.onOpenChange,
  );
  const [isKeyboard, setIsKeyboard] = useState(false);
  return (
    <ComboboxHighlightContext value={{ isKeyboard, setIsKeyboard }}>
      <ComboboxPrimitive.Root<Value, Multiple, Item>
        {...props}
        onValueChange={onValueChange}
        onOpenChange={(open, details) => {
          // Typing opens the list after it has set the source, so only closing and the arrow keys decide here.
          if (!open) setIsKeyboard(false);
          else if (details.reason === "list-navigation") setIsKeyboard(true);
          onOpenChange(open, details);
        }}
        onInputValueChange={(value, details) => {
          if (details.reason === "input-change") setIsKeyboard(true);
          props.onInputValueChange?.(value, details);
        }}
        onItemHighlighted={(item, details) => {
          if (details.reason === "keyboard") setIsKeyboard(true);
          props.onItemHighlighted?.(item, details);
        }}
      />
    </ComboboxHighlightContext>
  );
}

function ComboboxValue({ ...props }: ComboboxPrimitive.Value.Props): ReactElement {
  return <ComboboxPrimitive.Value {...props} />;
}

type ComboboxTriggerProps = ComboboxPrimitive.Trigger.Props & IDensityProps;

function ComboboxTrigger({ density, className, children, ...props }: ComboboxTriggerProps): ReactElement {
  return (
    <ComboboxPrimitive.Trigger
      data-density={density}
      data-slot="combobox-trigger"
      className={(state) =>
        cn("[&_svg:not([class*='size-'])]:size-4", typeof className === "function" ? className(state) : className)
      }
      {...props}
    >
      {children}
      <ChevronDownIcon className="pointer-events-none size-4 text-muted-foreground" />
    </ComboboxPrimitive.Trigger>
  );
}

type ComboboxClearProps = ComboboxPrimitive.Clear.Props & IDensityProps;

function ComboboxClear({ density, className, ...props }: ComboboxClearProps): ReactElement {
  return (
    <ComboboxPrimitive.Clear
      data-density={density}
      data-slot="combobox-clear"
      render={<InputGroupButton variant="ghost" size="icon-xs" />}
      className={(state) => cn(typeof className === "function" ? className(state) : className)}
      {...props}
    >
      <XIcon className="pointer-events-none size-4" />
    </ComboboxPrimitive.Clear>
  );
}

type ComboboxInputProps = ComboboxPrimitive.Input.Props & {
  showTrigger?: boolean;
  showClear?: boolean;
  frameClassName?: string;
  triggerLabel?: string;
  clearLabel?: string;
} & IDensityProps;

function ComboboxInput({
  density,
  className,
  children,
  disabled = false,
  showTrigger = true,
  showClear = false,
  frameClassName,
  triggerLabel = "Open popup",
  clearLabel = "Clear selection",
  ...props
}: ComboboxInputProps): ReactElement {
  return (
    <ComboboxPrimitive.InputGroup render={<InputGroup density={density} className={cn("w-auto", frameClassName)} />}>
      <ComboboxPrimitive.Input disabled={disabled} className={className} render={<InputGroupInput />} {...props} />
      <InputGroupAddon
        align="inline-end"
        // The arrow and the cross stand where a Select's arrow does.
        className="has-[>button]:pe-[calc(--theme(--spacing-control-icon-x)+8px-var(--inner)/2)]"
      >
        {showTrigger && (
          <InputGroupButton
            size="icon-xs"
            variant="ghost"
            render={<ComboboxTrigger />}
            aria-label={triggerLabel}
            data-density={density}
            data-slot="input-group-button"
            className="group-has-data-[slot=combobox-clear]/input-group:hidden data-pressed:bg-transparent"
            disabled={disabled}
          />
        )}
        {showClear && <ComboboxClear disabled={disabled} aria-label={clearLabel} />}
      </InputGroupAddon>
      {children}
    </ComboboxPrimitive.InputGroup>
  );
}

type ComboboxContentProps = ComboboxPrimitive.Popup.Props &
  Pick<ComboboxPrimitive.Positioner.Props, "side" | "align" | "sideOffset" | "alignOffset" | "anchor"> &
  IDensityProps;

function ComboboxContent({
  density,
  className,
  side = "bottom",
  sideOffset = 6,
  align = "start",
  alignOffset = 0,
  anchor,
  ...props
}: ComboboxContentProps): ReactElement {
  const resolvedDensity = useDensity(density);
  const direction = useDirection();
  const container = usePortalContainer();
  const portal = usePortalNode();

  return (
    <DensityContext.Provider value={resolvedDensity}>
      <ComboboxPrimitive.Portal container={container} ref={portal.ref}>
        <PortalProvider container={portal.node}>
          <ComboboxPrimitive.Positioner
            // A body portal must not expand the document while the anchor moves on resize.
            positionMethod={container ? "absolute" : "fixed"}
            side={side}
            sideOffset={sideOffset}
            align={align}
            alignOffset={alignOffset}
            anchor={anchor}
            className="isolate "
          >
            <ComboboxPrimitive.Popup
              dir={direction}
              data-density={resolvedDensity}
              data-slot="combobox-content"
              data-chips={!!anchor}
              className={(state) =>
                cn(
                  "group/combobox-content relative max-h-(--available-height) w-(--anchor-width) max-w-(--available-width) origin-(--transform-origin) overflow-hidden rounded-md bg-popover text-popover-foreground border border-frame-edge shadow-frame duration-120 *:data-[slot=input-group]:m-1 *:data-[slot=input-group]:mb-0 *:data-[slot=input-group]:h-control-frame *:data-[slot=input-group]:border-input/30 *:data-[slot=input-group]:bg-input/30 *:data-[slot=input-group]:shadow-none data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 motion-reduce:data-open:animate-none motion-reduce:data-closed:animate-none",
                  typeof className === "function" ? className(state) : className,
                )
              }
              {...props}
            />
          </ComboboxPrimitive.Positioner>
        </PortalProvider>
      </ComboboxPrimitive.Portal>
    </DensityContext.Provider>
  );
}

type ComboboxListProps = ComboboxPrimitive.List.Props & IDensityProps;

function ComboboxList({ density, className, ...props }: ComboboxListProps): ReactElement {
  const highlight = use(ComboboxHighlightContext);
  return (
    <ComboboxPrimitive.List
      data-density={density}
      data-slot="combobox-list"
      data-highlight-source={highlight?.isKeyboard ? "keyboard" : undefined}
      onPointerMoveCapture={() => highlight?.setIsKeyboard(false)}
      className={(state) =>
        cn(
          "no-scrollbar scroll-fade-b max-h-[min(calc(--spacing(72)---spacing(9)),calc(var(--available-height)---spacing(9)))] scroll-py-1 overflow-y-auto overscroll-contain p-1 data-empty:p-0",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

type ComboboxItemProps = ComboboxPrimitive.Item.Props & IDensityProps;

function ComboboxItem({ density, className, children, ...props }: ComboboxItemProps): ReactElement {
  return (
    <ComboboxPrimitive.Item
      data-density={density}
      data-slot="combobox-item"
      className={(state) =>
        cn(
          "relative flex min-h-(--ag-item-min-h) w-full cursor-default items-center gap-2 rounded-md py-1 pe-[calc(max(4px,var(--ag-control-x)-4px)+1.5rem)] ps-[calc(var(--ag-control-x)-4px)] text-base outline-hidden select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground in-data-[highlight-source=keyboard]:data-highlighted:outline-solid in-data-[highlight-source=keyboard]:data-highlighted:outline-(length:--focus-line) in-data-[highlight-source=keyboard]:data-highlighted:-outline-offset-2 in-data-[highlight-source=keyboard]:data-highlighted:outline-muted-foreground not-data-[variant=destructive]:data-highlighted:**:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 control-text-trim",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    >
      {wrapControlText(children)}
      <ComboboxPrimitive.ItemIndicator
        data-slot="select-item-indicator"
        render={
          <span className="pointer-events-none absolute end-[max(4px,calc(var(--ag-control-x)-4px))] flex size-4 items-center justify-center" />
        }
      >
        <CheckIcon className="pointer-events-none size-[min(1rem,16px)]" />
      </ComboboxPrimitive.ItemIndicator>
    </ComboboxPrimitive.Item>
  );
}

type ComboboxGroupProps = ComboboxPrimitive.Group.Props & IDensityProps;

function ComboboxGroup({ density, className, ...props }: ComboboxGroupProps): ReactElement {
  return (
    <ComboboxPrimitive.Group
      data-density={density}
      data-slot="combobox-group"
      className={(state) => cn(typeof className === "function" ? className(state) : className)}
      {...props}
    />
  );
}

type ComboboxLabelProps = ComboboxPrimitive.GroupLabel.Props & IDensityProps;

function ComboboxLabel({ density, className, ...props }: ComboboxLabelProps): ReactElement {
  return (
    <ComboboxPrimitive.GroupLabel
      data-density={density}
      data-slot="combobox-label"
      className={(state) =>
        cn(
          "pe-2 ps-[calc(var(--ag-control-x)-4px)] py-1.5 text-xs font-medium text-muted-foreground",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

function ComboboxCollection({ ...props }: ComboboxPrimitive.Collection.Props): ReactElement {
  return <ComboboxPrimitive.Collection {...props} />;
}

type ComboboxEmptyProps = ComboboxPrimitive.Empty.Props & IDensityProps;

function ComboboxEmpty({ density, className, ...props }: ComboboxEmptyProps): ReactElement {
  return (
    <ComboboxPrimitive.Empty
      data-density={density}
      data-slot="combobox-empty"
      className={(state) =>
        cn(
          "flex w-full justify-center py-2 empty:p-0 text-center text-sm text-muted-foreground",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

type ComboboxSeparatorProps = ComboboxPrimitive.Separator.Props & IDensityProps;

function ComboboxSeparator({ density, className, ...props }: ComboboxSeparatorProps): ReactElement {
  return (
    <ComboboxPrimitive.Separator
      data-density={density}
      data-slot="combobox-separator"
      className={(state) =>
        cn("-mx-1 my-1 h-px bg-border", typeof className === "function" ? className(state) : className)
      }
      {...props}
    />
  );
}

type ComboboxChipsProps = ComponentPropsWithRef<typeof ComboboxPrimitive.Chips> &
  ComboboxPrimitive.Chips.Props &
  IDensityProps;

function ComboboxChips({ density, className, ...props }: ComboboxChipsProps): ReactElement {
  return (
    <ComboboxPrimitive.Chips
      data-density={density}
      data-slot="combobox-chips"
      className={(state) =>
        cn(
          "flex min-h-control flex-wrap items-center gap-1 rounded-sm border border-input bg-field bg-clip-padding pe-control-icon-x ps-control-x py-px text-sm transition-colors focus-within:not-has-aria-invalid:border-focus focus-within:not-has-aria-invalid:ring-(length:--focus-extra) focus-within:ring-focus has-aria-invalid:border-destructive has-aria-invalid:has-[:focus-visible]:field-error-focus has-data-[slot=combobox-chip]:ps-1 has-[[data-slot=combobox-chip-input]:disabled]:cursor-not-allowed has-[[data-slot=combobox-chip-input]:disabled]:border-dashed has-[[data-slot=combobox-chip-input]:disabled]:border-muted-foreground has-[[data-slot=combobox-chip-input]:disabled]:bg-transparent has-[[data-slot=combobox-chip-input][readonly]:not(:disabled)]:bg-muted has-[[data-slot=combobox-chip-input][readonly]:not(:disabled,:focus-visible,[aria-invalid=true])]:border-border",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

type ComboboxChipProps = ComboboxPrimitive.Chip.Props & {
  showRemove?: boolean;
  removeLabel?: string;
} & IDensityProps;

function ComboboxChip({
  density,
  className,
  children,
  showRemove = true,
  removeLabel = "Remove item",
  ...props
}: ComboboxChipProps): ReactElement {
  return (
    <ComboboxPrimitive.Chip
      data-density={density}
      data-slot="combobox-chip"
      className={(state) =>
        cn(
          "flex h-tag w-fit items-center justify-center gap-1 rounded-sm bg-muted px-1.5 text-xs font-medium whitespace-nowrap text-foreground data-disabled:pointer-events-none data-disabled:cursor-not-allowed data-disabled:text-muted-foreground has-data-[slot=combobox-chip-remove]:pe-0 control-text-trim",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    >
      {wrapControlText(children)}
      {showRemove && (
        <ComboboxPrimitive.ChipRemove
          render={<Button variant="outline" size="icon-xs" />}
          className="size-tag text-muted-foreground"
          data-slot="combobox-chip-remove"
          aria-label={removeLabel}
        >
          <XIcon className="pointer-events-none" />
        </ComboboxPrimitive.ChipRemove>
      )}
    </ComboboxPrimitive.Chip>
  );
}

type ComboboxChipsInputProps = ComboboxPrimitive.Input.Props & IDensityProps;

function ComboboxChipsInput({ density, className, ...props }: ComboboxChipsInputProps): ReactElement {
  return (
    <ComboboxPrimitive.Input
      data-density={density}
      data-slot="combobox-chip-input"
      size={props.placeholder?.length || 8}
      className={(state) =>
        cn(
          "h-tag field-sizing-content max-w-full min-w-[min(100%,4rem)] flex-auto bg-transparent py-0 text-base leading-none text-ellipsis outline-none placeholder:text-faint-foreground disabled:cursor-not-allowed disabled:text-muted-foreground",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

export {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxGroup,
  ComboboxLabel,
  ComboboxCollection,
  ComboboxEmpty,
  ComboboxSeparator,
  ComboboxChips,
  ComboboxChip,
  ComboboxChipsInput,
  ComboboxTrigger,
  ComboboxValue,
};
