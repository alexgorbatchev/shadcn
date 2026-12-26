import type { ComponentProps, ReactElement } from "react";
import { PopoverContent } from "../../Popover.js";
export interface IModelSelectorContentProps extends Omit<ComponentProps<typeof PopoverContent>, "className" | "style"> {
    searchable?: boolean;
    /** Match the field, or open an 18rem panel for a compact trigger. Both fit the available width. */
    popupWidth?: "trigger" | "compact";
}
export declare function ModelSelectorContent({ align, side, searchable, popupWidth, children, ...props }: IModelSelectorContentProps): ReactElement;
