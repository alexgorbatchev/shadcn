"use client";

import type { IDensityProps } from "../density/types.js";
import type { ComponentProps, ReactElement } from "react";
import { cn } from "../utils/cn.js";
import { wrapControlText } from "../utils/wrapControlText.js";

type LabelProps = ComponentProps<"label"> & IDensityProps;

function Label({ density, className, children, ...props }: LabelProps): ReactElement {
  return (
    <label
      data-density={density}
      data-slot="label"
      className={cn(
        "flex min-w-0 items-center gap-2 text-sm leading-snug font-medium wrap-break-word select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50 control-text-trim",
        className,
      )}
      {...props}
    >
      {wrapControlText(children, { onlyWithSiblingElement: true })}
    </label>
  );
}

export { Label };
