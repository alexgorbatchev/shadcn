import type { IAnalyticsProps } from "../analytics/types.js";
import type { IDensityProps } from "../density/types.js";
import type { ComponentProps, ReactElement } from "react";
import { Select as SelectPrimitive } from "@base-ui/react/select";
declare function Select<Value, Multiple extends boolean | undefined = false>({ analytics, ...props }: SelectPrimitive.Root.Props<Value, Multiple> & IAnalyticsProps): ReactElement;
type SelectGroupProps = SelectPrimitive.Group.Props & IDensityProps;
declare function SelectGroup({ density, className, ...props }: SelectGroupProps): ReactElement;
type SelectValueProps = SelectPrimitive.Value.Props & IDensityProps;
declare function SelectValue({ density, className, children, ...props }: SelectValueProps): ReactElement;
type SelectTriggerProps = SelectPrimitive.Trigger.Props & {
    size?: "sm" | "default";
} & IDensityProps;
declare function SelectTrigger({ density, className, size, children, ...props }: SelectTriggerProps): ReactElement;
type SelectContentProps = SelectPrimitive.Popup.Props & Pick<SelectPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset" | "alignItemWithTrigger"> & IDensityProps & {
    /** The trigger's size. A popup laid over its trigger then draws the options in the same text size as the value. */
    size?: "sm" | "default";
};
declare function SelectContent({ density, className, children, side, sideOffset, align, alignOffset, alignItemWithTrigger, size, ...props }: SelectContentProps): ReactElement;
type SelectLabelProps = SelectPrimitive.GroupLabel.Props & IDensityProps;
declare function SelectLabel({ density, className, ...props }: SelectLabelProps): ReactElement;
type SelectItemProps = SelectPrimitive.Item.Props & IDensityProps;
declare function SelectItem({ density, className, children, ...props }: SelectItemProps): ReactElement;
type SelectSeparatorProps = SelectPrimitive.Separator.Props & IDensityProps;
declare function SelectSeparator({ density, className, ...props }: SelectSeparatorProps): ReactElement;
type SelectScrollUpButtonProps = ComponentProps<typeof SelectPrimitive.ScrollUpArrow> & IDensityProps;
declare function SelectScrollUpButton({ density, className, ...props }: SelectScrollUpButtonProps): ReactElement;
type SelectScrollDownButtonProps = ComponentProps<typeof SelectPrimitive.ScrollDownArrow> & IDensityProps;
declare function SelectScrollDownButton({ density, className, ...props }: SelectScrollDownButtonProps): ReactElement;
export { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectScrollDownButton, SelectScrollUpButton, SelectSeparator, SelectTrigger, SelectValue, };
