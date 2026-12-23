import type { IAnalyticsProps } from "../analytics/types.js";
import type { IDensityProps } from "../density/types.js";
import type { ReactElement } from "react";
import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
type SwitchProps = IAnalyticsProps & SwitchPrimitive.Root.Props & {
    size?: "sm" | "default";
    /** Visually distinguishes an unset/unanswered switch from an explicit Off choice. */
    indeterminate?: boolean;
} & IDensityProps;
declare function Switch({ analytics, density, className, size, indeterminate, ...props }: SwitchProps): ReactElement;
export { Switch };
