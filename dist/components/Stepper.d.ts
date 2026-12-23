import type { ComponentProps, ReactElement } from "react";
import type { IDensityProps } from "../density/types.js";
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
declare function Stepper({ density, className, ...props }: TabsPrimitive.Root.Props & IDensityProps): ReactElement;
declare function StepperList({ density, className, activateOnFocus, ...props }: TabsPrimitive.List.Props & IDensityProps): ReactElement;
declare function StepperTrigger({ density, className, children, ...props }: TabsPrimitive.Tab.Props & IDensityProps): ReactElement;
type StepperIndicatorProps = ComponentProps<"span"> & {
    completed?: boolean;
};
declare function StepperIndicator({ completed, children, className, ...props }: StepperIndicatorProps): ReactElement;
declare function StepperContent({ density, className, ...props }: TabsPrimitive.Panel.Props & IDensityProps): ReactElement;
export { Stepper, StepperList, StepperTrigger, StepperIndicator, StepperContent };
