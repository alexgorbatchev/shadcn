import type { IAnalyticsProps } from "../analytics/types.js";
import { useAnalyticsCallback } from "../hooks/useAnalyticsCallback.js";
import { useAnalyticsInput } from "../hooks/useAnalyticsInput.js";
import { useToolbarMovedItem, useToolbarPart } from "../hooks/useToolbarPart.js";
import { useToolbarOverflow } from "../hooks/useToolbarOverflow.js";
import { use, useMemo, useState, type ReactElement } from "react";
import type { IDensityProps } from "../density/types.js";
import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { Toolbar as ToolbarPrimitive } from "@base-ui/react/toolbar";
import { createToolbarMovedItemStore } from "../toolbar/createToolbarMovedItemStore.js";
import { ToolbarDisabledContext } from "../toolbar/ToolbarDisabledContext.js";
import { ToolbarOverflowContext } from "../toolbar/ToolbarOverflowContext.js";
import { cn } from "../utils/cn.js";
import { wrapControlText } from "../utils/wrapControlText.js";
import { buttonVariants } from "./Button.js";
import { Input } from "./Input.js";
import { ToolbarOverflowMenu } from "./ToolbarOverflowMenu.js";

type ToolbarProps = ToolbarPrimitive.Root.Props &
  IDensityProps & {
    /** `framed` (the default) draws a card around the controls; `plain` lays them out inside another surface. */
    variant?: "framed" | "plain";
    /**
     * Names the button that opens the menu with the controls that do not fit. "More actions" by default.
     */
    overflowLabel?: string;
    /**
     * The element that gets focus after someone uses a control from that menu, such as the editor the toolbar works on.
     * The menu's button gets it by default, and always after Escape.
     */
    overflowFinalFocus?: () => HTMLElement | null;
  };

/**
 * A row or column of controls with one tab stop; the arrow keys move between them. `ToolbarButton` and `ToolbarLink`
 * controls that do not fit a horizontal toolbar move into a menu at its end, the last ones first, and come back when
 * there is room. A control that a menu item cannot stand for stays in the toolbar: a `ToolbarInput`, a button that opens
 * a popup or has its own `render`, and any other element.
 */
function Toolbar({
  density,
  className,
  variant = "framed",
  overflowLabel = "More actions",
  overflowFinalFocus,
  children,
  ...props
}: ToolbarProps): ReactElement {
  const hasOverflow = props.orientation !== "vertical";
  const { menuSlotRef, overflow } = useToolbarOverflow(hasOverflow);
  const [store] = useState(createToolbarMovedItemStore);
  const { hiddenIds } = overflow;
  const overflowContext = useMemo(
    () => (hasOverflow ? { hiddenIds, store, menuSlotRef } : null),
    [hasOverflow, hiddenIds, store, menuSlotRef],
  );
  return (
    <ToolbarPrimitive.Root
      data-density={density}
      data-slot="toolbar"
      data-scroll="none"
      data-variant={variant}
      className={(state) =>
        cn(
          "flex max-w-full min-w-0 gap-control-gap rounded-sm text-card-foreground data-[orientation=vertical]:flex-col",
          variant === "framed" && "border border-border bg-card p-1",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    >
      <ToolbarDisabledContext value={props.disabled ?? false}>
        <ToolbarOverflowContext value={overflowContext}>{children}</ToolbarOverflowContext>
      </ToolbarDisabledContext>
      {hasOverflow && (
        <span ref={menuSlotRef} data-slot="toolbar-overflow" className="flex shrink-0" hidden={!overflow.moved.length}>
          {overflow.moved.length > 0 ? (
            <ToolbarOverflowMenu
              density={density}
              label={overflowLabel}
              overflow={overflow}
              store={store}
              menuSlotRef={menuSlotRef}
              finalFocus={overflowFinalFocus}
            />
          ) : (
            // Holds the menu button's size, so the toolbar can tell what fits beside it.
            <span className={buttonVariants({ variant: "outline", size: "icon" })} />
          )}
        </span>
      )}
    </ToolbarPrimitive.Root>
  );
}

/**
 * `outline` (the default) gives a text action a visible boundary at rest. `ghost` is borderless and is only for
 * icon-only buttons whose icon identifies them as controls, such as a formatting toolbar.
 */
type ToolbarItemVariant = "outline" | "ghost";

interface IToolbarItemVariantProps {
  /** `outline` (the default) for text actions; `ghost` only for icon-only buttons. */
  variant?: ToolbarItemVariant;
  /** `default` fits a text label; `icon` is the square for an icon alone, whose control needs an `aria-label`. */
  size?: "default" | "icon";
}

// A pressed toggle carries a 3:1 boundary and a tint, so its state does not rest on a faint fill alone.
const pressedClasses = "aria-pressed:border-primary aria-pressed:bg-primary/15 aria-pressed:text-foreground";

// In a vertical toolbar each tool spans the group, so its label starts at the shared leading edge instead of centring.
const verticalClasses = "data-[orientation=vertical]:justify-start";

function ToolbarButton({
  analytics,
  density,
  className,
  variant = "outline",
  size = "default",
  children,
  ...props
}: ToolbarPrimitive.Button.Props & IDensityProps & IAnalyticsProps & IToolbarItemVariantProps): ReactElement {
  const trackedOnClick = useAnalyticsCallback("ToolbarButton", analytics, { name: "ui.activate" }, props.onClick);
  const isDisabled = use(ToolbarDisabledContext) || Boolean(props.disabled);
  const pressed = props["aria-pressed"];
  // The popup, role or element that such a button brings has no counterpart in a menu item.
  const isPinned =
    props.render !== undefined ||
    props.role !== undefined ||
    props["aria-haspopup"] !== undefined ||
    props["aria-expanded"] !== undefined ||
    pressed === "mixed" ||
    Boolean(props.hidden);
  const part = useToolbarPart("item", isPinned);
  useToolbarMovedItem(part, {
    children,
    label: props["aria-label"] ?? props.title,
    isPressed: pressed === undefined ? undefined : pressed === true || pressed === "true",
    isDisabled,
  });
  const classes = cn(
    buttonVariants({ variant, size }),
    pressedClasses,
    size === "default" && verticalClasses,
    // A borderless icon button stays borderless when disabled, as `Button` does.
    !(variant === "ghost" && size === "icon") &&
      "data-disabled:border-dashed data-disabled:border-border data-disabled:bg-transparent data-disabled:text-faint-foreground data-disabled:font-normal",
  );
  const attributes = { "data-density": density, "data-slot": "toolbar-button", "data-variant": variant };

  if (part.isMoved) {
    // Outside the arrow keys' list and hidden, it keeps the width the control needs to come back, and runs its action
    // when the menu item is chosen.
    const state: ToolbarPrimitive.Button.State = { disabled: isDisabled, focusable: true, orientation: "horizontal" };
    const { render: _render, focusableWhenDisabled: _focusable, style, ...buttonProps } = props;
    return (
      <ButtonPrimitive
        {...attributes}
        {...buttonProps}
        {...part.partProps}
        className={cn(classes, typeof className === "function" ? className(state) : className)}
        style={typeof style === "function" ? style(state) : style}
        disabled={isDisabled}
        onClick={trackedOnClick}
        hidden
      >
        {wrapControlText(children)}
      </ButtonPrimitive>
    );
  }

  return (
    <ToolbarPrimitive.Button
      {...attributes}
      className={(state) => cn(classes, typeof className === "function" ? className(state) : className)}
      {...props}
      {...part.partProps}
      onClick={trackedOnClick}
    >
      {wrapControlText(children)}
    </ToolbarPrimitive.Button>
  );
}

function ToolbarLink({
  analytics,
  density,
  className,
  variant = "outline",
  size = "default",
  children,
  ...props
}: ToolbarPrimitive.Link.Props & IDensityProps & IAnalyticsProps & IToolbarItemVariantProps): ReactElement {
  const trackedOnClick = useAnalyticsCallback("ToolbarLink", analytics, { name: "ui.activate" }, props.onClick);
  const part = useToolbarPart("item", Boolean(props.hidden));
  const { style, ref: _ref, id: _id, ...link } = props;
  useToolbarMovedItem(part, {
    children,
    label: props["aria-label"] ?? props.title,
    isDisabled: false,
    link: { ...link, onClick: trackedOnClick },
  });
  const classes = cn(buttonVariants({ variant, size }), size === "default" && verticalClasses);
  const attributes = { "data-density": density, "data-slot": "toolbar-link", "data-variant": variant };

  if (part.isMoved) {
    // The menu item is the link; this keeps the width the control needs to come back.
    const state: ToolbarPrimitive.Link.State = { orientation: "horizontal" };
    return (
      <span
        {...attributes}
        {...part.partProps}
        className={cn(classes, typeof className === "function" ? className(state) : className)}
        style={typeof style === "function" ? style(state) : style}
        hidden
      >
        {wrapControlText(children)}
      </span>
    );
  }

  return (
    <ToolbarPrimitive.Link
      {...attributes}
      className={(state) => cn(classes, typeof className === "function" ? className(state) : className)}
      {...props}
      {...part.partProps}
      onClick={trackedOnClick}
    >
      {wrapControlText(children)}
    </ToolbarPrimitive.Link>
  );
}

/** A text field in a toolbar. It narrows with the toolbar down to about 16 characters, then other controls make room. */
function ToolbarInput({
  analytics,
  density,
  className,
  ...props
}: ToolbarPrimitive.Input.Props & IDensityProps & IAnalyticsProps): ReactElement {
  const analyticsInput = useAnalyticsInput("ToolbarInput", analytics, props);

  return (
    <ToolbarPrimitive.Input
      data-density={density}
      data-slot="toolbar-input"
      render={<Input analytics={false} />}
      className={(state) =>
        cn(
          // Beside the overflow button in the narrowest toolbars, so the two never run past its edge.
          "w-auto min-w-[min(100%-var(--ag-control-h)-var(--ag-control-gap),16ch+2*var(--ag-control-x)+2px)] text-sm",
          // Input's disabled look. The toolbar keeps a disabled field focusable, so `:disabled`, which Input styles,
          // never matches here.
          "data-disabled:cursor-not-allowed data-disabled:border-dashed data-disabled:border-muted-foreground data-disabled:bg-transparent data-disabled:text-muted-foreground dark:data-disabled:bg-transparent",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
      {...analyticsInput}
    />
  );
}

type ToolbarGroupProps = ToolbarPrimitive.Group.Props &
  IDensityProps & {
    /**
     * Lets the group's controls wrap onto further lines instead of overflowing, as a set of chips does. They run in
     * rows even inside a vertical toolbar, whose arrow keys still move through them in order.
     */
    wrap?: boolean;
  };

function ToolbarGroup({ density, className, wrap = false, children, ...props }: ToolbarGroupProps): ReactElement {
  const isDisabled = use(ToolbarDisabledContext) || Boolean(props.disabled);
  const part = useToolbarPart("group", Boolean(props.hidden));
  return (
    <ToolbarPrimitive.Group
      data-density={density}
      data-slot="toolbar-group"
      data-wrap={wrap ? "" : undefined}
      className={(state) =>
        cn(
          // A vertical group is a list of tools: each spans the group and starts its label at the shared leading edge.
          "flex items-center gap-control-gap data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch",
          // Wrapped chips run in rows even inside a vertical toolbar, left-aligned, so a set of values reads as text does.
          wrap && "flex-wrap justify-start data-[orientation=vertical]:flex-row",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
      {...part.partProps}
      hidden={part.isMoved || props.hidden}
    >
      <ToolbarDisabledContext value={isDisabled}>{children}</ToolbarDisabledContext>
    </ToolbarPrimitive.Group>
  );
}

function ToolbarSeparator({
  density,
  className,
  ...props
}: ToolbarPrimitive.Separator.Props & IDensityProps): ReactElement {
  const part = useToolbarPart("separator", Boolean(props.hidden));
  return (
    <ToolbarPrimitive.Separator
      data-density={density}
      data-slot="toolbar-separator"
      className={(state) =>
        cn(
          "shrink-0 self-stretch bg-border data-[orientation=vertical]:mx-1 data-[orientation=vertical]:w-px data-[orientation=horizontal]:my-1 data-[orientation=horizontal]:h-px",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
      {...part.partProps}
      hidden={part.isMoved || props.hidden}
    />
  );
}

export { Toolbar, ToolbarButton, ToolbarLink, ToolbarInput, ToolbarGroup, ToolbarSeparator };
