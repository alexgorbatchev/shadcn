import type { IAnalyticsProps } from "../analytics/types.js";
import { useAnalyticsInput } from "../hooks/useAnalyticsInput.js";
import type { IDensityProps } from "../density/types.js";
import type { ReactElement } from "react";
import { Input as InputPrimitive } from "@base-ui/react/input";
import { cn } from "../utils/cn.js";

type InputProps = IAnalyticsProps & InputPrimitive.Props & IDensityProps;

/** The field's look, for an input element that another library renders. */
const inputClasses =
  "h-control w-full min-w-0 rounded-sm border border-input bg-field px-control-x py-1 text-base text-ellipsis transition-colors outline-none [&[type=file]]:p-0.5 [&[type=file]]:leading-[calc(var(--ag-control-h)-6px)] file:me-2 file:my-0 file:box-border file:h-[calc(var(--ag-control-h)-6px)] file:rounded-xs file:border file:border-solid file:border-input file:bg-muted file:px-2 file:py-0 file:align-top file:text-xs file:leading-none file:font-medium file:text-foreground disabled:file:border-muted-foreground disabled:file:bg-transparent disabled:file:text-muted-foreground placeholder:text-faint-foreground focus-visible:not-aria-invalid:border-focus focus-visible:not-aria-invalid:ring-(length:--focus-extra) focus-visible:ring-focus disabled:pointer-events-none disabled:cursor-not-allowed disabled:border-dashed disabled:border-muted-foreground disabled:bg-transparent disabled:text-muted-foreground [&[readonly]:not(:disabled)]:not-focus-visible:not-aria-invalid:border-border [&[readonly]:not(:disabled)]:bg-muted aria-invalid:border-destructive aria-invalid:focus-visible:not-data-[slot=input-group-control]:field-error-focus";

function Input({ analytics, density, className, type, ...props }: InputProps): ReactElement {
  const analyticsInput = useAnalyticsInput("Input", analytics, props);

  return (
    <InputPrimitive
      type={type}
      data-density={density}
      data-slot="input"
      className={(state) => cn(inputClasses, typeof className === "function" ? className(state) : className)}
      {...props}
      {...analyticsInput}
    />
  );
}

export { Input, inputClasses };
