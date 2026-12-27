import type { IAnalyticsProps } from "../analytics/types.js";
import { useAnalyticsCallback } from "../hooks/useAnalyticsCallback.js";
import { useContext, type ReactElement } from "react";
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group";
import type { VariantProps } from "class-variance-authority";
import type { IDensityProps } from "../density/types.js";
import { ToggleGroupContext } from "../toggle-group/ToggleGroupContext.js";
import { toggleVariants, type ToggleProps } from "./Toggle.js";
import { cn } from "../utils/cn.js";
import { wrapControlText } from "../utils/wrapControlText.js";

export type ToggleGroupProps = IAnalyticsProps &
  Omit<ToggleGroupPrimitive.Props, "multiple" | "value" | "defaultValue"> &
  VariantProps<typeof toggleVariants> &
  IDensityProps &
  IToggleGroupLayout &
  (OptionalToggleGroupSelection | RequiredToggleGroupSelection);

type OptionalToggleGroupSelection = Pick<ToggleGroupPrimitive.Props, "multiple" | "value" | "defaultValue"> & {
  required?: false;
};

type RequiredToggleGroupSelection = {
  /** Keep one toggle pressed. Supply exactly one initial value. */
  required: true;
  multiple?: false;
} & ({ value: [string]; defaultValue?: [string] } | { value?: undefined; defaultValue: [string] });

interface IToggleGroupLayout {
  spacing?: number;
  /** Fill the parent width and distribute horizontal items equally. An item with a longer label takes the width it needs. */
  layout?: "content" | "fill";
  /** The inline padding of each item. Use `tight` for short labels in a narrow parent that the usual padding overflows. */
  itemPadding?: "default" | "tight";
}

export function ToggleGroup({
  analytics,
  density,
  className,
  variant,
  size,
  spacing = 2,
  layout = "content",
  itemPadding = "default",
  orientation = "horizontal",
  children,
  style,
  required = false,
  ...props
}: ToggleGroupProps): ReactElement {
  const trackedOnValueChange = useAnalyticsCallback(
    "ToggleGroup",
    analytics,
    { name: "ui.change-request" },
    props.onValueChange,
  );

  return (
    <ToggleGroupPrimitive
      data-density={density}
      data-slot="toggle-group"
      data-variant={variant}
      data-size={size}
      data-spacing={spacing}
      data-layout={layout}
      orientation={orientation}
      style={(state) => ({
        gap: `calc(var(--spacing) * ${spacing})`,
        ...(typeof style === "function" ? style(state) : style),
      })}
      className={(state) =>
        cn(
          "[--ag-target-inline:0px] group/toggle-group w-fit flex-row items-center rounded-sm data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch",
          layout === "fill" && orientation === "horizontal"
            ? // Equal columns, so a parent that fits the group makes room for the widest label in each of them. In a parent
              // too narrow for that, a column keeps the width of its label and padding and the others give way.
              "grid w-full auto-cols-[minmax(max-content,1fr)] grid-flow-col"
            : "flex",
          layout === "fill" ? "w-full" : spacing > 0 && orientation === "horizontal" && "max-w-full flex-wrap",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
      onValueChange={(value, details) => {
        if (required && value.length === 0) {
          details.cancel();
          return;
        }
        trackedOnValueChange(value, details);
      }}
    >
      <ToggleGroupContext.Provider value={{ variant, size, spacing, layout, itemPadding }}>
        {children}
      </ToggleGroupContext.Provider>
    </ToggleGroupPrimitive>
  );
}

export function ToggleGroupItem({
  density,
  className,
  variant = "default",
  size = "default",
  children,
  ...props
}: ToggleProps): ReactElement {
  const context = useContext(ToggleGroupContext);
  return (
    <TogglePrimitive
      data-density={density}
      data-slot="toggle-group-item"
      data-variant={context.variant ?? variant}
      data-size={context.size ?? size}
      data-spacing={context.spacing}
      className={(state) =>
        cn(
          "shrink-0 group-data-[spacing=0]/toggle-group:rounded-none focus:relative focus:z-10 group-data-[orientation=horizontal]/toggle-group:data-[spacing=0]:first:rounded-s-sm group-data-[orientation=vertical]/toggle-group:data-[spacing=0]:first:rounded-t-sm group-data-[orientation=horizontal]/toggle-group:data-[spacing=0]:last:rounded-e-sm group-data-[orientation=vertical]/toggle-group:data-[spacing=0]:last:rounded-b-sm aria-pressed:z-1 group-data-[orientation=horizontal]/toggle-group:data-[spacing=0]:data-[variant=outline]:not-first:-ms-px group-data-[orientation=vertical]/toggle-group:data-[spacing=0]:data-[variant=outline]:not-first:-mt-px",
          toggleVariants({ variant: context.variant ?? variant, size: context.size ?? size }),
          context.layout === "fill" && "min-w-0",
          context.itemPadding === "tight" && "px-1 has-data-[icon=inline-end]:pe-1 has-data-[icon=inline-start]:ps-1",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    >
      {wrapControlText(children)}
    </TogglePrimitive>
  );
}
