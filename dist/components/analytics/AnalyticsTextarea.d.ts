import type { ComponentProps, ReactElement } from "react";
import type { IAnalyticsProps } from "../../analytics/types.js";
type AnalyticsTextareaProps = ComponentProps<"textarea"> & IAnalyticsProps & {
    component: string;
};
export declare function AnalyticsTextarea({ component, analytics, ...props }: AnalyticsTextareaProps): ReactElement;
export {};
