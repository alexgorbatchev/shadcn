import type { ComponentProps, ReactElement } from "react";
import { Button } from "../Button.js";
type AnalyticsNamedButtonProps = ComponentProps<typeof Button> & {
    component: string;
};
/** A Button that is one part of a named component, and reports that component's name instead of its own. */
export declare function AnalyticsNamedButton({ component, analytics, ...props }: AnalyticsNamedButtonProps): ReactElement;
export {};
