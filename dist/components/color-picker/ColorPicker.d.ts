import type { IAnalyticsProps } from "../../analytics/types.js";
import { type ReactElement } from "react";
import type { IDensityProps } from "../../density/types.js";
type ColorPickerProps = IAnalyticsProps & IDensityProps & {
    label: string;
    value?: string;
    defaultValue?: string;
    onValueChange?: (color: string) => void;
    alpha?: boolean;
    disabled?: boolean;
    name?: string;
};
declare function ColorPicker(props: ColorPickerProps): ReactElement;
export { ColorPicker };
export type { ColorPickerProps };
