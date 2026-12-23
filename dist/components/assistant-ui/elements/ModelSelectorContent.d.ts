import type { ComponentProps, ReactElement } from "react";
import { PopoverContent } from "../../Popover.js";
export interface IModelSelectorContentProps extends Omit<ComponentProps<typeof PopoverContent>, "className" | "style"> {
    searchable?: boolean;
}
export declare function ModelSelectorContent({ align, side, sideOffset, searchable, children, ...props }: IModelSelectorContentProps): ReactElement;
