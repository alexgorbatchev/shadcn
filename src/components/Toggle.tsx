import type { IAnalyticsProps } from "../analytics/types.js";
import { useAnalyticsCallback } from "../hooks/useAnalyticsCallback.js";
import type { ReactElement } from "react";
import type { IDensityProps } from "../density/types.js";
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../utils/cn.js";
import { wrapControlText } from "../utils/wrapControlText.js";

const toggleVariants = cva(
  "group/toggle relative touch-target inline-flex shrink-0 items-center justify-center gap-control-gap rounded-sm border border-transparent text-sm font-medium whitespace-nowrap transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-(length:--focus-line) focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background data-disabled:pointer-events-none data-disabled:border-dashed data-disabled:border-muted-foreground data-disabled:text-muted-foreground data-disabled:aria-pressed:bg-muted aria-invalid:border-destructive aria-invalid:ring-destructive aria-pressed:not-aria-invalid:border-primary aria-pressed:bg-primary/15 aria-pressed:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 control-text-trim",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        outline: "border-input bg-transparent hover:bg-muted",
      },
      size: {
        default:
          "h-control min-w-control px-control-x has-data-[icon=inline-end]:pe-control-icon-x has-data-[icon=inline-start]:ps-control-icon-x",
        sm: "h-control-sm min-w-control-sm px-control-x has-data-[icon=inline-end]:pe-control-sm-icon-x has-data-[icon=inline-start]:ps-control-sm-icon-x [&_svg:not([class*='size-'])]:size-3.5",
        /** Square, for an icon alone, whose toggle needs an `aria-label`. */
        icon: "size-control",
        "icon-sm": "size-control-sm [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-control-lg min-w-control-lg px-control-x has-data-[icon=inline-end]:pe-control-icon-x has-data-[icon=inline-start]:ps-control-icon-x",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

export type ToggleProps = IAnalyticsProps & TogglePrimitive.Props & VariantProps<typeof toggleVariants> & IDensityProps;

function Toggle({
  analytics,
  density,
  className,
  variant = "default",
  size = "default",
  children,
  ...props
}: ToggleProps): ReactElement {
  const trackedOnPressedChange = useAnalyticsCallback(
    "Toggle",
    analytics,
    { name: "ui.change-request" },
    props.onPressedChange,
  );

  return (
    <TogglePrimitive
      data-density={density}
      data-slot="toggle"
      className={(state) =>
        cn(toggleVariants({ variant, size }), typeof className === "function" ? className(state) : className)
      }
      {...props}
      onPressedChange={trackedOnPressedChange}
    >
      {wrapControlText(children)}
    </TogglePrimitive>
  );
}

export { Toggle, toggleVariants };
