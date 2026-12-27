import type { ReactElement } from "react";
import type { IDensityProps } from "../density/types.js";
interface PaceMeterProps extends IDensityProps {
    label: string;
    /** Percent used and the percent even consumption would have reached, both from 0 to 100. */
    value: number;
    target: number;
    valueLabel: string;
    paceLabel: string;
    refill?: {
        label: string;
        value: string;
    };
}
/** Shows consumption against a pace target and, when available, the expected refill. */
declare function PaceMeter({ label, value, target, valueLabel, paceLabel, refill, density }: PaceMeterProps): ReactElement;
export { PaceMeter };
export type { PaceMeterProps };
