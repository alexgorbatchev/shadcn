import type { IAnalyticsProps } from "../analytics/types.js";
import { useAnalyticsCallback } from "../hooks/useAnalyticsCallback.js";
import { useDensity } from "../hooks/useDensity.js";
import type { ReactElement } from "react";
import type { IDensityProps } from "../density/types.js";
import { NumberField as NumberFieldPrimitive } from "@base-ui/react/number-field";
import { cn } from "../utils/cn.js";
import { MinusIcon, PlusIcon, MoveHorizontalIcon } from "lucide-react";

function NumberField({
  analytics,
  density,
  className,
  ...props
}: NumberFieldPrimitive.Root.Props & IDensityProps & IAnalyticsProps): ReactElement {
  const trackedOnValueCommitted = useAnalyticsCallback(
    "NumberField",
    analytics,
    { name: "ui.commit" },
    props.onValueCommitted,
  );

  return (
    <NumberFieldPrimitive.Root
      data-density={density}
      data-slot="number-field"
      className={(state) =>
        cn("flex min-w-0 flex-col gap-field-gap", typeof className === "function" ? className(state) : className)
      }
      {...props}
      onValueCommitted={trackedOnValueCommitted}
    />
  );
}

function NumberFieldGroup({
  density,
  className,
  ...props
}: NumberFieldPrimitive.Group.Props & IDensityProps): ReactElement {
  return (
    <NumberFieldPrimitive.Group
      data-density={density}
      data-slot="number-field-group"
      className={(state) =>
        cn(
          "group/number-field flex h-control min-w-0 items-stretch rounded-sm border border-input bg-field text-foreground transition-colors data-readonly:not-data-disabled:not-focus-within:border-border data-readonly:not-data-disabled:bg-muted focus-within:border-focus focus-within:ring-(length:--focus-extra) focus-within:ring-focus data-disabled:border-dashed data-disabled:border-muted-foreground data-disabled:bg-transparent data-disabled:text-muted-foreground motion-reduce:transition-none",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

function NumberFieldInput({
  density,
  className,
  ...props
}: NumberFieldPrimitive.Input.Props & IDensityProps): ReactElement {
  return (
    <NumberFieldPrimitive.Input
      data-density={density}
      data-slot="number-field-input"
      className={(state) =>
        cn(
          "min-w-0 flex-1 bg-transparent px-control-x text-start group-has-data-[slot=number-field-decrement]/number-field:text-center text-base text-ellipsis tabular-nums outline-none placeholder:text-faint-foreground disabled:cursor-not-allowed",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

function NumberFieldDecrement({
  density,
  className,
  children = <MinusIcon />,
  ...props
}: NumberFieldPrimitive.Decrement.Props & IDensityProps): ReactElement {
  return (
    <NumberFieldPrimitive.Decrement
      data-density={density}
      data-slot="number-field-decrement"
      className={(state) =>
        cn(
          "flex w-control shrink-0 items-center justify-center rounded-s-sm border-e border-input bg-muted outline-none enabled:cursor-pointer enabled:hover:bg-accent focus-visible:z-10 focus-visible:ring-(length:--focus-line) focus-visible:ring-focus disabled:pointer-events-none disabled:bg-transparent disabled:text-muted-foreground group-data-disabled/number-field:border-transparent [&_svg]:size-3.5",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    >
      {children}
    </NumberFieldPrimitive.Decrement>
  );
}

function NumberFieldIncrement({
  density,
  className,
  children = <PlusIcon />,
  ...props
}: NumberFieldPrimitive.Increment.Props & IDensityProps): ReactElement {
  return (
    <NumberFieldPrimitive.Increment
      data-density={density}
      data-slot="number-field-increment"
      className={(state) =>
        cn(
          "flex w-control shrink-0 items-center justify-center rounded-e-sm border-s border-input bg-muted outline-none enabled:cursor-pointer enabled:hover:bg-accent focus-visible:z-10 focus-visible:ring-(length:--focus-line) focus-visible:ring-focus disabled:pointer-events-none disabled:bg-transparent disabled:text-muted-foreground group-data-disabled/number-field:border-transparent [&_svg]:size-3.5",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    >
      {children}
    </NumberFieldPrimitive.Increment>
  );
}

function NumberFieldScrubArea({
  density,
  className,
  ...props
}: NumberFieldPrimitive.ScrubArea.Props & IDensityProps): ReactElement {
  return (
    <NumberFieldPrimitive.ScrubArea
      data-density={density}
      data-slot="number-field-scrub-area"
      className={(state) =>
        cn(
          "flex w-fit cursor-ew-resize items-center gap-control-gap text-sm font-medium",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

function NumberFieldScrubAreaCursor({
  density,
  className,
  children = <MoveHorizontalIcon />,
  ...props
}: NumberFieldPrimitive.ScrubAreaCursor.Props & IDensityProps): ReactElement {
  const resolvedDensity = useDensity(density);
  return (
    <NumberFieldPrimitive.ScrubAreaCursor
      data-density={resolvedDensity}
      data-slot="number-field-scrub-area-cursor"
      className={(state) =>
        cn(
          "z-50 font-sans text-sm text-foreground [&_svg]:size-5",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    >
      {children}
    </NumberFieldPrimitive.ScrubAreaCursor>
  );
}

export {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
  NumberFieldDecrement,
  NumberFieldIncrement,
  NumberFieldScrubArea,
  NumberFieldScrubAreaCursor,
};
