import type { IAnalyticsProps } from "../analytics/types.js";
import type { IDensityProps } from "../density/types.js";
import type { ReactElement } from "react";
import { Slider as SliderPrimitive } from "@base-ui/react/slider";
type SliderProps<Value extends number | readonly number[] = number | readonly number[]> = SliderPrimitive.Root.Props<Value> & IDensityProps & Pick<SliderPrimitive.Thumb.Props, "getAriaLabel" | "getAriaValueText"> & {
    /** Visually distinguishes an unset/unanswered slider from one explicitly set to its minimum. */
    indeterminate?: boolean;
};
declare function Slider<Value extends number | readonly number[] = number | readonly number[]>({ analytics, density, className, defaultValue, value, min, max, getAriaLabel, getAriaValueText, indeterminate, ...props }: SliderProps<Value> & IAnalyticsProps): ReactElement;
export { Slider };
