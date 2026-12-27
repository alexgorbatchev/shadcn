import type { ReactElement, ReactNode } from "react";
import type { IDensityProps } from "../density/types.js";
import { type HeadingLevel } from "./Heading.js";
interface UsageLimitPanelProps extends IDensityProps {
    title: string;
    level?: HeadingLevel;
    status?: ReactNode;
    meter?: ReactNode;
    facts?: readonly {
        label: string;
        value: ReactNode;
    }[];
}
/** A usage limit's heading, current outlook, meter, and readings. The caller supplies the figures and wording. */
declare function UsageLimitPanel({ title, level, status, meter, facts, density }: UsageLimitPanelProps): ReactElement;
export { UsageLimitPanel };
export type { UsageLimitPanelProps };
