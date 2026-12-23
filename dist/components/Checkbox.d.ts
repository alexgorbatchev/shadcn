import type { IAnalyticsProps } from "../analytics/types.js";
import type { IDensityProps } from "../density/types.js";
import type { ReactElement } from "react";
import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
type CheckboxProps = IAnalyticsProps & CheckboxPrimitive.Root.Props & IDensityProps;
declare function Checkbox({ analytics, density, className, ...props }: CheckboxProps): ReactElement;
export { Checkbox };
