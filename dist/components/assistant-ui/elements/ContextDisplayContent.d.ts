import type { ComponentProps, ReactElement } from "react";
import { PopoverContent } from "../../Popover.js";
export interface IContextDisplayContentProps {
    side?: ComponentProps<typeof PopoverContent>["side"];
}
export declare function ContextDisplayContent({ side }: IContextDisplayContentProps): ReactElement;
