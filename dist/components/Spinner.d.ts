import type { IDensityProps } from "../density/types.js";
import type { ComponentProps, ReactElement } from "react";
type SpinnerProps = ComponentProps<"svg"> & IDensityProps;
declare function Spinner({ density, className, ...props }: SpinnerProps): ReactElement;
export { Spinner };
