import type { IAnalyticsProps } from "../analytics/types.js";
import type { IDensityProps } from "../density/types.js";
import type { ReactElement } from "react";
import { Input as InputPrimitive } from "@base-ui/react/input";
type InputProps = IAnalyticsProps & InputPrimitive.Props & IDensityProps;
declare function Input({ analytics, density, className, type, ...props }: InputProps): ReactElement;
export { Input };
