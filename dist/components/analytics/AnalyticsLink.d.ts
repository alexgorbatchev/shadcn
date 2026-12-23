import type { ReactElement } from "react";
import { useRender } from "@base-ui/react/use-render";
import type { IAnalyticsProps } from "../../analytics/types.js";
type AnalyticsLinkProps = useRender.ComponentProps<"a"> & IAnalyticsProps & {
    component: string;
};
export declare function AnalyticsLink({ component, analytics, render, ...props }: AnalyticsLinkProps): ReactElement;
export {};
