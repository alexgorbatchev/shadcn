import type { IDensityProps } from "../density/types.js";
import type { ReactElement } from "react";
import { Separator as SeparatorPrimitive } from "@base-ui/react/separator";
type SeparatorProps = SeparatorPrimitive.Props & IDensityProps & {
    thickness?: "default" | "strong";
};
declare function Separator({ density, className, thickness, orientation, ...props }: SeparatorProps): ReactElement;
export { Separator };
