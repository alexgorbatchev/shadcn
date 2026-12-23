import type { IDensityProps } from "../density/types.js";
import type { ComponentProps, ReactElement } from "react";
type KbdProps = ComponentProps<"kbd"> & IDensityProps;
declare function Kbd({ density, className, ...props }: KbdProps): ReactElement;
type KbdGroupProps = ComponentProps<"kbd"> & IDensityProps;
declare function KbdGroup({ density, className, ...props }: KbdGroupProps): ReactElement;
export { Kbd, KbdGroup };
