import type { IAnalyticsProps } from "../analytics/types.js";
import { useAnalyticsInput } from "../hooks/useAnalyticsInput.js";
import type { IDensityProps } from "../density/types.js";
import type { ReactElement } from "react";
import { Input as InputPrimitive } from "@base-ui/react/input";
import { cn } from "../utils/cn.js";

type InputProps = IAnalyticsProps & InputPrimitive.Props & IDensityProps;

function Input({ analytics, density, className, type, ...props }: InputProps): ReactElement {
  const analyticsInput = useAnalyticsInput("Input", analytics, props);

  return (
    <InputPrimitive
      type={type}
      data-density={density}
      data-slot="input"
      className={(state) =>
        cn(
          "h-control w-full min-w-0 rounded-sm border border-input bg-background px-control-x py-1 text-base text-ellipsis transition-colors outline-none file:me-2 file:inline-flex file:align-top file:h-full file:items-center file:rounded-sm file:border file:border-solid file:border-input file:bg-transparent file:px-2 file:text-xs file:font-medium file:text-foreground placeholder:text-faint-foreground focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:cursor-not-allowed disabled:border-dashed disabled:border-muted-foreground disabled:bg-transparent disabled:text-muted-foreground [&[readonly]]:bg-muted [&[readonly]]:text-muted-foreground aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive dark:bg-secondary dark:disabled:bg-transparent dark:[&[readonly]]:bg-muted",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
      {...analyticsInput}
    />
  );
}

export { Input };
