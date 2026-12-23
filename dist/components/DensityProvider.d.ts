import type { ReactElement } from "react";
import { useRender } from "@base-ui/react/use-render";
import type { Density } from "../density/types.js";
type DensityProviderState = {
    slot: "density-provider";
    density: Density;
};
export interface IDensityProviderProps extends useRender.ComponentProps<"div", DensityProviderState> {
    density?: Density;
    touchOnMobile?: boolean;
}
export declare function DensityProvider({ density, touchOnMobile, className, render, ...props }: IDensityProviderProps): ReactElement;
export {};
