import type { ComponentProps, ReactElement } from "react";
import type { IAnalyticsProps } from "../../analytics/types.js";
type AnalyticsInputProps = ComponentProps<"input"> & IAnalyticsProps & {
    component: string;
};
export declare function AnalyticsInput({ component, analytics, ...props }: AnalyticsInputProps): ReactElement;
export {};
