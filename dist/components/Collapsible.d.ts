import type { IAnalyticsProps } from "../analytics/types.js";
import type { ReactElement } from "react";
import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible";
declare function Collapsible({ analytics, ...props }: CollapsiblePrimitive.Root.Props & IAnalyticsProps): ReactElement;
declare function CollapsibleTrigger({ ...props }: CollapsiblePrimitive.Trigger.Props): ReactElement;
declare function CollapsibleContent({ ...props }: CollapsiblePrimitive.Panel.Props): ReactElement;
export { Collapsible, CollapsibleTrigger, CollapsibleContent };
