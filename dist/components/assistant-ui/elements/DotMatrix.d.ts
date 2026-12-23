import { type ComponentProps, type ReactElement } from "react";
import { type DotMatrixState } from "../utils/getDotMatrixPattern.js";
type DotMatrixProps = Omit<ComponentProps<"span">, "children" | "className" | "style"> & {
    state?: DotMatrixState;
    label?: string;
};
/** Status patterns use native animations owned by each SVG, including inside injected ShadowRoots. */
export declare function DotMatrix({ state, label, ...props }: DotMatrixProps): ReactElement;
export {};
