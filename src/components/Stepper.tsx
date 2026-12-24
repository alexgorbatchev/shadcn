import type { ComponentProps, ReactElement } from "react";
import type { IDensityProps } from "../density/types.js";
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { CheckIcon } from "lucide-react";
import { cn } from "../utils/cn.js";
import { wrapControlText } from "../utils/wrapControlText.js";

function Stepper({ density, className, ...props }: TabsPrimitive.Root.Props & IDensityProps): ReactElement {
  return (
    <TabsPrimitive.Root
      data-density={density}
      data-slot="stepper"
      className={(state) =>
        cn(
          "group/stepper flex min-w-0 flex-col gap-panel data-[orientation=vertical]:flex-row",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
}
function StepperList({
  density,
  className,
  activateOnFocus = false,
  ...props
}: TabsPrimitive.List.Props & IDensityProps): ReactElement {
  return (
    <TabsPrimitive.List
      data-density={density}
      data-slot="stepper-list"
      activateOnFocus={activateOnFocus}
      className={(state) =>
        cn(
          "flex min-w-0 flex-wrap gap-panel group-data-[orientation=vertical]/stepper:flex-col",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
}
function StepperTrigger({
  density,
  className,
  children,
  ...props
}: TabsPrimitive.Tab.Props & IDensityProps): ReactElement {
  return (
    <TabsPrimitive.Tab
      data-density={density}
      data-slot="stepper-trigger"
      className={(state) =>
        cn(
          "group/step relative touch-target -me-1 flex min-h-control items-center gap-control-gap rounded-sm pe-1 text-sm text-muted-foreground data-active:text-foreground data-disabled:pointer-events-none data-disabled:text-muted-foreground control-text-trim",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    >
      {wrapControlText(children)}
    </TabsPrimitive.Tab>
  );
}
type StepperIndicatorProps = ComponentProps<"span"> & { completed?: boolean };
function StepperIndicator({ completed = false, children, className, ...props }: StepperIndicatorProps): ReactElement {
  return (
    <span
      aria-hidden="true"
      data-slot="stepper-indicator"
      data-completed={completed || undefined}
      className={cn(
        "flex size-control shrink-0 items-center justify-center rounded-sm border border-input bg-secondary text-sm tabular-nums control-text-trim group-data-active/step:border-primary group-data-active/step:bg-primary group-data-active/step:text-primary-foreground data-completed:border-primary data-completed:text-primary group-data-active/step:data-completed:text-primary-foreground group-data-disabled/step:border-dashed group-data-disabled/step:border-muted-foreground group-data-disabled/step:bg-transparent group-data-disabled/step:text-muted-foreground [&_svg]:size-3.5",
        className,
      )}
      {...props}
    >
      {completed ? <CheckIcon /> : wrapControlText(children)}
    </span>
  );
}
function StepperContent({ density, className, ...props }: TabsPrimitive.Panel.Props & IDensityProps): ReactElement {
  return (
    <TabsPrimitive.Panel
      data-density={density}
      data-slot="stepper-content"
      className={(state) =>
        cn("min-w-0 flex-1 rounded-sm outline-offset-4", typeof className === "function" ? className(state) : className)
      }
      {...props}
    />
  );
}
export { Stepper, StepperList, StepperTrigger, StepperIndicator, StepperContent };
