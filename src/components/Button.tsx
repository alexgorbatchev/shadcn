import type { IAnalyticsProps } from "../analytics/types.js";
import { useAnalyticsCallback } from "../hooks/useAnalyticsCallback.js";
import type { IDensityProps } from "../density/types.js";
import { use, useId, type ReactElement } from "react";
import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2Icon } from "lucide-react";
import { cn } from "../utils/cn.js";
import { wrapControlText } from "../utils/wrapControlText.js";
import { Tooltip, TooltipTrigger, TooltipContent } from "./Tooltip.js";
import { ButtonSizeContext } from "./ButtonSizeContext.js";

// A keyboard hint child (Kbd or KbdGroup) sits at the trailing edge, so the label and icon keep the leading edge and the
// hint never reads as part of the label.
const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center [&>[data-slot=kbd-group]]:ms-auto [&>[data-slot=kbd-group]]:shrink-0 [&>[data-slot=kbd]]:ms-auto [&>[data-slot=kbd]]:shrink-0 rounded-sm border border-transparent text-sm font-medium whitespace-nowrap transition-colors outline-none select-none focus-visible:border-focus focus-visible:ring-(length:--focus-extra) focus-visible:ring-focus disabled:pointer-events-none data-disabled:border-dashed data-disabled:border-muted-foreground data-disabled:bg-transparent data-disabled:text-muted-foreground not-aria-busy:data-disabled:font-normal data-disabled:focus-visible:ring-(length:--focus-line) aria-invalid:border-destructive aria-invalid:focus-visible:field-error-focus [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[min(1rem,16px)]",
  {
    variants: {
      truncate: { true: "max-w-full min-w-0" },
      fullWidth: { true: "w-full" },
      align: { start: "justify-start text-start", center: "justify-center", end: "justify-end text-end" },
      variant: {
        plain: "",
        pad: "rounded-none border-border bg-secondary text-secondary-foreground hover:bg-muted data-disabled:border-solid data-disabled:bg-secondary data-disabled:text-muted-foreground",
        // Filled variants paint up to their edge, where a theme may set the ring to the fill colour. A background-coloured
        // offset separates the ring from the fill so focus reads against both the fill and the surface.
        default:
          "bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:border-transparent focus-visible:ring-(length:--focus-line) focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        outline:
          // A link to the current page in a set of outline links, such as a view switch, reads as selected, as a pressed Toggle does.
          "border-input bg-background text-foreground hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground aria-[current=page]:border-primary aria-[current=page]:bg-primary/15 aria-[current=page]:focus-visible:ring-(length:--focus-line)",
        secondary:
          "border-input bg-muted text-foreground hover:bg-[color-mix(in_oklch,var(--muted),var(--foreground)_10%)]",
        ghost: "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground ",
        destructive:
          "border-destructive bg-transparent text-destructive hover:bg-destructive hover:text-destructive-foreground focus-visible:border-destructive focus-visible:ring-(length:--focus-line) focus-visible:ring-offset-1 focus-visible:ring-offset-background",
        success:
          "bg-success text-success-foreground hover:bg-success/90 focus-visible:border-transparent focus-visible:ring-(length:--focus-line) focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        warning:
          "bg-warning text-warning-foreground hover:bg-warning/90 focus-visible:border-transparent focus-visible:ring-(length:--focus-line) focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        // The shadcn and signal presets have a near-black or white primary colour in at least one mode, which alone does
        // not tell a link from text.
        link: "text-primary underline-offset-4 hover:underline in-data-[theme-preset=shadcn]:underline in-data-[theme-preset=signal]:underline",
      },
      hitArea: { control: "", large: "relative touch-target-large" },
      size: {
        // The padding makes one line as tall as a control and keeps its place when the label wraps, icon included.
        content:
          "relative touch-target h-auto items-start gap-control-gap px-control-x py-[calc((max(var(--ag-control-h),16px)-1cap)/2-1px)] whitespace-normal control-text-trim icon-first-line [--icon-line:1cap]",
        // Inline buttons sit in running text, which sets their size; the touch floor applies to standalone controls.
        inline:
          "h-auto gap-1 border-0 p-0 leading-[inherit] focus-visible:ring-0 focus-visible:outline-(length:--focus-line) focus-visible:outline-offset-2 focus-visible:outline-focus focus-visible:outline-solid",
        default:
          "relative touch-target h-control gap-control-gap px-control-x has-data-[icon=inline-end]:pe-control-icon-x has-data-[icon=inline-start]:ps-control-icon-x control-text-trim",
        xs: "relative touch-target h-control-xs gap-1 rounded-sm px-2 text-xs in-data-[slot=button-group]:rounded-sm has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5 [&_svg:not([class*='size-'])]:size-[min(0.75rem,12px)] control-text-trim",
        sm: "relative touch-target h-control-sm gap-1 rounded-sm px-control-x text-sm in-data-[slot=button-group]:rounded-sm has-data-[icon=inline-end]:pe-control-sm-icon-x has-data-[icon=inline-start]:ps-control-sm-icon-x [&_svg:not([class*='size-'])]:size-[min(0.875rem,14px)] control-text-trim",
        lg: "relative touch-target h-control-lg gap-control-gap px-control-x has-data-[icon=inline-end]:pe-control-icon-x has-data-[icon=inline-start]:ps-control-icon-x control-text-trim",
        icon: "relative touch-target size-control",
        "icon-xs":
          "relative touch-target size-control-xs rounded-sm in-data-[slot=button-group]:rounded-sm [&_svg:not([class*='size-'])]:size-[min(0.75rem,12px)]",
        "icon-sm":
          "relative touch-target size-control-sm rounded-sm in-data-[slot=button-group]:rounded-sm [&_svg:not([class*='size-'])]:size-[min(0.875rem,14px)]",
        "icon-lg": "relative touch-target size-control-lg",
      },
    },
    compoundVariants: [
      // A borderless icon button that cannot be used stays borderless: a dashed box would make it stand out more than the
      // usable icon buttons beside it. It fades instead, but not while it is busy, when its spinner has to read as active.
      {
        variant: "ghost",
        size: ["icon", "icon-xs", "icon-sm", "icon-lg"],
        className:
          "data-disabled:border-transparent data-disabled:text-foreground not-aria-busy:data-disabled:opacity-50",
      },
      // Borderless is reserved for icon buttons, whose icon identifies them as controls. A ghost button sized for text
      // keeps a visible 3:1 boundary at rest, and an inline one takes the link colour, so no text action reads as a label.
      { variant: "ghost", size: ["content", "default", "xs", "sm", "lg"], className: "border-input" },
      {
        variant: "ghost",
        size: "inline",
        className:
          "text-primary underline-offset-4 hover:bg-transparent hover:underline in-data-[theme-preset=shadcn]:underline in-data-[theme-preset=signal]:underline",
      },
    ],
    defaultVariants: {
      align: "center",
      variant: "default",
      size: "default",
    },
  },
);

type ButtonProps = IAnalyticsProps &
  ButtonPrimitive.Props &
  VariantProps<typeof buttonVariants> &
  IDensityProps & {
    /** Disables activation while keeping the button focusable and explaining why on focus or hover. */
    disabledReason?: string;
    /**
     * Shows a spinner in place of the leading icon and blocks activation while the action it started runs. The button
     * keeps its accessible name and keyboard focus, and reports `aria-busy`.
     */
    loading?: boolean;
    /**
     * How far around the button a press still counts. `control` (default) follows the density: the painted button, and
     * at least 44px at touch density. `large` takes at least 44px at every density, for a small button that stands alone
     * over other content, such as a carousel arrow. Leave it out where other controls sit within a few pixels.
     */
    hitArea?: "control" | "large";
  };

function Button({
  analytics,
  density,
  className,
  variant = "default",
  size: requestedSize,
  align = "center",
  truncate = false,
  fullWidth = false,
  children,
  disabledReason,
  loading = false,
  hitArea = "control",
  ...props
}: ButtonProps): ReactElement {
  const trackedOnClick = useAnalyticsCallback("Button", analytics, { name: "ui.activate" }, props.onClick);
  // A button that names no size takes its group's, so siblings share one height (`ButtonGroup` `size`).
  const groupSize = use(ButtonSizeContext);
  const size = requestedSize ?? groupSize ?? "default";
  const reasonId = useId();
  // A native disabled button drops keyboard focus, so a blocked button that explains itself or is still working stays
  // focusable and ignores activation instead.
  const isBlocked = Boolean(disabledReason) || loading;
  const label = truncate
    ? wrapControlText(children, { truncate: true })
    : size === "inline"
      ? children
      : wrapControlText(children);

  const button = (
    <ButtonPrimitive
      data-density={density}
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={(state) =>
        cn(
          buttonVariants({ variant, size, align, truncate, fullWidth, hitArea }),
          loading && "[&>svg:not([data-slot=spinner],[data-icon=inline-end])]:hidden",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
      disabled={isBlocked || props.disabled}
      focusableWhenDisabled={isBlocked || props.focusableWhenDisabled}
      aria-busy={loading || props["aria-busy"]}
      aria-describedby={
        [props["aria-describedby"], disabledReason ? reasonId : undefined].filter(Boolean).join(" ") || undefined
      }
      onClick={trackedOnClick}
    >
      {loading && (
        // Decorative, unlike `Spinner`: a status inside the button would join its accessible name.
        // Without `data-icon`, the padding stays what the hidden leading icon, which remains in the DOM, asked for.
        <Loader2Icon aria-hidden="true" data-slot="spinner" className="animate-spin" />
      )}
      {label}
    </ButtonPrimitive>
  );

  return (
    <>
      {disabledReason && (
        <span id={reasonId} className="sr-only">
          {disabledReason}
        </span>
      )}
      <Tooltip disabled={!disabledReason}>
        <TooltipTrigger render={button} closeOnClick={false} />
        {disabledReason && <TooltipContent>{disabledReason}</TooltipContent>}
      </Tooltip>
    </>
  );
}

export { Button, buttonVariants };
