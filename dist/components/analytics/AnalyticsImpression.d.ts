import { type ReactElement } from "react";
import { useRender } from "@base-ui/react/use-render";
import type { IAnalyticsProps } from "../../analytics/types.js";
export interface IAnalyticsImpressionProps extends useRender.ComponentProps<"div">, IAnalyticsProps {
    component: string;
    threshold?: number;
    durationMs?: number;
    repeat?: boolean;
}
/** Measures continuous viewport intersection while the document is visible, not visual occlusion. */
export declare function AnalyticsImpression({ analytics, component, threshold, durationMs, repeat, render, ref, ...props }: IAnalyticsImpressionProps): ReactElement;
