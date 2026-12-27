import type { IAnalyticsProps } from "../analytics/types.js";
import { type ReactElement } from "react";
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group";
import type { VariantProps } from "class-variance-authority";
import type { IDensityProps } from "../density/types.js";
import { toggleVariants, type ToggleProps } from "./Toggle.js";
export type ToggleGroupProps = IAnalyticsProps & Omit<ToggleGroupPrimitive.Props, "multiple" | "value" | "defaultValue"> & VariantProps<typeof toggleVariants> & IDensityProps & IToggleGroupLayout & (OptionalToggleGroupSelection | RequiredToggleGroupSelection);
type OptionalToggleGroupSelection = Pick<ToggleGroupPrimitive.Props, "multiple" | "value" | "defaultValue"> & {
    required?: false;
};
type RequiredToggleGroupSelection = {
    /** Keep one toggle pressed. Supply exactly one initial value. */
    required: true;
    multiple?: false;
} & ({
    value: [string];
    defaultValue?: [string];
} | {
    value?: undefined;
    defaultValue: [string];
});
interface IToggleGroupLayout {
    spacing?: number;
    /** Fill the parent width and distribute horizontal items equally. An item with a longer label takes the width it needs. */
    layout?: "content" | "fill";
    /** The inline padding of each item. Use `tight` for short labels in a narrow parent that the usual padding overflows. */
    itemPadding?: "default" | "tight";
}
export declare function ToggleGroup({ analytics, density, className, variant, size, spacing, layout, itemPadding, orientation, children, style, required, ...props }: ToggleGroupProps): ReactElement;
export declare function ToggleGroupItem({ density, className, variant, size, children, ...props }: ToggleProps): ReactElement;
export {};
