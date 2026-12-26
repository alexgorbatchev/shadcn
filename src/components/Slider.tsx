import type { IAnalyticsProps } from "../analytics/types.js";
import { useAnalyticsCallback } from "../hooks/useAnalyticsCallback.js";
import type { IDensityProps } from "../density/types.js";
import type { ReactElement } from "react";
import { Slider as SliderPrimitive } from "@base-ui/react/slider";
import { cn } from "../utils/cn.js";

type SliderProps<Value extends number | readonly number[] = number | readonly number[]> =
  SliderPrimitive.Root.Props<Value> &
    IDensityProps &
    Pick<SliderPrimitive.Thumb.Props, "getAriaLabel" | "getAriaValueText"> & {
      /** Visually distinguishes an unset/unanswered slider from one explicitly set to its minimum. */
      indeterminate?: boolean;
    };

function Slider<Value extends number | readonly number[] = number | readonly number[]>({
  analytics,
  density,
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  getAriaLabel,
  getAriaValueText,
  indeterminate = false,
  ...props
}: SliderProps<Value> & IAnalyticsProps): ReactElement {
  const trackedOnValueCommitted = useAnalyticsCallback(
    "Slider",
    analytics,
    { name: "ui.commit" },
    props.onValueCommitted,
  );

  const values = value ?? defaultValue ?? min;
  const thumbCount = typeof values === "number" ? 1 : values.length;

  return (
    <SliderPrimitive.Root
      className={(state) =>
        cn(
          state.orientation === "horizontal" ? "w-full" : "h-full",
          typeof className === "function" ? className(state) : className,
        )
      }
      data-density={density}
      data-slot="slider"
      data-indeterminate={indeterminate ? "" : undefined}
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      thumbAlignment="edge"
      {...props}
      onValueCommitted={trackedOnValueCommitted}
    >
      <SliderPrimitive.Control className="relative flex w-full touch-none items-center select-none data-[orientation=horizontal]:min-h-slider data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-40 data-[orientation=vertical]:min-w-slider data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col">
        <SliderPrimitive.Track
          data-slot="slider-track"
          className="relative grow overflow-hidden rounded-full bg-track select-none data-[orientation=horizontal]:h-1 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1"
        >
          <SliderPrimitive.Indicator
            data-slot="slider-range"
            data-indeterminate={indeterminate ? "" : undefined}
            className="bg-track-primary select-none data-disabled:bg-track-muted data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full data-indeterminate:opacity-0"
          />
        </SliderPrimitive.Track>
        {Array.from({ length: thumbCount }, (_, index) => (
          <SliderPrimitive.Thumb
            data-slot="slider-thumb"
            data-indeterminate={indeterminate ? "" : undefined}
            key={index}
            index={index}
            getAriaLabel={getAriaLabel}
            getAriaValueText={getAriaValueText}
            className="touch-target relative block size-(--ag-slider-thumb) shrink-0 rounded-full border border-ring bg-background ring-ring transition-[color,box-shadow] select-none after:absolute after:-inset-2 hover:ring-3 has-focus-visible:ring-(length:--focus-line) has-focus-visible:ring-focus active:ring-3 data-indeterminate:size-[calc(var(--ag-slider-thumb)+2px)] data-indeterminate:border-dashed data-indeterminate:border-foreground/75 data-indeterminate:bg-background data-disabled:pointer-events-none data-disabled:border-dashed data-disabled:border-muted-foreground"
          />
        ))}
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  );
}

export { Slider };
