import type { ReactElement, ReactNode } from "react";
import type { IDensityProps } from "../density/types.js";
import { type HarnessKind } from "./HarnessIcon.js";
import { type TextSize, type TextWeight } from "./Text.js";
interface HarnessNameProps extends IDensityProps {
    kind: HarnessKind;
    size?: TextSize;
    weight?: TextWeight;
    /** Plain English labels without tall glyphs center the mark on x-height. Other labels use cap height. */
    children?: ReactNode;
}
/** The harness name and decorative brand mark share the library's text scale. */
declare function HarnessName({ kind, size, weight, children, density }: HarnessNameProps): ReactElement;
export { HarnessName };
export type { HarnessNameProps };
