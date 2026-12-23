import type { ComponentProps, ReactElement } from "react";
import type { IAnalyticsProps } from "../../analytics/types.js";
type AnalyticsButtonProps = ComponentProps<"button"> & IAnalyticsProps & {
    component: string;
};
/** Unstyled native action for catalog compositions that do not use the public Button. */
export declare function AnalyticsButton({ component, analytics, ...props }: AnalyticsButtonProps): ReactElement;
export {};
