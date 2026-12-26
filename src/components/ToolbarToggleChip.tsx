import type { IAnalyticsProps } from "../analytics/types.js";
import { useAnalyticsCallback } from "../hooks/useAnalyticsCallback.js";
import type { IDensityProps } from "../density/types.js";
import { useId, type KeyboardEvent, type MouseEvent, type ReactElement, type ReactNode } from "react";
import { Toolbar as ToolbarPrimitive } from "@base-ui/react/toolbar";
import { CheckIcon, MinusIcon } from "lucide-react";
import { cn } from "../utils/cn.js";
import { buttonVariants } from "./Button.js";
import { Kbd } from "./Kbd.js";
import { Tooltip, TooltipContent, TooltipTrigger } from "./Tooltip.js";

/** `"mixed"` is a value that only some of the chip's targets hold, such as a tag on 2 of 3 selected tracks. */
export type ToggleChipPressed = boolean | "mixed";

export interface IToolbarToggleChipProps extends IDensityProps, IAnalyticsProps {
  /** The chip's name, which is also its accessible name. */
  children: ReactNode;
  pressed: ToggleChipPressed;
  /** Called with `true` when an unpressed or mixed chip is activated, `false` when a pressed one is. */
  onPressedChange: (pressed: boolean) => void;
  /** A key that toggles the chip elsewhere, shown after the name and exposed as `aria-keyshortcuts`. */
  shortcut?: string;
  /** Extra text after the name, such as "2 of 3"; it becomes part of the accessible name. */
  detail?: ReactNode;
  /** A CSS color drawn as a swatch before the name, for color choices. */
  swatch?: string;
  /** Hides the name visually and keeps it as the accessible name, for compact swatches. */
  hideLabel?: boolean;
  /** Disables activation while keeping the chip focusable and explaining why on focus or hover. */
  disabledReason?: string;
  /**
   * Whether a pointer press moves focus to the chip. Turn it off where the chip acts on something another region owns,
   * such as a list whose keys should keep working after a click.
   */
  focusOnPointer?: boolean;
  /**
   * Whether Space activates the chip. Turn it off where Space belongs to the surrounding application, such as a player
   * whose transport key is Space; Enter still activates the chip, and Space reaches the application's listeners with its
   * default intact. The chip then carries `data-space-activates="false"` for key handlers that defer to native controls.
   */
  spaceActivates?: boolean;
  className?: string;
}

function pressedLabel(pressed: ToggleChipPressed): "true" | "false" | "mixed" {
  if (pressed === "mixed") return "mixed";
  return pressed ? "true" : "false";
}

/**
 * A tri-state toggle button for a `Toolbar`: pressed, unpressed or mixed (`aria-pressed="mixed"`), with an optional
 * shortcut key, detail text and color swatch. Activating a mixed chip presses it, so every target gains the value.
 */
export function ToolbarToggleChip({
  analytics,
  density,
  children,
  pressed,
  onPressedChange,
  shortcut,
  detail,
  swatch,
  hideLabel = false,
  disabledReason,
  focusOnPointer = true,
  spaceActivates = true,
  className,
}: IToolbarToggleChipProps): ReactElement {
  const reasonId = useId();
  const trackedChange = useAnalyticsCallback(
    "ToolbarToggleChip",
    analytics,
    { name: "ui.change-request" },
    onPressedChange,
  );
  const isDisabled = Boolean(disabledReason);
  const onMouseDown = (event: MouseEvent<HTMLButtonElement>): void => {
    if (!focusOnPointer) event.preventDefault();
  };
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement> & { preventBaseUIHandler?: () => void }): void => {
    if (spaceActivates || event.key !== " ") return;
    // The toolbar never turns this Space into a click; the key bubbles on, unprevented, to the application.
    event.preventBaseUIHandler?.();
  };
  const onKeyUp = (event: KeyboardEvent<HTMLButtonElement>): void => {
    // Without this, a native button would still click on Space's release.
    if (!spaceActivates && event.key === " ") event.preventDefault();
  };
  // A colour sample, framed in the media edge so even a swatch close to the chip's own colour keeps a 3:1 outline. Beside
  // a visible label it sits in the label's line, centred on its capitals as the state indicator is; alone it is the
  // chip's only content.
  const swatchMark = swatch && (
    <span
      aria-hidden="true"
      className={cn(
        "inline-block size-3 shrink-0 overflow-hidden",
        !hideLabel && "me-control-gap align-[calc(0.5cap-0.375rem)]",
      )}
    >
      <span
        data-slot="toolbar-toggle-chip-swatch"
        className="relative block size-full rounded-sm border border-media-edge"
        style={{ backgroundColor: swatch }}
      >
        {/* Pressed and mixed differ from unpressed by more than colour (WCAG 1.4.1). The mark is drawn twice, a wide
            stroke in the page colour under a narrow one in the text colour, so it reads on any swatch. It covers the
            swatch's border box, so it centres on the whole swatch. */}
        {pressed === true && (
          <span data-slot="toolbar-toggle-chip-check" className="absolute -inset-px grid place-items-center">
            <CheckIcon strokeWidth={6} className="col-start-1 row-start-1 size-3 text-background" />
            <CheckIcon strokeWidth={3} className="col-start-1 row-start-1 size-3 text-foreground" />
          </span>
        )}
        {pressed === "mixed" && (
          <span data-slot="toolbar-toggle-chip-mixed" className="absolute -inset-px grid place-items-center">
            <MinusIcon strokeWidth={6} className="col-start-1 row-start-1 size-3 text-background" />
            <MinusIcon strokeWidth={3} className="col-start-1 row-start-1 size-3 text-foreground" />
          </span>
        )}
      </span>
    </span>
  );
  const button = (
    <ToolbarPrimitive.Button
      data-density={density}
      data-slot="toolbar-toggle-chip"
      data-pressed={pressedLabel(pressed)}
      data-space-activates={spaceActivates ? undefined : "false"}
      aria-pressed={pressedLabel(pressed)}
      {...(shortcut && { "aria-keyshortcuts": shortcut.toUpperCase() })}
      aria-describedby={disabledReason ? reasonId : undefined}
      disabled={isDisabled}
      focusableWhenDisabled
      className={cn(
        buttonVariants({ variant: "outline", size: hideLabel ? "icon-sm" : "sm" }),
        "bg-secondary/70 text-muted-foreground hover:text-foreground",
        "data-disabled:focus-visible:border-muted-foreground data-disabled:focus-visible:ring-(length:--focus-line)",
        // The pressed border keeps its colour, so focus stands outside it.
        "data-[pressed=true]:focus-visible:ring-(length:--focus-line) data-[pressed=mixed]:focus-visible:ring-(length:--focus-line)",
        !hideLabel && "gap-control-gap ps-control-icon-x",
        "data-[pressed=true]:border-primary data-[pressed=true]:bg-primary/15 data-[pressed=true]:text-foreground",
        "data-[pressed=mixed]:border-dashed data-[pressed=mixed]:border-primary data-[pressed=mixed]:bg-primary/5 data-[pressed=mixed]:text-foreground",
        className,
      )}
      onMouseDown={onMouseDown}
      onKeyDown={onKeyDown}
      onKeyUp={onKeyUp}
      onClick={() => {
        if (!isDisabled) trackedChange(pressed !== true);
      }}
    >
      {hideLabel && swatchMark}
      <span className={hideLabel ? "sr-only" : "min-w-0 truncate"}>
        {!hideLabel && swatchMark}
        {/* A toggle indicator in every state sets a filter chip apart from a select trigger beside it. Every state
            shares one box the size of the check, so the label never moves when the state changes. The box sits in the
            label's line and its centre on the label's capitals (half a cap height above the baseline) in any font,
            rather than on the chip's box, where it would hang below the text. */}
        {!swatch && !hideLabel && (
          <span
            aria-hidden="true"
            data-slot="toolbar-toggle-chip-state"
            className="me-control-gap inline-block size-3.5 overflow-hidden align-[calc(0.5cap-0.4375rem)]"
          >
            <span className="grid size-full place-items-center">
              {pressed === true && <CheckIcon data-slot="toolbar-toggle-chip-check" className="size-3.5" />}
              {pressed === "mixed" && <MinusIcon data-slot="toolbar-toggle-chip-mixed" className="size-3.5" />}
              {pressed === false && (
                <span
                  data-slot="toolbar-toggle-chip-indicator"
                  className="size-2.5 rounded-full border border-current/70"
                />
              )}
            </span>
          </span>
        )}
        {children}
      </span>
      {detail !== undefined && (
        <span data-slot="toolbar-toggle-chip-detail" className="text-xs text-muted-foreground">
          {" · "}
          {detail}
        </span>
      )}
      {shortcut && !hideLabel && (
        <Kbd aria-hidden="true" className="ms-1">
          {shortcut.toUpperCase()}
        </Kbd>
      )}
    </ToolbarPrimitive.Button>
  );
  return (
    <>
      {disabledReason && (
        <span id={reasonId} className="sr-only">
          {disabledReason}
        </span>
      )}
      <Tooltip disabled={!disabledReason && !hideLabel}>
        <TooltipTrigger render={button} closeOnClick={false} />
        {(disabledReason || hideLabel) && (
          <TooltipContent>
            {hideLabel ? children : null}
            {hideLabel && shortcut ? ` · ${shortcut.toUpperCase()}` : null}
            {hideLabel && disabledReason ? " · " : null}
            {disabledReason}
          </TooltipContent>
        )}
      </Tooltip>
    </>
  );
}
