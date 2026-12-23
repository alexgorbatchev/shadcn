import type { IDensityProps } from "../density/types.js";
import type { ComponentProps, ReactElement } from "react";
type LabelProps = ComponentProps<"label"> & IDensityProps;
declare function Label({ density, className, children, ...props }: LabelProps): ReactElement;
export { Label };
