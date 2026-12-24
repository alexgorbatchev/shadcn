"use client";
import type { IAnalyticsProps } from "../analytics/types.js";
import { useAnalyticsCallback } from "../hooks/useAnalyticsCallback.js";

import type { IDensityProps } from "../density/types.js";
import type { ReactElement } from "react";
import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";
import { cn } from "../utils/cn.js";
import { RadioDot } from "./ChoiceMark.js";
import { markControlClasses, radioMarkClasses } from "./choiceClasses.js";

type RadioGroupProps = IAnalyticsProps & RadioGroupPrimitive.Props & IDensityProps;

function RadioGroup({ analytics, density, className, ...props }: RadioGroupProps): ReactElement {
  const trackedOnValueChange = useAnalyticsCallback(
    "RadioGroup",
    analytics,
    { name: "ui.change-request" },
    props.onValueChange,
  );

  return (
    <RadioGroupPrimitive
      data-density={density}
      data-slot="radio-group"
      className={(state) => cn("grid w-full gap-2", typeof className === "function" ? className(state) : className)}
      {...props}
      onValueChange={trackedOnValueChange}
    />
  );
}

type RadioGroupItemProps = RadioPrimitive.Root.Props & IDensityProps;

function RadioGroupItem({ density, className, ...props }: RadioGroupItemProps): ReactElement {
  return (
    <RadioPrimitive.Root
      data-density={density}
      data-slot="radio-group-item"
      className={(state) =>
        cn(radioMarkClasses, markControlClasses, typeof className === "function" ? className(state) : className)
      }
      {...props}
    >
      <RadioPrimitive.Indicator data-slot="radio-group-indicator" className="flex">
        <RadioDot />
      </RadioPrimitive.Indicator>
    </RadioPrimitive.Root>
  );
}

export { RadioGroup, RadioGroupItem };
