import type { IAnalyticsProps } from "../analytics/types.js";
import { useAnalyticsCallback } from "../hooks/useAnalyticsCallback.js";
import type { IDensityProps } from "../density/types.js";
import type { ReactElement } from "react";
import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { cn } from "../utils/cn.js";
import { CheckIcon, MinusIcon } from "lucide-react";
import { checkboxMarkClasses, markControlClasses } from "./choiceClasses.js";

type CheckboxProps = IAnalyticsProps & CheckboxPrimitive.Root.Props & IDensityProps;

function Checkbox({ analytics, density, className, ...props }: CheckboxProps): ReactElement {
  const trackedOnCheckedChange = useAnalyticsCallback(
    "Checkbox",
    analytics,
    { name: "ui.change-request" },
    props.onCheckedChange,
  );

  return (
    <CheckboxPrimitive.Root
      data-density={density}
      data-slot="checkbox"
      className={(state) =>
        cn(checkboxMarkClasses, markControlClasses, typeof className === "function" ? className(state) : className)
      }
      {...props}
      onCheckedChange={trackedOnCheckedChange}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center text-current transition-none"
        render={(indicatorProps, state) => (
          <span {...indicatorProps}>
            {state.indeterminate ? (
              <MinusIcon data-slot="checkbox-mixed-indicator" />
            ) : (
              <CheckIcon data-slot="checkbox-checked-indicator" />
            )}
          </span>
        )}
      />
    </CheckboxPrimitive.Root>
  );
}

export { Checkbox };
