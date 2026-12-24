import type { IAnalyticsProps } from "../analytics/types.js";
import type { ReactElement } from "react";
import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible";
declare function Collapsible({ analytics, ...props }: CollapsiblePrimitive.Root.Props & IAnalyticsProps): ReactElement;
type CollapsibleLook = "plain" | "section";
type CollapsibleTriggerProps = CollapsiblePrimitive.Trigger.Props & {
    /**
     * `plain` (the default) adds no look, for a trigger with its own, such as a `Button`. `section` draws the full-width
     * header bar of an `Accordion`, with its chevron at the trailing edge.
     */
    variant?: CollapsibleLook;
};
declare function CollapsibleTrigger({ variant, className, children, ...props }: CollapsibleTriggerProps): ReactElement;
type CollapsibleContentProps = CollapsiblePrimitive.Panel.Props & {
    /** `section` starts the content at the label of a `section` trigger. `plain` (the default) adds no space. */
    variant?: CollapsibleLook;
};
declare function CollapsibleContent({ variant, className, ...props }: CollapsibleContentProps): ReactElement;
export { Collapsible, CollapsibleTrigger, CollapsibleContent };
